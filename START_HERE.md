# 🚀 Support Portal - Start Here

Welcome to the Support Portal application! This guide will help you get started quickly.

---

## ⚡ Quick Start (5 minutes)

### 1. Start Everything
```bash
cd /home/engine/project
npm run dev
```

### 2. Open Browser
**http://localhost:3000**

### 3. Click Test Login
Choose one:
- 👤 **Login as Client** - Create/view tickets
- 🔧 **Login as Engineer** - Manage tickets, create resources  
- 👨‍💼 **Login as Admin** - Full access

**Done!** You're now in the application.

---

## 📚 Documentation Guide

### For Getting Started
👉 **[RUN_TESTS.md](./RUN_TESTS.md)** - *Start here if you want to run it NOW*
- TL;DR quick start
- Prerequisites checklist
- Common issues & fixes

### For Installation
👉 **[QUICK_START.md](./QUICK_START.md)** - *Detailed setup guide*
- Step-by-step installation
- Environment configuration
- Troubleshooting

### For Detailed Setup
👉 **[SETUP_GUIDE.md](./SETUP_GUIDE.md)** - *Comprehensive setup*
- All prerequisites
- Database setup
- Development tips

### For Testing
👉 **[TESTING_MANUAL.md](./TESTING_MANUAL.md)** - *18 test scenarios*
- Complete test workflows
- Expected results
- Role-based testing
- Database verification

### For Production
👉 **[DEPLOYMENT.md](./DEPLOYMENT.md)** - *Deployment options*
- Heroku, AWS, DigitalOcean, Docker
- Pre-deployment checklist
- Scaling considerations

### Full Documentation
👉 **[README.md](./README.md)** - *Complete feature reference*
- All features explained
- API endpoints
- Best practices
- Future enhancements

---

## 🎯 What You'll Get

A fully functional support portal with:

✅ **Google SSO Authentication** - Sign in with test accounts  
✅ **Role-Based Access Control** - Client, Engineer, Admin roles  
✅ **Ticket Management** - Create, comment, track tickets  
✅ **Resource Management** - Create and share knowledge base  
✅ **Dashboard** - Overview and analytics  
✅ **Search & Filtering** - Find tickets and resources  

---

## 📋 Prerequisites

Before starting, ensure you have:

