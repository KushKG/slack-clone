# Slack Clone - Setup Instructions

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm
- MongoDB (local or cloud)
- Git

### 1. Install Dependencies

```bash
# Install server dependencies
npm install

# Install client dependencies
cd client && npm install && cd ..
```

### 2. Environment Setup

Create environment files:

**Server (.env):**
```bash
cp env.example .env
```

Edit `.env` with your settings:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/slack-clone
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
MAX_FILE_SIZE=10485760
UPLOAD_PATH=./uploads
CLIENT_URL=http://localhost:3000
```

**Client (.env):**
```bash
cd client && cp env.example .env
```

### 3. Database Setup

Make sure MongoDB is running:
```bash
# If using local MongoDB
mongod

# Or use MongoDB Atlas (cloud)
# Update MONGODB_URI in .env with your Atlas connection string
```

### 4. Start the Application

```bash
# Start both server and client
npm run dev

# Or start separately:
# Terminal 1 - Server
npm run server

# Terminal 2 - Client
npm run client
```

### 5. Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **Health Check**: http://localhost:5000/api/health

## 🏗️ Project Structure

```
slack-clone/
├── server/                 # Backend (Node.js + Express)
│   ├── config/            # Database configuration
│   ├── middleware/        # Authentication middleware
│   ├── models/           # MongoDB models
│   ├── routes/           # API routes
│   ├── socket/           # WebSocket handlers
│   └── index.js          # Server entry point
├── client/               # Frontend (React + TypeScript)
│   ├── src/
│   │   ├── components/   # React components
│   │   ├── contexts/     # React contexts
│   │   ├── pages/        # Page components
│   │   └── App.tsx       # Main app component
│   └── public/          # Static assets
├── uploads/              # File uploads directory
└── package.json         # Root package.json
```

## 🔧 Features Implemented

### ✅ Core Features (MVP)
- **User Authentication**: Registration, login, JWT tokens
- **Real-time Messaging**: WebSocket-based instant messaging
- **Channels**: Create, join, and manage public/private channels
- **Direct Messages**: Private 1:1 conversations
- **File Sharing**: Upload and share files (images, documents)
- **Typing Indicators**: Real-time typing status
- **Notifications**: Browser notifications for new messages
- **Responsive Design**: Mobile-friendly interface

### 🎨 UI Components
- **Landing Page**: Welcome screen with feature overview
- **Authentication**: Login and registration forms
- **Main App**: Sidebar navigation + chat interface
- **Channel Chat**: Real-time channel messaging
- **Direct Messages**: Private conversation interface
- **Modals**: Channel creation, user profile
- **Responsive**: Mobile-optimized design

### 🔌 API Endpoints

#### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - User logout

#### Channels
- `GET /api/channels` - Get user's channels
- `POST /api/channels` - Create new channel
- `GET /api/channels/:id` - Get channel details
- `POST /api/channels/:id/join` - Join channel
- `POST /api/channels/:id/leave` - Leave channel

#### Messages
- `GET /api/messages/channel/:id` - Get channel messages
- `GET /api/messages/dm/:id` - Get DM messages
- `POST /api/messages/channel/:id` - Send channel message
- `POST /api/messages/dm` - Send direct message

#### Users
- `GET /api/users` - Get all users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update profile
- `GET /api/users/dms` - Get user's DMs

#### Files
- `POST /api/files/upload` - Upload file
- `GET /api/files/:filename` - Get file info
- `GET /api/files/download/:filename` - Download file

## 🛠️ Technology Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Socket.io** - Real-time communication
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Multer** - File uploads
- **bcryptjs** - Password hashing

### Frontend
- **React 18** - UI framework
- **TypeScript** - Type safety
- **React Router** - Client-side routing
- **Socket.io Client** - Real-time communication
- **Axios** - HTTP client
- **Lucide React** - Icons

## 🚀 Deployment

### Development
```bash
npm run dev
```

### Production Build
```bash
# Build client
npm run build

# Start production server
npm start
```

### Environment Variables (Production)
```env
NODE_ENV=production
MONGODB_URI=mongodb://your-production-db
JWT_SECRET=your-production-secret
CLIENT_URL=https://your-domain.com
```

## 🐛 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check MONGODB_URI in .env
   - Verify network connectivity

2. **Port Already in Use**
   - Change PORT in .env
   - Kill existing processes: `lsof -ti:5000 | xargs kill`

3. **CORS Errors**
   - Check CLIENT_URL in server .env
   - Ensure client URL matches exactly

4. **File Upload Issues**
   - Check uploads directory permissions
   - Verify MAX_FILE_SIZE setting
   - Ensure file types are allowed

### Debug Mode
```bash
# Enable debug logging
DEBUG=* npm run server
```

## 📱 Mobile Support

The app is fully responsive and works on:
- Desktop browsers
- Tablet devices
- Mobile phones
- Progressive Web App (PWA) ready

## 🔒 Security Features

- JWT token authentication
- Password hashing with bcrypt
- Input validation and sanitization
- CORS protection
- Rate limiting
- File upload restrictions
- XSS protection

## 🎯 Next Steps

### Potential Enhancements
- Message reactions (emoji)
- Message editing/deletion
- Unread message tracking
- Search functionality
- Message threading
- Voice/video calls
- Screen sharing
- Bot integrations

### Performance Optimizations
- Message pagination
- Image optimization
- Caching strategies
- Database indexing
- CDN for file uploads

## 📞 Support

For issues or questions:
1. Check the troubleshooting section
2. Review the console logs
3. Check network requests in browser dev tools
4. Verify environment variables

## 🎉 Success!

Once everything is running, you should see:
- Landing page at http://localhost:3000
- Ability to register/login
- Real-time messaging in channels and DMs
- File sharing functionality
- Responsive design on all devices

Enjoy your Slack clone! 🚀
