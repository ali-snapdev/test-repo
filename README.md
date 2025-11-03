# Support Portal Application

A comprehensive support portal application similar to FreshDesk, featuring Google SSO authentication, role-based access control, ticket management, and a resource knowledge base.

## Features

### 🔐 Authentication & Security
- **Google SSO Integration**: Sign in with Google OAuth 2.0
- **JWT Token Management**: Secure session management with JWT
- **Role-Based Access Control**: Different permissions for different user roles

### 👥 User Roles
1. **Client**: Can create and view their own tickets, access public resources
2. **Support Engineer**: Can manage tickets, create resources, access internal resources
3. **Admin**: Full system access, can manage users and all resources

### 🎫 Ticket Management
- Create, view, and manage support tickets
- Real-time status tracking (Open, In Progress, Resolved, Closed)
- Priority levels (Low, Medium, High, Critical)
- Comments and communication threads
- Category classification (Technical, Billing, General, Feature Request)
- Ticket assignment to support engineers

### 📚 Resource Management
- Create and publish helpful resources and documentation
- Multiple visibility levels (Public, Internal, Private)
- Category organization
- Search and filtering functionality
- Like and view tracking
- Tags for easy categorization

### 📊 Dashboard
- Overview statistics (total tickets, open tickets, available resources)
- Recent activity summaries
- Quick access to main features
- Role-specific information display

## Technology Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **Authentication**: Google OAuth 2.0, JWT
- **Security**: CORS, bcryptjs

### Frontend
- **Library**: React 18
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Authentication**: @react-oauth/google
- **Styling**: CSS3

## Project Structure

```
support-portal/
├── server/
│   ├── config/
│   │   └── database.js           # MongoDB connection configuration
│   ├── middleware/
│   │   └── auth.js               # Authentication & authorization middleware
│   ├── models/
│   │   ├── User.js               # User schema and model
│   │   ├── Ticket.js             # Ticket schema and model
│   │   └── Resource.js           # Resource schema and model
│   ├── routes/
│   │   ├── auth.js               # Authentication endpoints
│   │   ├── tickets.js            # Ticket management endpoints
│   │   ├── resources.js          # Resource management endpoints
│   │   └── users.js              # User management endpoints
│   └── index.js                  # Express server entry point
├── client/
│   ├── public/
│   │   └── index.html            # HTML entry point
│   └── src/
│       ├── components/
│       │   └── Navigation.js      # Navigation bar component
│       ├── pages/
│       │   ├── Login.js           # Google SSO login page
│       │   ├── Dashboard.js       # Dashboard page
│       │   ├── Tickets.js         # Tickets management page
│       │   └── Resources.js       # Resources page
│       ├── utils/
│       │   └── api.js             # Axios API client with interceptors
│       ├── App.js                # Main application component
│       └── index.js              # React entry point
├── package.json                  # Root package configuration
└── README.md                     # Documentation
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local or cloud instance)
- Google OAuth 2.0 Credentials

### Environment Variables

Create a `.env` file in the root directory:

```env
# Server Configuration
PORT=5000
MONGODB_URI=mongodb://localhost:27017/support-portal
JWT_SECRET=your-secret-key-here

# Google OAuth
GOOGLE_CLIENT_ID=your-google-client-id-here
```

Create a `.env` file in the `client` directory:

```env
REACT_APP_GOOGLE_CLIENT_ID=your-google-client-id-here
REACT_APP_API_URL=http://localhost:5000/api
```

### Installation Steps

1. **Clone and Setup**
   ```bash
   git clone <repository-url>
   cd support-portal
   npm install
   cd client
   npm install
   cd ..
   ```

2. **Start MongoDB**
   ```bash
   mongod
   ```

3. **Run Application in Development Mode**
   ```bash
   npm run dev
   ```

   This starts both the backend server (port 5000) and React frontend (port 3000).

4. **Access Application**
   - Open your browser and navigate to `http://localhost:3000`

### Separate Commands