- **Node.js** v14+ ([Download](https://nodejs.org/))
- **npm** or yarn
- **MongoDB** - Local or Cloud
  - Local: [Download](https://www.mongodb.com/try/download/community)
  - Cloud: [MongoDB Atlas](https://www.mongodb.com/atlas)

**Verify Installation:**
```bash
node --version       # v14+
npm --version        # v6+
mongosh             # Should connect to MongoDB
```

---

## 🚦 Running the Application

### Prerequisites Setup
```bash
# Start MongoDB
brew services start mongodb-community      # macOS
sudo systemctl start mongod                # Linux
net start MongoDB                          # Windows

# Verify it's running
mongosh
exit
```

### Installation
```bash
cd /home/engine/project
npm install
cd client && npm install && cd ..
```

### Start Dev Servers
```bash
npm run dev
# or in separate terminals:
npm run server    # Terminal 1 - Backend on :5000
npm run client    # Terminal 2 - Frontend on :3000
```

### Access Application
Open browser: **http://localhost:3000**

---

## 🧪 Testing - Choose Your Adventure

### 🏃 Quick Test (5 min)
1. `npm run dev`
2. Click "Login as Client"
3. Create a ticket
4. Logout → "Login as Engineer"
5. Update ticket status
6. Create a resource

**See:** RUN_TESTS.md

### 🚶 Guided Test (30 min)
Follow 18 detailed test scenarios with expected results

**See:** TESTING_MANUAL.md

### 🏗️ Build & Test (1 hour)
Complete setup, custom config, production build

**See:** SETUP_GUIDE.md

---

## 🔐 Test Accounts

Pre-configured accounts for development:

| Role | Email | Button |
|------|-------|--------|
| **Client** | client@example.com | 👤 Login as Client |
| **Engineer** | engineer@example.com | 🔧 Login as Engineer |
| **Admin** | admin@example.com | 👨‍💼 Login as Admin |

No password needed - just click the button!

---

## 📁 Project Structure

```
support-portal/
├── server/                 # Node.js/Express backend
│   ├── routes/            # API endpoints
│   ├── models/            # MongoDB schemas
│   ├── middleware/        # Auth & authorization
│   └── config/            # Database setup
├── client/                # React frontend
│   ├── src/pages/        # Login, Dashboard, Tickets, Resources
│   ├── src/components/   # Navigation, etc.
│   └── src/utils/        # API client
├── package.json          # Root config
├── README.md             # Full documentation
└── RUN_TESTS.md         # Quick test guide
```

---

## 🎮 Feature Overview

### Client Features
- ✅ Create support tickets
- ✅ Add comments to tickets
- ✅ View ticket status
- ✅ Search and view public resources
- ✅ Like helpful resources

### Engineer Features
- ✅ View all tickets
- ✅ Update ticket status
- ✅ Add comments to any ticket
- ✅ Create knowledge base resources
- ✅ Set resource visibility (public/internal/private)
- ✅ Add tags to resources
- ✅ View likes and views analytics

### Admin Features
- ✅ Everything engineers can do
- ✅ Manage user roles
- ✅ Delete tickets and resources
- ✅ Deactivate users

---

## 🐛 Common Issues

### "Cannot connect to MongoDB"
```bash
# Start MongoDB first
brew services start mongodb-community    # macOS
sudo systemctl start mongod              # Linux
net start MongoDB                        # Windows
```

### "Port 5000/3000 already in use"
```bash
lsof -ti :5000 | xargs kill -9   # Kill backend
lsof -ti :3000 | xargs kill -9   # Kill frontend
```

### "Dependencies install failed"
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### "Changes not showing"
- Hard refresh: `Ctrl+Shift+R` or `Cmd+Shift+R`
- Clear cache: DevTools → Application → Clear all

**More help:** See QUICK_START.md

---

## 📖 How to Use Documentation

| Goal | Read This |
|------|-----------|
| Run it now! | RUN_TESTS.md |
| Set it up step-by-step | SETUP_GUIDE.md |
| Know all features | README.md |
| Test everything | TESTING_MANUAL.md |
| Deploy to production | DEPLOYMENT.md |
| Need specific help? | QUICK_START.md (troubleshooting) |

---

## 🔑 Key Technologies

**Backend:**
- Node.js + Express.js
- MongoDB
- JWT Authentication
- Google OAuth 2.0

**Frontend:**
- React 18
- React Router v6
- Axios
- CSS3

---

## ✨ What's Included

- ✅ Complete backend API with authentication
- ✅ Full-featured React frontend
- ✅ MongoDB data models
- ✅ Role-based access control
- ✅ 36 source files
- ✅ 6 comprehensive documentation files
- ✅ Test accounts for easy testing

---

## 🚀 Next Steps

### Option 1: Try It Now
```bash
npm run dev
# Open http://localhost:3000
# Click "Login as Client"
```

### Option 2: Read & Understand
Start with **RUN_TESTS.md** for guided walkthrough

### Option 3: Deep Dive
Read **README.md** for all features and API endpoints

### Option 4: Production Ready
When ready to deploy, see **DEPLOYMENT.md**

---

## 🤝 Support & Help

### Stuck? Try This:

1. **Quick answer?** → Check QUICK_START.md troubleshooting
2. **Setup help?** → Check SETUP_GUIDE.md
3. **Test help?** → Check TESTING_MANUAL.md
4. **Feature question?** → Check README.md
5. **Deploy help?** → Check DEPLOYMENT.md

### Common Issues:
- MongoDB not running → Start it first
- Port in use → Kill the process
- Dependencies error → Clear cache and reinstall
- Changes not showing → Hard refresh browser

---

## 📝 Environment Variables

**Root `.env`:**
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/support-portal
JWT_SECRET=your-secret-key
GOOGLE_CLIENT_ID=your-google-id
```

**Client `client/.env`:**
```env
REACT_APP_GOOGLE_CLIENT_ID=your-google-id
REACT_APP_API_URL=http://localhost:5000/api
```

---

## 🎯 Success Criteria

You'll know it's working when:

- ✅ See login page with test buttons
- ✅ Can click test login
- ✅ See dashboard
- ✅ Can create a ticket
- ✅ Can add a comment
- ✅ Can create a resource
- ✅ Can see different UI for different roles
- ✅ Data appears in MongoDB

---

## 💡 Pro Tips

- Use **Ctrl+Shift+R** for hard refresh
- Check **F12 Console** for JavaScript errors
- View **network tab** for API issues
- Use **mongosh** to inspect database
- Keep **backend terminal visible** for errors

---

## 🎊 Ready?

### Start With One Command:
```bash
npm run dev
```

Then open: **http://localhost:3000**

Click: **"👤 Login as Client"**

**You're in!** Start exploring. 🎉

---

## 📞 Still Need Help?

The documentation is your best friend:

| Question | Answer In |
|----------|-----------|
| "How do I run it?" | RUN_TESTS.md |
| "Where do I start?" | QUICK_START.md |
| "How do I test everything?" | TESTING_MANUAL.md |
| "What can I do?" | README.md |
| "I want to deploy it" | DEPLOYMENT.md |

---

**Made with ❤️ for Support Portal**

Happy coding! 🚀
