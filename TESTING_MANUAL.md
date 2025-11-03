# Testing Manual - Support Portal

## Pre-Test Setup (10 minutes)

### 1. Install Dependencies
```bash
cd /home/engine/project
npm install
cd client && npm install && cd ..
```

### 2. Start MongoDB
```bash
# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod

# Windows - run as Administrator
net start MongoDB

# Verify it's running
mongosh
exit
```

### 3. Create Environment Files

**Root `.env`:**
```bash
cat > .env << EOF
PORT=5000
MONGODB_URI=mongodb://localhost:27017/support-portal
JWT_SECRET=test-secret-key
GOOGLE_CLIENT_ID=test-client-id
EOF
```

**Client `.env`:**
```bash
cat > client/.env << EOF
REACT_APP_GOOGLE_CLIENT_ID=test-client-id
REACT_APP_API_URL=http://localhost:5000/api
EOF
```

### 4. Start the Application
```bash
npm run dev
```

Wait for both servers to start:
- Backend: "Server running on port 5000"
- Frontend: "Compiled successfully!"

### 5. Access Application
Open browser: `http://localhost:3000`

---

## Test Scenarios

### TEST 1: Authentication & Navigation

**Objective:** Verify login and role-based UI

**Steps:**
1. On login page, click **"👤 Login as Client"** button
2. **Verify:**
   - ✅ Redirected to Dashboard
   - ✅ Navigation bar shows "John Client" with "client" role badge
   - ✅ Logout button visible

**Expected Result:** Login successful, dashboard displays

---

### TEST 2: Dashboard Overview (Client View)

**Objective:** Verify dashboard stats and recent activity

**Current User:** Client

**Steps:**
1. Observe Dashboard page
2. **Verify:**
   - ✅ "Welcome, John Client! 👋" header visible
   - ✅ Four stat cards showing: Total Tickets, Open Tickets, Resources, Role
   - ✅ "Recent Tickets" section visible (may be empty)
   - ✅ "Recent Resources" section visible (may be empty)
   - ✅ NO "Engineer Actions" section visible

**Expected Result:** Dashboard displays client-appropriate content

---

### TEST 3: Create Ticket (Client)

**Objective:** Test ticket creation

**Current User:** Client

**Steps:**
1. Click **"Tickets"** in navigation
2. Click **"➕ Create Ticket"** button
3. Fill form:
   - **Title:** "Cannot login to account"
   - **Description:** "I've forgotten my password and cannot log in. I need help resetting it."
   - **Category:** "Technical"
   - **Priority:** "High"
4. Click **"Create Ticket"** button
5. **Verify:**
   - ✅ Form closes
   - ✅ Success message appears: "Ticket created successfully!"
   - ✅ New ticket appears in list with:
     - Ticket ID (e.g., TICKET-1234567890)
     - Title: "Cannot login to account"
     - Status badge: "open"
     - Priority badge: "high"

**Expected Result:** Ticket created and appears in list

---

### TEST 4: Add Comment to Ticket (Client)

**Objective:** Test commenting system

**Current User:** Client

**Steps:**
1. In Tickets list, click **"▶ Details"** on the ticket you just created
2. **Verify details section expands** showing comments area
3. Type in comment box: "This is very urgent, I have an important meeting tomorrow"
4. Click **"Add Comment"** button
5. **Verify:**
   - ✅ Comment appears in comments list
   - ✅ Shows "John Client" as author
   - ✅ Shows comment text
   - ✅ Success message displays

**Expected Result:** Comment added and visible

---

### TEST 5: Filter Tickets (Client)

**Objective:** Test filtering functionality

**Current User:** Client

**Steps:**
1. In Tickets page, use filter dropdowns:
   - Status filter: Select "Open"
   - Priority filter: Select "High"
2. **Verify:**
   - ✅ Only the high-priority open ticket shows

3. Change filters to "Closed" status
   - **Verify:** ✅ Ticket list is empty (no closed tickets)

4. Reset filters to "All Status" and "All Priorities"
   - **Verify:** ✅ Ticket reappears

**Expected Result:** Filters work correctly

---

### TEST 6: Switch to Engineer View

**Objective:** Test role switching and different UI

**Steps:**
1. Click **"Logout"** button (top right)
2. Confirm logged out and back on login page
3. Click **"🔧 Login as Engineer"** button
4. **Verify:**
   - ✅ Redirected to Dashboard
   - ✅ Shows "Sarah Engineer" with "support_engineer" role

**Expected Result:** Successfully switched to engineer account

---

### TEST 7: View All Tickets (Engineer)

**Objective:** Verify engineers can see all tickets

**Current User:** Engineer

