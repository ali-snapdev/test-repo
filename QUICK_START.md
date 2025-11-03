# Quick Start - Testing Support Portal

## Prerequisites Check

Before starting, verify you have these installed:

```bash
# Check Node.js version (need v14+)
node --version
npm --version

# Check if MongoDB is available
# Option 1: Local MongoDB
mongosh --version

# Option 2: MongoDB Atlas (cloud) - you'll need a connection string
```

## Step 1: Install Dependencies (5 minutes)

```bash
cd /home/engine/project

# Install backend dependencies
npm install

# Install frontend dependencies
cd client
npm install
cd ..
```

**Expected Output:**
```
added XXX packages
```

## Step 2: Set Up Environment Variables (2 minutes)

### Backend Environment (.env)

Create `.env` file in the root directory:

```bash
cat > .env << EOF
PORT=5000
MONGODB_URI=mongodb://localhost:27017/support-portal
JWT_SECRET=test-secret-key-12345
GOOGLE_CLIENT_ID=test-client-id
EOF
```

### Frontend Environment (client/.env)

Create `client/.env`:

```bash
cat > client/.env << EOF
REACT_APP_GOOGLE_CLIENT_ID=test-client-id
REACT_APP_API_URL=http://localhost:5000/api
EOF
```

## Step 3: Start MongoDB (3 minutes)

**Choose ONE option:**

### Option A: Local MongoDB (macOS)
```bash
brew services start mongodb-community
```

### Option B: Local MongoDB (Windows)
```bash
# Open Services app and find MongoDB
# OR run in PowerShell as Administrator:
net start MongoDB
```

### Option C: Local MongoDB (Linux)
```bash
sudo systemctl start mongod
```

### Option D: Verify MongoDB is Running
```bash
mongosh
# If you see a connection prompt, MongoDB is running
# Type: exit
```

## Step 4: Start the Application (2 minutes)

**Option 1: Run Both Backend and Frontend (Recommended)**

```bash
cd /home/engine/project
npm run dev
```

**Option 2: Run Separately in Two Terminals**

**Terminal 1 - Backend:**
```bash
cd /home/engine/project
npm run server
```

**Terminal 2 - Frontend:**
```bash
cd /home/engine/project
npm run client
```

**Expected Output:**
```
Backend: Server running on port 5000
Frontend: Compiled successfully! You can now view support-portal-client in the browser.
```

## Step 5: Access the Application

1. Open browser: `http://localhost:3000`
2. You should see the login page with "Sign in with Google" button

## Testing Without Google OAuth (For Local Testing)

Since we're in a test environment without real Google credentials, follow these steps:

### Bypass Google Sign-In for Testing

**Edit `client/src/pages/Login.js` temporarily** to add a test login button:

Find this section in `Login.js`:
```javascript
<div className="login-content">
  <div className="google-signin">
    <GoogleLogin
      onSuccess={handleGoogleSuccess}
      onError={handleGoogleError}
      text="signin_with"
      width="300"
    />
  </div>
  {loading && <div className="loading-spinner">Signing you in...</div>}
</div>
```

Add this test button above the Google signin:
```javascript
<button 
  className="btn-primary" 
  style={{ marginBottom: '20px', width: '100%' }}
  onClick={() => {
    localStorage.setItem('token', 'test-token-12345');
    localStorage.setItem('user', JSON.stringify({
      id: '507f1f77bcf86cd799439011',
      email: 'test@example.com',
      name: 'Test User',
      role: 'client',
      avatar: 'https://via.placeholder.com/40'
    }));
    window.location.href = '/';
  }}
>
  Login as Client (Test)
</button>

<button 
  className="btn-primary" 
  style={{ marginBottom: '20px', width: '100%' }}
  onClick={() => {
    localStorage.setItem('token', 'test-token-12345');
    localStorage.setItem('user', JSON.stringify({
      id: '507f1f77bcf86cd799439012',
      email: 'engineer@example.com',
      name: 'Support Engineer',
      role: 'support_engineer',
      avatar: 'https://via.placeholder.com/40'
    }));
    window.location.href = '/';
  }}
>
  Login as Engineer (Test)
</button>
```

## Testing Workflows

### Test 1: Client Creating a Ticket (5 minutes)

1. **Login as Client**
   - Click "Login as Client (Test)"
   - Verify you see Dashboard

2. **Create a Ticket**
   - Go to "Tickets" page
   - Click "➕ Create Ticket"
   - Fill in:
     - Title: "Login not working"
     - Description: "I can't log into my account"
     - Category: "Technical"
     - Priority: "High"
   - Click "Create Ticket"
   - Verify ticket appears in list

3. **View Ticket Details**
   - Click "▶ Details" on the ticket
   - Add a comment: "Please help me reset my password"
   - Click "Add Comment"

