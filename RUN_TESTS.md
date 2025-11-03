# Run Tests - Quick Guide

## TL;DR - Start Testing in 5 Minutes

### Terminal 1: Start Everything
```bash
cd /home/engine/project
npm run dev
```

Wait for both to start, then go to **http://localhost:3000**

### On Login Page
Click one of the **Test Login Buttons**:
- 👤 Login as Client
- 🔧 Login as Engineer  
- 👨‍💼 Login as Admin

**That's it! You're in.**

---

## What You Get

### Three Pre-Configured Test Accounts

| Role | Email | Password | Access |
|------|-------|----------|--------|
| **Client** | client@example.com | (test login) | Create tickets, view public resources |
| **Engineer** | engineer@example.com | (test login) | Manage tickets, create resources |
| **Admin** | admin@example.com | (test login) | Full access |

---

## Prerequisites (Do Once)

```bash
# 1. Ensure MongoDB is running
mongosh
exit

# If mongosh fails, start MongoDB:
# macOS: brew services start mongodb-community
# Linux: sudo systemctl start mongod
# Windows: net start MongoDB
```

---

## Full Requirements

Before starting, verify you have:

```bash
# Check Node.js
node --version        # Should be v14+

# Check npm
npm --version         # Should be v6+

# Check MongoDB
mongosh               # Should connect successfully
use test
exit
```

---

## Step-by-Step to Start

### Step 1: Install (If Not Done)
```bash
cd /home/engine/project
npm install
cd client && npm install && cd ..
```

### Step 2: Environment Files

**Create `.env` in root:**
```bash
cat > .env << 'EOF'
PORT=5000
MONGODB_URI=mongodb://localhost:27017/support-portal
JWT_SECRET=test-secret-key
GOOGLE_CLIENT_ID=test-client-id
EOF
```

**Create `client/.env`:**
```bash
cat > client/.env << 'EOF'
REACT_APP_GOOGLE_CLIENT_ID=test-client-id
REACT_APP_API_URL=http://localhost:5000/api
EOF
```

### Step 3: Start MongoDB
```bash
# Choose based on your OS:
# macOS
brew services start mongodb-community

# Linux  
sudo systemctl start mongod

# Windows (as Administrator)
net start MongoDB
```

### Step 4: Run Application
```bash
npm run dev
```

**Wait for:**
```
✓ Backend: Server running on port 5000
✓ Frontend: Compiled successfully!
```

### Step 5: Open Browser
Go to: **http://localhost:3000**

---

## Testing Flows

### Quick Test (5 minutes)

1. **Login as Client** → Create a ticket → View it
2. **Logout** → **Login as Engineer** → See client's ticket → Update status
3. **Create a resource** as engineer
4. **Logout** → **Login as Client** → See resource but NOT internal ones

### Full Test (30 minutes)

Follow **TESTING_MANUAL.md** for 18 comprehensive test scenarios

---

## Common Issues

### ❌ "Cannot GET /"
**Fix:** Backend not running. Check if `Server running on port 5000` appears

### ❌ MongoDB connection error
```bash
# Check if running
mongosh

# If fails, start it:
# macOS: brew services start mongodb-community
# Linux: sudo systemctl start mongod
```

### ❌ Port 5000/3000 in use
```bash
# Kill processes
lsof -ti :5000 | xargs kill -9
lsof -ti :3000 | xargs kill -9
```

### ❌ Dependencies fail to install
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
cd client && npm install && cd ..
```

### ❌ Changes not showing
- Hard refresh: `Ctrl+Shift+R` (or `Cmd+Shift+R` on Mac)
- Clear cache: DevTools → Application → Clear all

---

## Verify Everything Works

### Checklist
- [ ] Backend starts without errors
- [ ] Frontend compiles successfully
- [ ] Can see login page on http://localhost:3000
- [ ] Can click "Login as Client" button
- [ ] Dashboard loads after login
- [ ] Can navigate between pages (Tickets, Resources)
- [ ] Can create a ticket
- [ ] Can add a comment
- [ ] Can logout and login as different role

**All checked?** ✅ You're ready to go!

---

## What to Test

### As Client
- [ ] Create support ticket
- [ ] Add comment to ticket
- [ ] Filter tickets by status/priority
- [ ] Search resources
- [ ] Like a resource
- [ ] View resource details

### As Engineer
- [ ] View all tickets (not just own)
- [ ] Update ticket status
- [ ] Add comments to tickets
- [ ] Create knowledge base resource
- [ ] Set visibility (public/internal/private)
- [ ] Add tags to resources

### Role-Based Features
- [ ] Client can't see engineer's internal resources
- [ ] Engineer can update any ticket
- [ ] Different navigation for different roles
- [ ] Different buttons/features per role

---

## Database Check

To verify data is being saved:

```bash
# Connect to MongoDB
mongosh

# Switch database
use support-portal

# View data
db.users.find()           # Should see test users
db.tickets.find()         # Should see created tickets  
db.resources.find()       # Should see created resources

# Count
db.tickets.countDocuments()
db.resources.countDocuments()

# Exit
exit
```

---

## Useful Commands

```bash
# Run both servers
npm run dev

# Run only backend
npm run server

# Run only frontend
npm run client

# Build frontend for production
npm run build

# Reset database (WARNING: deletes all data)
mongosh
use support-portal
db.dropDatabase()
exit
```

---

## File Structure for Reference

```
/home/engine/project/
├── server/              # Backend Node.js/Express
├── client/              # Frontend React
├── package.json         # Root package config
├── .env                 # Backend config (create this)
└── TESTING_MANUAL.md    # Detailed test cases
```

---

## Where to Check for Errors

### Browser Console (F12)
Look for red errors, blue CORS errors

### Backend Terminal
Look for error messages when making API calls

### MongoDB Terminal
```bash
mongosh
use support-portal
show collections
```

---

## Reset Everything

```bash
# Kill all servers
lsof -ti :5000 | xargs kill -9
lsof -ti :3000 | xargs kill -9

# Clear database
mongosh
use support-portal
db.dropDatabase()
exit

# Clear browser cache
# DevTools → Application → Clear all

# Restart
npm run dev
```

---

## Still Having Issues?

1. **Check QUICK_START.md** - Has more detailed troubleshooting
2. **Check SETUP_GUIDE.md** - Has comprehensive setup steps
3. **Check TESTING_MANUAL.md** - Has test scenarios and expected results
4. **Check browser console** (F12 → Console tab) for specific errors
5. **Check backend terminal** for server errors

---

## Next: Real Google OAuth

The test login buttons are for development. To use real Google OAuth:

1. Get credentials from [Google Cloud Console](https://console.cloud.google.com/)
2. Update `GOOGLE_CLIENT_ID` in `.env` and `client/.env`
3. Add `http://localhost:3000` to authorized URIs
4. Remove test login buttons from `client/src/pages/Login.js`

---

## Support

- **Quick questions?** See QUICK_START.md
- **Setup help?** See SETUP_GUIDE.md
- **Test scenarios?** See TESTING_MANUAL.md
- **Production?** See DEPLOYMENT.md

---

**Happy Testing!** 🎉

Start with: `npm run dev`
Then open: `http://localhost:3000`