**Backend only:**
```bash
npm run server
```

**Frontend only:**
```bash
npm run client
```

**Build for production:**
```bash
npm run build
```

## API Endpoints

### Authentication
- `POST /api/auth/google-signin` - Google OAuth sign-in
- `POST /api/auth/logout` - Logout
- `GET /api/auth/me` - Get current user

### Tickets
- `POST /api/tickets` - Create ticket
- `GET /api/tickets` - Get all tickets (filtered by role)
- `GET /api/tickets/:id` - Get ticket details
- `PATCH /api/tickets/:id` - Update ticket
- `POST /api/tickets/:id/comments` - Add comment to ticket
- `DELETE /api/tickets/:id` - Delete ticket (admin only)

### Resources
- `POST /api/resources` - Create resource (engineer/admin only)
- `GET /api/resources` - Get all resources
- `GET /api/resources/:id` - Get resource details
- `PATCH /api/resources/:id` - Update resource
- `POST /api/resources/:id/like` - Like/unlike resource
- `DELETE /api/resources/:id` - Delete resource

### Users
- `GET /api/users` - Get all users (admin only)
- `GET /api/users/:id` - Get user profile
- `PATCH /api/users/:id` - Update user profile
- `PATCH /api/users/:id/role` - Update user role (admin only)
- `DELETE /api/users/:id` - Deactivate user (admin only)

## Key Features Explained

### Google SSO Authentication
- Users can sign in with their Google account
- Automatic user creation on first login
- Secure JWT token generation for session management
- Token stored in localStorage for persistence

### Role-Based Access Control
- Different UI based on user role
- API endpoints protected with role validation
- Middleware ensures authorization before processing requests
- Clients can only see their own tickets

### Ticket Management
- Clients can create support tickets with priority and category
- Support engineers can update ticket status and assign to themselves
- Comments system for communication
- Status tracking through complete lifecycle
- View recent activity in dashboard

### Resource Management
- Support engineers can create helpful resources
- Multiple visibility options (Public, Internal for engineers, Private)
- Search and filter by category
- Like system to gauge resource popularity
- View count tracking
- Tag system for organization

### Dashboard Analytics
- Real-time statistics
- Recent tickets and resources display
- Quick action buttons
- Role-specific information

## Security Features

1. **JWT Authentication**: Secure token-based authentication
2. **CORS**: Cross-Origin Resource Sharing configured
3. **Authorization Middleware**: Role-based access control
4. **Protected Routes**: Private routes require authentication
5. **Google OAuth**: Industry-standard authentication
6. **Token Expiration**: JWT tokens expire after 7 days
7. **Automatic Logout**: Invalid tokens trigger re-login

## Development Notes

### Adding New Features

1. **Backend**:
   - Add new routes in `server/routes/`
   - Create models if needed in `server/models/`
   - Use middleware for authentication/authorization

2. **Frontend**:
   - Create new pages in `client/src/pages/`
   - Add components in `client/src/components/`
   - Use API utility from `client/src/utils/api.js`
   - Style with corresponding CSS files

### Best Practices

- Keep API calls centralized in `utils/api.js`
- Use environment variables for configuration
- Implement proper error handling
- Add loading and success states
- Validate input on both client and server
- Use role-based checks before rendering

## Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running locally or cloud instance is accessible
- Check MONGODB_URI in .env file
- Verify network connectivity

### Google OAuth Issues
- Verify GOOGLE_CLIENT_ID is correct
- Ensure redirect URIs are configured in Google Console
- Check for browser console errors

### CORS Issues
- Verify CORS configuration in server/index.js
- Check API_URL in frontend .env
- Ensure ports are correctly configured

## Future Enhancements

- File upload for tickets and resources
- Email notifications
- Advanced analytics and reporting
- Multi-language support
- Dark mode
- Mobile app
- Real-time notifications
- Advanced search with Elasticsearch
- SLA tracking
- Performance metrics

## License

MIT

## Support

For issues and questions, please create an issue in the repository.