### Test 2: Engineer Managing Tickets & Creating Resources (5 minutes)

1. **Logout and Login as Engineer**
   - Click "Logout"
   - Click "Login as Engineer (Test)"

2. **View Tickets**
   - Go to "Tickets"
   - See all tickets (not just own)
   - Update ticket status: Change from "open" to "in_progress"
   - Add a comment: "Working on this issue"

3. **Create a Resource**
   - Go to "Resources"
   - Click "➕ Create Resource"
   - Fill in:
     - Title: "How to Reset Your Password"
     - Description: "Step-by-step guide"
     - Content: "1. Click Forgot Password\n2. Enter email\n3. Check your email for link"
     - Category: "How-To"
     - Tags: "password, security"
     - Visibility: "Public"
   - Click "Create Resource"

4. **Search Resources**
   - Type "password" in search box
   - Verify resource appears
   - Click "▶ View" to see full content
   - Click heart icon to like resource

### Test 3: Dashboard Analytics (3 minutes)

1. **Login as Client**
   - Click "Login as Client (Test)"
   - View Dashboard
   - Verify:
     - Total Tickets count
     - Open Tickets count
     - Resources count
     - Recent tickets list
     - Recent resources list

2. **Logout and Login as Engineer**
   - Click "Login as Engineer (Test)"
   - View Dashboard
   - Verify Engineer-specific buttons appear

## Checking Database

To verify data is being stored:

```bash
mongosh
use support-portal
show collections
db.users.find()
db.tickets.find()
db.resources.find()
exit
```

## Common Issues & Solutions

### Issue: "Cannot GET /"
**Solution:** 
- Ensure backend is running on port 5000
- Check terminal for errors: `npm run server`

### Issue: "MongoDB connection failed"
**Solution:**
```bash
# Check if MongoDB is running
mongosh

# If error, start it:
# macOS: brew services start mongodb-community
# Linux: sudo systemctl start mongod
# Windows: net start MongoDB
```

### Issue: Dependencies install fails
**Solution:**
```bash
# Clear cache and try again
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
cd client
npm install
cd ..
```

### Issue: Port 5000 or 3000 already in use
**Solution:**
```bash
# Kill process on port 5000
lsof -ti :5000 | xargs kill -9

# Kill process on port 3000
lsof -ti :3000 | xargs kill -9
```

### Issue: Changes not reflecting
**Solution:**
- Hard refresh browser: `Ctrl+Shift+R` or `Cmd+Shift+R`
- Clear localStorage: Open DevTools → Application → Clear all
- Restart both servers

## Testing Checklist

- [ ] Backend server starts without errors
- [ ] Frontend loads on localhost:3000
- [ ] Can login with test credentials
- [ ] Dashboard displays correctly
- [ ] Can create a ticket
- [ ] Can add comment to ticket
- [ ] Can create a resource (as engineer)
- [ ] Can search resources
- [ ] Can like a resource
- [ ] Can update ticket status (as engineer)
- [ ] Role-based access works (different UI for client vs engineer)
- [ ] Database stores data (verified in MongoDB)
- [ ] Can logout and login again

## Quick Cleanup

To reset for fresh testing:

```bash
# Clear database
mongosh
use support-portal
db.users.deleteMany({})
db.tickets.deleteMany({})
db.resources.deleteMany({})
exit

# Clear browser data
# Open DevTools → Application → Clear all
```

## Next Steps

After testing locally:

1. **Add Real Google OAuth:**
   - Get credentials from Google Cloud Console
   - Update GOOGLE_CLIENT_ID in .env files
   - Update authorized redirect URIs in Google Console

2. **Deploy to Cloud:**
   - See DEPLOYMENT.md for options

3. **Extend Features:**
   - Add file uploads
   - Add email notifications
   - Add advanced search
   - Add user management interface

## Troubleshooting by Symptom

| Symptom | Likely Cause | Solution |
|---------|-------------|----------|
| Blank screen | Frontend not compiled | Check console for errors, run `npm run client` |
| 404 errors on API | Backend not running | Run `npm run server` |
| MongoDB errors | DB not running | Start MongoDB service |
| "Cannot find module" | Missing dependencies | Run `npm install` |
| Changes not showing | Caching issue | Hard refresh with Ctrl+Shift+R |
| Port in use | Another process using port | Kill process or change PORT in .env |

## Support

If you encounter issues:

1. Check terminal output for specific error messages
2. Look at browser console (F12 → Console tab)
3. Verify all services are running:
   ```bash
   # Terminal 1: Backend
   npm run server
   
   # Terminal 2: Frontend  
   npm run client
   
   # Terminal 3: Check MongoDB
   mongosh
   ```
4. Check .env files are correctly set

Happy testing! 🚀
