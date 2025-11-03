const express = require('express');
const Resource = require('../models/Resource');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.post('/', protect, authorize(['support_engineer', 'admin']), async (req, res) => {
  try {
    const { title, description, content, category, tags, visibility } = req.body;

    if (!title || !description || !content || !category) {
      return res.status(400).json({
        message: 'Title, description, content, and category are required',
      });
    }

    const resource = new Resource({
      title,
      description,
      content,
      category,
      tags: tags || [],
      author: req.user.id,
      visibility: visibility || 'public',
    });

    await resource.save();
    await resource.populate('author', 'name email');

    res.status(201).json(resource);
  } catch (error) {
    res.status(500).json({ message: 'Failed to create resource', error: error.message });
  }
});

router.get('/', protect, async (req, res) => {
  try {
    const query = { isPublished: true };

    if (req.query.category) {
      query.category = req.query.category;
    }

    if (req.query.search) {
      query.$or = [
        { title: { $regex: req.query.search, $options: 'i' } },
        { description: { $regex: req.query.search, $options: 'i' } },
        { tags: { $regex: req.query.search, $options: 'i' } },
      ];
    }

    if (req.user.role === 'support_engineer' || req.user.role === 'admin') {
      query.visibility = { $in: ['public', 'internal'] };
    } else {
      query.visibility = 'public';
    }

    const resources = await Resource.find(query)
      .populate('author', 'name email')
      .sort({ createdAt: -1 });

    res.json(resources);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch resources', error: error.message });
  }
});

router.get('/:id', protect, async (req, res) => {
  try {
    const resource = await Resource.findByIdAndUpdate(
      req.params.id,
      { $inc: { views: 1 } },
      { new: true }
    ).populate('author', 'name email');

    if (!resource) {
      return res.status(404).json({ message: 'Resource not found' });
    }

    if (
      resource.visibility === 'private' &&
      resource.author._id.toString() !== req.user.id
    ) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    if (
      resource.visibility === 'internal' &&
      (req.user.role !== 'support_engineer' && req.user.role !== 'admin')
    ) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    res.json(resource);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch resource', error: error.message });
  }
});

router.patch('/:id', protect, async (req, res) => {
  try {
    const resource = await Resource.findById(req.params.id);

    if (!resource) {
      return res.status(404).json({ message: 'Resource not found' });
    }

    if (resource.author.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to update this resource' });
    }

    const { title, description, content, category, tags, visibility, isPublished } = req.body;

    if (title) resource.title = title;
    if (description) resource.description = description;
    if (content) resource.content = content;
    if (category) resource.category = category;
    if (tags) resource.tags = tags;
    if (visibility) resource.visibility = visibility;
    if (isPublished !== undefined) resource.isPublished = isPublished;

    await resource.save();
    await resource.populate('author', 'name email');

    res.json(resource);
  } catch (error) {
    res.status(500).json({ message: 'Failed to update resource', error: error.message });
  }
});

router.post('/:id/like', protect, async (req, res) => {
  try {
    const resource = await Resource.findById(req.params.id);

    if (!resource) {
      return res.status(404).json({ message: 'Resource not found' });
    }

    const likeIndex = resource.likes.indexOf(req.user.id);

    if (likeIndex === -1) {
      resource.likes.push(req.user.id);
    } else {
      resource.likes.splice(likeIndex, 1);
    }

    await resource.save();
    res.json(resource);
  } catch (error) {
    res.status(500).json({ message: 'Failed to like resource', error: error.message });
  }
});

router.delete('/:id', protect, async (req, res) => {
  try {
    const resource = await Resource.findById(req.params.id);

    if (!resource) {
      return res.status(404).json({ message: 'Resource not found' });
    }

    if (resource.author.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to delete this resource' });
    }

    await Resource.deleteOne({ _id: req.params.id });

    res.json({ message: 'Resource deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete resource', error: error.message });
  }
});

module.exports = router;