**Steps:**
1. Click **"Tickets"** in navigation
2. **Verify:**
   - ✅ See the ticket created by client (visible even though engineer didn't create it)
   - ✅ Ticket ID, title, status, and priority visible
   - ✅ Different UI: can see ticket status as dropdown select

**Expected Result:** Engineer sees all tickets, not just own

---

### TEST 8: Update Ticket Status (Engineer)

**Objective:** Test ticket status management

**Current User:** Engineer

**Steps:**
1. In Tickets list, find the client's ticket
2. Click dropdown where status shows "open"
3. Select **"in_progress"**
4. **Verify:**
   - ✅ Status updates immediately to "in_progress"
   - ✅ Badge color changes to orange
   - ✅ Success message appears: "Ticket updated successfully!"

5. Click "▶ Details" to expand
6. Add comment: "We've started investigating this issue. Will update you soon."
7. Click **"Add Comment"**
8. **Verify:** ✅ Comment added as "Sarah Engineer"

**Expected Result:** Status updated, comment added by engineer

---

### TEST 9: Create Resource (Engineer)

**Objective:** Test resource creation

**Current User:** Engineer

**Steps:**
1. Click **"Resources"** in navigation
2. Click **"➕ Create Resource"** button
3. Fill form:
   - **Title:** "Complete Guide to Password Reset"
   - **Description:** "A comprehensive step-by-step guide for users who have forgotten their password"
   - **Content:** "STEP 1: Navigate to Login Page\nGo to our website and click the login button.\n\nSTEP 2: Click Forgot Password\nOn the login form, you'll see a 'Forgot Password?' link. Click it.\n\nSTEP 3: Enter Your Email\nEnter the email associated with your account.\n\nSTEP 4: Check Your Email\nCheck your inbox (including spam) for a reset link.\n\nSTEP 5: Reset Password\nClick the link and follow the instructions to create a new password."
   - **Category:** "How-To"
   - **Visibility:** "Public"
   - **Tags:** "password, account, security, forgotten"
4. Click **"Create Resource"** button
5. **Verify:**
   - ✅ Success message: "Resource created successfully!"
   - ✅ Resource appears in grid
   - ✅ Shows title and description
   - ✅ Shows tags

**Expected Result:** Resource created and visible

---

### TEST 10: Search Resources (Engineer)

**Objective:** Test resource search

**Current User:** Engineer

**Steps:**
1. In Resources page, find search box
2. Type: "password"
3. **Verify:**
   - ✅ Resource list filters to show only "Complete Guide to Password Reset"

4. Clear search box and type: "forgotten"
5. **Verify:**
   - ✅ Same resource still appears (matched by tag)

6. Clear search and type: "nonexistent"
7. **Verify:**
   - ✅ Empty state message: "No resources match your search."

**Expected Result:** Search filters correctly

---

### TEST 11: View and Like Resource

**Objective:** Test resource viewing and interaction

**Current User:** Engineer

**Steps:**
1. Clear search box (if any filters active)
2. Find the password reset resource in grid
3. Click **"▶ View"** button
4. **Verify details expand:**
   - ✅ Full content displays
   - ✅ Shows author: "Sarah Engineer"
   - ✅ Shows created date
   - ✅ Shows visibility: "public"

5. Click heart icon (❤️) to like
6. **Verify:**
   - ✅ Like count increases from 0 to 1
   - ✅ Heart icon changes color (red/filled)

7. Click heart again to unlike
8. **Verify:**
   - ✅ Like count decreases to 0
   - ✅ Heart returns to normal color

**Expected Result:** Resource viewing and likes work

---

### TEST 12: Category Filter (Engineer)

**Objective:** Test category filtering

**Current User:** Engineer

**Steps:**
1. In Resources, use Category filter dropdown
2. Select **"How-To"**
3. **Verify:**
   - ✅ Shows the password guide resource

4. Select **"Troubleshooting"**
5. **Verify:**
   - ✅ Empty state (no resources in that category)

6. Change to **"All Categories"**
7. **Verify:**
   - ✅ Password guide shows again

**Expected Result:** Category filter works

---

### TEST 13: Create Internal Resource (Engineer)

**Objective:** Test visibility levels

**Current User:** Engineer

**Steps:**
1. Click **"➕ Create Resource"** button
2. Fill form:
   - **Title:** "Internal: Troubleshooting Database Connection"
   - **Description:** "Troubleshooting guide for internal engineers"
   - **Content:** "If database connection fails...\n1. Check connection string\n2. Verify credentials\n3. Check firewall settings"
   - **Category:** "Troubleshooting"
   - **Visibility:** "Internal (Engineers Only)"
   - **Tags:** "internal, database, troubleshooting"
3. Click **"Create Resource"** button
4. **Verify:** ✅ Resource created successfully

**Expected Result:** Internal resource created

---

### TEST 14: Switch to Client and Verify Visibility

**Objective:** Test role-based resource visibility

**Steps:**
1. Click **"Logout"**
2. Click **"👤 Login as Client"**
3. Go to **"Resources"**
4. **Verify:**
   - ✅ See public "Password Reset" resource
   - ✅ Do NOT see "Internal: Troubleshooting" resource
   - ✅ Total resources count: 1

**Expected Result:** Clients only see public resources

---

### TEST 15: Admin Access (Optional)

**Objective:** Test admin privileges

**Steps:**
1. Logout (if needed) and click **"👨‍💼 Login as Admin"**
2. Go to **"Tickets"** - verify can see all tickets
3. Go to **"Resources"** - verify can see all resources including internal ones
4. **Verify:**
   - ✅ Same UI as engineer (can manage tickets and resources)

**Expected Result:** Admin can access everything

---

### TEST 16: Dashboard Statistics

**Objective:** Verify dashboard updates with created data

**Current User:** Client (Login as Client)

**Steps:**
1. Go to Dashboard
2. **Verify stat cards:**
   - ✅ Total Tickets: 1
   - ✅ Open Tickets: 0 (since engineer changed to "in_progress")
   - ✅ Resources: 1 (only sees public)
   - ✅ Recent Tickets section shows the in_progress ticket
   - ✅ Recent Resources section shows the password guide

**Expected Result:** Dashboard stats are accurate

---

### TEST 17: Logout and Re-login

**Objective:** Test session persistence and logout

**Steps:**
1. Click **"Logout"** button
2. **Verify:**
   - ✅ Redirected to login page
   - ✅ localStorage cleared (verify in DevTools if needed)

3. Click **"👤 Login as Client"** again
4. **Verify:**
   - ✅ Successfully logged back in
   - ✅ Dashboard loads with previous data intact

**Expected Result:** Logout and re-login work correctly

---

### TEST 18: Database Verification

**Objective:** Verify data persists in MongoDB

**Steps:**
1. Open terminal
2. Connect to MongoDB:
   ```bash
   mongosh
   use support-portal
   show collections
   ```

3. **Verify collections exist:**
   ```bash
   db.users.find()        # Should show test users
   db.tickets.find()      # Should show created ticket
   db.resources.find()    # Should show created resources
   exit
   ```

4. **Check counts:**
   - ✅ Users: At least 3 (client, engineer, admin from test logins)
   - ✅ Tickets: At least 1 (from client creation)
   - ✅ Resources: At least 2 (from engineer creation)

**Expected Result:** Data persists in database

---

## Browser Console Checks

While testing, periodically check browser console (F12 → Console):

**Verify NO errors:**
- ❌ 404 errors on API calls
- ❌ CORS errors
- ❌ Unhandled promise rejections
- ❌ Missing components warnings

**Should see:**
- ✅ Clean console or only info/debug messages
- ✅ Successful API responses

---

## Test Summary Checklist

| Test # | Scenario | Status | Notes |
|--------|----------|--------|-------|
| 1 | Authentication & Navigation | ⬜ | |
| 2 | Dashboard Overview (Client) | ⬜ | |
| 3 | Create Ticket | ⬜ | |
| 4 | Add Comment to Ticket | ⬜ | |
| 5 | Filter Tickets | ⬜ | |
| 6 | Switch to Engineer | ⬜ | |
| 7 | View All Tickets | ⬜ | |
| 8 | Update Ticket Status | ⬜ | |
| 9 | Create Resource | ⬜ | |
| 10 | Search Resources | ⬜ | |
| 11 | View and Like Resource | ⬜ | |
| 12 | Category Filter | ⬜ | |
| 13 | Create Internal Resource | ⬜ | |
| 14 | Client Visibility Check | ⬜ | |
| 15 | Admin Access | ⬜ | |
| 16 | Dashboard Statistics | ⬜ | |
| 17 | Logout and Re-login | ⬜ | |
| 18 | Database Verification | ⬜ | |

**Legend:** ⬜ = Not tested, ✅ = Passed, ❌ = Failed

---

## Troubleshooting During Testing

### Issue: Button clicks don't work
**Solution:** Check browser console for errors, ensure backend is running

### Issue: Data not saving
**Solution:** Verify MongoDB is running with `mongosh`

### Issue: See old data after logout
**Solution:** Clear localStorage: DevTools → Application → Clear all

### Issue: Resources show as undefined
**Solution:** 
- Check console for API errors
- Verify backend is running
- Restart frontend with `npm run client`

### Issue: Wrong role after login
**Solution:**
- Logout and clear cache (Ctrl+Shift+R)
- Login again

---

## Performance Notes

**Expected page load times:**
- Login page: < 2 seconds
- Dashboard: < 3 seconds
- Tickets/Resources: < 2 seconds

**Expected response times:**
- Create ticket: < 1 second
- Create resource: < 1 second
- Update status: < 500ms

---

## Next Steps After Testing

1. **All tests passing?** ✅
   - Document any issues found
   - Report bugs to development team

2. **Ready for production?**
   - Set up real Google OAuth credentials
   - Deploy to cloud (see DEPLOYMENT.md)
   - Set up monitoring

3. **Want to extend?**
   - Add file upload feature
   - Add email notifications
   - Enhance search with Elasticsearch

---

## Test Completion

**Date Tested:** ____________

**Tester Name:** ____________

**Overall Result:** ☐ Pass ☐ Fail

**Issues Found:** 
```
1. 
2. 
3. 
```

**Notes:**
```
[Add any additional observations]
```

---

Good luck with testing! 🚀 If you find any issues, refer to QUICK_START.md troubleshooting section.
