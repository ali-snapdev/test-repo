# Setup Guide - Support Portal

This guide will help you set up the Support Portal application from scratch.

## Prerequisites

Before you start, make sure you have:

1. **Node.js** (v14 or higher)
   - Download from [nodejs.org](https://nodejs.org/)
   - Verify installation: `node --version` and `npm --version`

2. **MongoDB**
   - **Option A**: Install locally from [mongodb.com](https://www.mongodb.com/try/download/community)
   - **Option B**: Use MongoDB Atlas cloud service: [mongodb.com/atlas](https://www.mongodb.com/atlas)

3. **Google OAuth Credentials**
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Create a new project
   - Enable Google+ API
   - Create OAuth 2.0 credentials (Web application)
   - Add authorized redirect URIs:
     - `http://localhost:3000` (development)
     - `http://localhost:3000/` (development)

## Step-by-Step Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd support-portal
```

### 2. Install Dependencies

```bash
# Install backend dependencies
npm install

# Install frontend dependencies
cd client
npm install
cd ..
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit `.env` and add your values:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/support-portal
JWT_SECRET=your-very-secret-key-change-this

GOOGLE_CLIENT_ID=your-google-client-id.apps.googleusercontent.com
```

Create a `.env` file in the `client` directory:

```bash
cat > client/.env << EOF
REACT_APP_GOOGLE_CLIENT_ID=your-google-client-id.apps.googleusercontent.com
REACT_APP_API_URL=http://localhost:5000/api
EOF
```

### 4. Start MongoDB

**If using local MongoDB:**
```bash
# On macOS
brew services start mongodb-community

# On Windows
# Open Services and start MongoDB
# Or run: mongod

# On Linux
sudo systemctl start mongod
```

**If using MongoDB Atlas:**
- Ensure your IP is whitelisted
- Update MONGODB_URI to your connection string

### 5. Run the Application

**Development Mode (runs both backend and frontend):**

```bash
npm run dev
```

This will:
- Start the backend server on `http://localhost:5000`
- Start the frontend on `http://localhost:3000`
- Watch for file changes and auto-reload

**Individual Commands:**

```bash
# Terminal 1 - Backend
npm run server

# Terminal 2 - Frontend
npm run client
```

### 6. Access the Application

1. Open your browser
2. Navigate to `http://localhost:3000`
3. Click "Sign in with Google"
4. Use your Google account to authenticate
5. You'll be redirected to the dashboard

## Creating Test Data

### Via API (Using a tool like Postman)

1. **Get your JWT token** from browser localStorage after signing in
2. **Create a resource** (as support engineer):
   ```
   POST http://localhost:5000/api/resources
   Authorization: Bearer <your-jwt-token>
   Content-Type: application/json
   
   {
     "title": "How to Reset Your Password",
     "description": "Guide for resetting your account password",
     "content": "1. Go to login page\n2. Click 'Forgot Password'\n3. Enter your email\n4. Check your email for reset link",
     "category": "how-to",
     "tags": ["password", "account", "security"],
     "visibility": "public"
   }
   ```

3. **Create a ticket** (as client):
   ```
   POST http://localhost:5000/api/tickets
   Authorization: Bearer <your-jwt-token>
   Content-Type: application/json
   
   {
     "title": "Login Not Working",
     "description": "I cannot log into my account",
     "category": "technical",
     "priority": "high"
   }
   ```

## Troubleshooting

### Issue: MongoDB Connection Error
**Solution:**
- Check if MongoDB is running: `mongosh` (or `mongo` for older versions)
- Verify MONGODB_URI in .env file
- If using Atlas, ensure IP is whitelisted and connection string is correct

### Issue: Google Sign-in Not Working
**Solution:**
- Verify GOOGLE_CLIENT_ID is correct
- Check Google Console OAuth settings
- Ensure localhost:3000 is in authorized redirect URIs
- Clear browser cache and try again

### Issue: CORS Errors
**Solution:**
- Check backend CORS configuration
- Verify API_URL in frontend .env matches backend PORT
- Restart both servers

### Issue: Port Already in Use
**Solution:**
```bash
# Kill process on port 5000 (backend)
lsof -ti :5000 | xargs kill -9

# Kill process on port 3000 (frontend)
lsof -ti :3000 | xargs kill -9
```

### Issue: Dependencies Not Installing
**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
cd client && npm install && cd ..
```

## User Roles & Permissions

### Client
- Create own support tickets
- View own tickets and all comments
- View public resources
- Like resources
- Cannot create resources

### Support Engineer
- View all tickets
- Update ticket status and assign to self
- Create and edit resources
- View internal-only resources
- Cannot manage users

### Admin
- Full access to all features
- Manage user roles
- Manage all resources
- Deactivate users
- Delete tickets

## Development Tips

### React Development
- Use React DevTools browser extension for debugging
- Check browser console for errors
- Use `console.log()` or debugger for tracing
- Hot reload is automatic on file changes

### Backend Development
- Use Postman or VS Code REST Client extension
- Check server logs in terminal for errors
- Use MongoDB Compass to view database
- Restart server after model changes

### Database Inspection
```bash
# Connect to MongoDB
mongosh

# List databases
show databases

# Use support-portal database
use support-portal

# View collections
show collections

# Query users
db.users.find()

# Query tickets
db.tickets.find()

# Query resources
db.resources.find()
```

## Building for Production

```bash
# Build React frontend
npm run build

# This creates an optimized build in client/build directory
```

## Next Steps

After setup is complete:

1. Explore the dashboard
2. Create a test ticket
3. Create a test resource
4. Customize styling in CSS files
5. Add additional features as needed
6. Deploy to production (see DEPLOYMENT.md)

## Additional Resources

- [Express.js Documentation](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Google OAuth Documentation](https://developers.google.com/identity/protocols/oauth2)

## Getting Help

If you encounter issues:

1. Check the Troubleshooting section above
2. Review application logs
3. Check MongoDB connection
4. Verify environment variables
5. Clear browser cache and localStorage
6. Restart both servers

Good luck! 🚀
