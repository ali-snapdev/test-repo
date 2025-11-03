# 🧪 How to Test Support Portal

## Complete Testing Guide - From Installation to Verification

---

## ⚡ Fastest Path (5 Minutes to Testing)

### Step 1: Prerequisites Ready?
```bash
# Check Node.js
node --version

# Check MongoDB
mongosh
exit
```

### Step 2: Install & Start
```bash
cd /home/engine/project
npm run dev
```

### Step 3: Open Browser
Go to: **http://localhost:3000**

### Step 4: Click Test Login
- Click **"👤 Login as Client"** 
- You're in! ✅

---

## 📋 Pre-Test Checklist

Before you start testing, ensure:

- [ ] Node.js v14+ installed
- [ ] MongoDB running locally
- [ ] Git repository cloned
- [ ] Not behind corporate proxy/firewall
- [ ] Ports 5000 and 3000 are free

**Not ready?** Jump to **"Detailed Setup"** section below.

---

## 🚀 Installation (First Time Only)

### Terminal Command:
```bash
cd /home/engine/project

# Install all dependencies
npm install
cd client && npm install && cd ..

# Verify MongoDB is running
mongosh
exit
```

**Expected Output:** `mongosh` should connect without errors

---

## 🟢 Starting the Application

### One Command to Start Everything:
```bash
npm run dev
```

**Expected Output:**
```
✓ Backend: Server running on port 5000
✓ Frontend: Webpack compiled successfully!
```

### Or Run Separately (Two Terminals):

**Terminal 1 - Backend:**
```bash
npm run server
# Expected: Server running on port 5000
```

**Terminal 2 - Frontend:**
```bash
npm run client
# Expected: Compiled successfully!
```

---

## 🎯 Quick Test Workflow (10 Minutes)

### 1. Login as Client
```
✓ Go to http://localhost:3000
✓ Click "👤 Login as Client"
✓ See Dashboard
```

### 2. Create a Ticket
```
✓ Click "Tickets" in nav
✓ Click "➕ Create Ticket"
✓ Fill: Title, Description, Category, Priority
✓ Click "Create Ticket"
✓ See ticket in list
```

### 3. Add a Comment
```
✓ Click "▶ Details" on ticket
✓ Type comment in text area
✓ Click "Add Comment"
✓ See comment appear
```

### 4. Logout and Login as Engineer
```
✓ Click "Logout" button
✓ Click "🔧 Login as Engineer"
✓ See Dashboard
```

### 5. Update Ticket
```
✓ Go to Tickets
✓ See the client's ticket
✓ Change status dropdown from "open" to "in_progress"
✓ See status update
```

### 6. Create Resource
```
✓ Click "Resources"
✓ Click "➕ Create Resource"
✓ Fill title, description, content, category
✓ Click "Create Resource"
✓ See resource in grid
```

### 7. Verify Role Isolation
```
✓ Logout
✓ Login as Client
✓ Go to Resources
✓ See public resource (password guide)
✓ DON'T see internal resource
```

**All steps working?** ✅ **Application is functioning!**

---

## 📊 Comprehensive Test Suite (30 Minutes)

For detailed test cases covering all features, see **TESTING_MANUAL.md**

Key tests:
1. ✅ Authentication & Navigation
2. ✅ Dashboard Overview
3. ✅ Create Ticket
4. ✅ Add Comments
5. ✅ Filter Tickets
6. ✅ Engineer Permissions
7. ✅ Create Resources
8. ✅ Search Resources
9. ✅ Resource Likes
10. ✅ Category Filtering
11. ✅ Visibility Levels
12. ✅ Role Isolation
13. ✅ Database Persistence

---

## 🔍 Verification Steps

### Browser Console (Should be clean)
```
1. Open DevTools: F12
2. Go to "Console" tab
3. Verify NO red errors
4. Verify NO 404 errors
5. Verify NO CORS errors
```

### Browser Network (Should see API calls)
```
1. DevTools → Network tab
2. Perform action (e.g., create ticket)
3. Look for POST requests to localhost:5000
4. Verify responses are 200-201
5. Verify response data is correct
```

### Database (Should have data)
```
mongosh
use support-portal
db.users.find()       # Show users
db.tickets.find()     # Show tickets
db.resources.find()   # Show resources
exit
```

---

## 🧪 Test Scenarios

### Scenario 1: Client Creating Ticket
```
1. Login as Client
2. Create ticket: "Bug: Login not working"
3. Expected: Ticket appears with ticket ID
4. Expected: Status is "open"
5. Expected: Priority displays correctly
```

### Scenario 2: Engineer Updating Ticket
```
1. Login as Engineer
2. See client's ticket
3. Change status to "in_progress"
4. Add comment: "Looking into this"
5. Expected: Changes save immediately
```

### Scenario 3: Resource Visibility
```
1. Engineer creates public resource
2. Login as Client
3. Can see public resource
4. Expected: Can't see internal resources
```

### Scenario 4: Search & Filter
```
1. Go to Resources
2. Type "password" in search
3. Expected: Filter shows matching resources
4. Clear search and select category "How-To"
5. Expected: Filter by category works
```

### Scenario 5: Persistence
```
1. Create ticket as client
2. Logout completely
3. Login as different role
4. Expected: Ticket still exists
5. Expected: Data in MongoDB
```

---

## ⚠️ If Something Goes Wrong

### Issue: "Cannot GET /"
```bash
# Check if servers are running
# Terminal 1: npm run server
# Terminal 2: npm run client
# Expected: Both should show success messages
```

### Issue: MongoDB Connection Error
```bash
# Ensure MongoDB is running
mongosh

# If fails, start it:
# macOS: brew services start mongodb-community
# Linux: sudo systemctl start mongod
# Windows: net start MongoDB
```

### Issue: Port Already in Use
```bash
# Kill processes on ports
lsof -ti :5000 | xargs kill -9   # Backend
lsof -ti :3000 | xargs kill -9   # Frontend

# Then restart
npm run dev
```

### Issue: Dependencies Won't Install
```bash
# Clear and reinstall
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
cd client && npm install && cd ..
```

### Issue: Changes Not Showing
```bash
# Hard refresh browser
Ctrl+Shift+R (Windows/Linux)
Cmd+Shift+R (Mac)

# Or clear cache
# DevTools → Application → Clear all
```

### Issue: Blank Page After Login
```bash
# Check browser console: F12 → Console
# Check backend terminal for errors
# Verify .env files are configured
# Verify MongoDB is running
```

---

## 📈 Performance Check

### Expected Timings
- **Page Load:** < 3 seconds
- **Dashboard:** < 2 seconds
- **Create Action:** < 1 second
- **API Response:** < 500ms

### If Slow:
```bash
# Check CPU/Memory usage
# Verify MongoDB is responsive
# Check backend terminal for errors
# Restart servers
npm run dev
```

---

## ✅ Success Indicators

### Visual Indicators
- ✅ Login page loads with test buttons
- ✅ Dashboard shows stats
- ✅ Navigation bar always visible
- ✅ Forms submit without errors
- ✅ Data appears instantly
- ✅ No blank pages or loading spinners stuck

### Console Indicators
- ✅ No red errors in browser console
- ✅ No CORS errors
- ✅ No 404 errors
- ✅ Network tab shows 200/201 responses

### Database Indicators
- ✅ Users collection has data
- ✅ Tickets collection has data
- ✅ Resources collection has data
- ✅ Data updates when you perform actions

---

## 📝 Test Results Template

Use this to track your testing:

```markdown
## Test Results

**Date:** _______________
**Tester:** _______________
**Environment:** Windows / Mac / Linux

### Pre-Test
- [ ] Node.js installed
- [ ] MongoDB running
- [ ] Ports 5000 & 3000 free
- [ ] Dependencies installed

### Quick Test (10 min)
- [ ] Can login as client
- [ ] Can create ticket
- [ ] Can add comment
- [ ] Can login as engineer
- [ ] Can update ticket status
- [ ] Can create resource
- [ ] Role isolation works

### Data Verification
- [ ] Data persists in MongoDB
- [ ] Users collection populated
- [ ] Tickets collection populated
- [ ] Resources collection populated

### Issues Found
1. ________________
2. ________________
3. ________________

### Overall Result
☐ PASS - All features working
☐ FAIL - Issues found (listed above)

### Additional Notes
_________________________
```

---

## 🔧 Testing With API Tools

If you want to test the API directly (using Postman, etc.):

### 1. Get a Test Token
```bash
# Login in browser, then copy from DevTools
# Application → Local Storage → token
```

### 2. Test API Call
```
POST http://localhost:5000/api/tickets
Headers:
  Content-Type: application/json
  Authorization: Bearer <your-token>
Body:
{
  "title": "Test Ticket",
  "description": "Testing via API",
  "category": "technical",
  "priority": "medium"
}
```

### 3. Expected Response
```json
{
  "_id": "...",
  "ticketId": "TICKET-1234567890",
  "title": "Test Ticket",
  "status": "open"
}
```

---

## 📚 Testing Documentation

For **18 detailed test scenarios**, see: **TESTING_MANUAL.md**

For **setup troubleshooting**, see: **QUICK_START.md**

For **API reference**, see: **README.md**

---

## 🎯 What Should Be Working

### Authentication
- ✅ Test login buttons work
- ✅ Navigation shows user info
- ✅ Logout clears session
- ✅ Protected routes require login

### Client Features
- ✅ Create tickets
- ✅ View own tickets
- ✅ Add comments
- ✅ Filter tickets
- ✅ View public resources
- ✅ Like resources

### Engineer Features
- ✅ View all tickets
- ✅ Update ticket status
- ✅ Create resources
- ✅ Set visibility levels
- ✅ Add tags to resources
- ✅ View analytics (likes, views)

### Admin Features
- ✅ Access to everything
- ✅ Can manage roles (if UI implemented)

### Database
- ✅ Data persists
- ✅ Collections created
- ✅ Relationships work

---

## 🚨 Critical Test Cases

Must pass these:

```
1. [ ] Can login with test button
2. [ ] Dashboard loads without errors
3. [ ] Can create a ticket
4. [ ] Ticket appears in list
5. [ ] Can add comment to ticket
6. [ ] Can logout
7. [ ] Can login as different role
8. [ ] Can create resource (as engineer)
9. [ ] Resource appears in list
10. [ ] Data persists after logout/login
11. [ ] MongoDB has data
12. [ ] No errors in console
```

**All 12 pass?** ✅ **Ready for production testing**

---

## 🎓 Learning While Testing

As you test, you'll learn:

1. **How the app flows** - Test each page
2. **User experience** - Notice UI/UX
3. **Role isolation** - See differences between roles
4. **Data relationships** - Understand how data connects
5. **Frontend/Backend** - See requests in Network tab
6. **Database** - Check MongoDB for persistence

---

## 📞 Support During Testing

### Stuck? Try This Order:
1. Check browser console (F12)
2. Check terminal output (server errors?)
3. Check MongoDB (mongosh)
4. Restart servers (npm run dev)
5. Hard refresh browser (Ctrl+Shift+R)
6. Clear cache (DevTools → Clear all)
7. Check QUICK_START.md troubleshooting

---

## ✨ Tips for Best Results

1. **Use Chrome/Firefox** - Best DevTools support
2. **Test one thing at a time** - Don't multi-task
3. **Note issues** - Write down problems
4. **Check console first** - Errors often explain issues
5. **Be systematic** - Follow test cases in order
6. **Take screenshots** - Document success
7. **Check database** - Verify persistence

---

## 🎉 When Everything Works

You should be able to:

✅ Login with three different roles  
✅ Create tickets and resources  
✅ See role-based UI differences  
✅ Persist data to MongoDB  
✅ Search and filter content  
✅ Update ticket status  
✅ Like resources  
✅ Add comments  
✅ Logout and login again with data intact  

**That's success!** 🎊

---

## Next Steps After Testing

### If All Tests Pass:
1. Read **README.md** for all features
2. Explore **DEPLOYMENT.md** for production
3. Review **SETUP_GUIDE.md** for customization

### If Tests Fail:
1. Check **QUICK_START.md** troubleshooting
2. Review error in browser console
3. Check backend terminal output
4. Verify MongoDB is running

---

## 📋 Quick Reference

| Need | Find In |
|------|---------|
| Fast test | This file |
| Detailed tests | TESTING_MANUAL.md |
| Feature info | README.md |
| Setup help | SETUP_GUIDE.md |
| Issues | QUICK_START.md |
| Deploy | DEPLOYMENT.md |

---

## 🚀 Ready to Test?

### One Command to Start:
```bash
npm run dev
```

### Then:
- Open: http://localhost:3000
- Click: "👤 Login as Client"
- Start: Testing!

---

**Good luck! Let me know how it goes!** 🧪✨

Remember: Check the browser console first if anything looks wrong!
