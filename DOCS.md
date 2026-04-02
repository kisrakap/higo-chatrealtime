# Complete Documentation - Chat Real-time

Dokumentasi lengkap untuk aplikasi Chat Real-time.

## 📋 Table of Contents

1. [Overview](#overview)
2. [Features](#features)
3. [Project Structure](#project-structure)
4. [Installation](#installation)
5. [Usage](#usage)
6. [Architecture](#architecture)
7. [API Reference](#api-reference)
8. [Database](#database)
9. [Development](#development)
10. [Deployment](#deployment)
11. [Troubleshooting](#troubleshooting)

---

## Overview

**Chat Real-time** adalah aplikasi web yang memungkinkan komunikasi real-time antara multiple users dalam satu chat room. Semua pesan tersimpan di database dan user dapat melihat riwayat chat saat pertama kali membuka aplikasi.

**Tech Stack:**
- Frontend: Vue 3 + Vite
- Backend: Node.js + Express.js + Socket.io
- Database: MongoDB

---

## Features

### ✅ Current Features
- **Real-time Messaging**: Send/receive messages instantly
- **Message History**: Lihat 50 pesan terakhir saat load
- **Auto User ID**: Setiap user mendapat ID unik
- **Multiple Users**: Support unlimited concurrent users
- **Message Persistence**: Semua pesan tersimpan di DB
- **Responsive Design**: Works on desktop & mobile
- **Clean UI**: WhatsApp-like chat interface

### 🔲 Future Features (TODO)
- User authentication (login/register)
- User presence indicator (typing, online status)
- Message editing & deletion
- Image/file sharing
- Message search
- User profiles
- Private messaging
- Chat rooms/channels
- Message reactions/emoji

---

## Project Structure

```
chatrealtime/
│
├── backend/                    # Node.js Express server
│   ├── server.js              # Main server file
│   ├── package.json           # Backend dependencies
│   ├── .gitignore             # Git ignore rules
│   └── node_modules/          # Dependencies (git ignored)
│
├── frontendchat/              # Vue 3 + Vite application
│   ├── src/
│   │   ├── App.vue            # Main Vue component
│   │   ├── main.js            # Entry point
│   │   ├── style.css          # Global styles
│   │   └── assets/            # Images, fonts, etc
│   ├── public/                # Static assets
│   ├── index.html             # HTML template
│   ├── vite.config.js         # Vite configuration
│   ├── package.json           # Frontend dependencies
│   └── node_modules/          # Dependencies (git ignored)
│
├── .gitignore                 # Root git ignore
├── README.md                  # Project overview
├── INSTALL.md                 # Installation guide
├── API.md                     # API documentation
├── ARCHITECTURE.md            # System architecture
├── CONTRIBUTING.md            # Contribution guidelines
└── DOCS.md                    # This file
```

---

## Installation

### Quick Start
1. Clone repository: `git clone <url>`
2. Install backend: `cd backend && npm install`
3. Install frontend: `cd ../frontendchat && npm install`
4. Start MongoDB: `mongod`
5. Run backend: `cd backend && npm start` (terminal 1)
6. Run frontend: `cd frontendchat && npm run dev` (terminal 2)
7. Open: `http://localhost:5173`

**Detailed guide:** See [INSTALL.md](INSTALL.md)

---

## Usage

### Running the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm install          # First time only
npm start           # Start server on port 3001
```

**Terminal 2 - Frontend:**
```bash
cd frontendchat
npm install         # First time only
npm run dev         # Start dev server on port 5173
```

**Terminal 3 - MongoDB (if running locally):**
```bash
mongod              # Start MongoDB server
```

### Using the Chat

1. Open `http://localhost:5173` in browser
2. You'll see chat interface with random user ID (e.g., User-123)
3. Type message in input field
4. Press Enter or click send button
5. Open another browser tab with same URL
6. Send message from tab 1, see it in tab 2 (real-time!)

---

## Architecture

### System Diagram
```
┌──────────────┐                    ┌──────────────┐
│  Browser 1   │◄───Socket.io───────►│              │
│  (Vue 3)     │  Real-time Events   │              │
└──────────────┘                     │  Express     │
                                     │  Server      │◄────── MongoDB
┌──────────────┐                     │              │
│  Browser 2   │◄───Socket.io───────►│              │
│  (Vue 3)     │  Real-time Events   │              │
└──────────────┘                     └──────────────┘
```

### Component Flow
```
onMounted()
├─ Fetch /api/messages
│  └─ Update daftarPesan with history
│
└─ socket.on("terima-pesan")
   └─ Listen for new messages
      └─ Add to daftarPesan

kirimPesan()
├─ Validate input
├─ Emit "kirim-pesan" event
│
└─ Backend receives
   ├─ Save to MongoDB
   └─ Broadcast to all clients
      └─ All browsers receive "terima-pesan"
         └─ Update UI
```

**See:** [ARCHITECTURE.md](ARCHITECTURE.md) for detailed diagrams

---

## API Reference

### REST API

**GET /api/messages**
- Get last 50 messages
- Returns: Array of message objects
- Called on page load

```javascript
const response = await fetch('http://localhost:3001/api/messages');
const messages = await response.json();
```

### Socket.io Events

**Event: kirim-pesan (Client → Server)**
- Sent when user sends message
- Data: `{ user, teks, waktu }`
- Action: Save to DB & broadcast

**Event: terima-pesan (Server → Client)**
- Received by all connected clients
- Data: Same as kirim-pesan
- Action: Update chat UI

**See:** [API.md](API.md) for complete API documentation

---

## Database

### MongoDB Collections

**Collection: messages**
```javascript
{
  _id: ObjectId,
  user: String,           // "User-123"
  teks: String,           // "Hello world"
  waktu: String,          // "14:30:45"
  timestamp: Date         // 2024-04-02T14:30:45Z
}
```

### Database Connection

**Default Connection:**
```
mongodb://127.0.0.1:27017/chat_db
```

**Environment Variable (.env):**
```
MONGODB_URI=mongodb://127.0.0.1:27017/chat_db
```

### Queries

```javascript
// Get all messages
db.messages.find()

// Get messages from specific user
db.messages.find({ user: "User-123" })

// Delete all messages
db.messages.deleteMany({})

// Count messages
db.messages.countDocuments()
```

---

## Development

### Project Structure (Frontend)

**App.vue** - Main component handling:
- State management (daftarPesan, namaUser)
- Socket.io connection
- Message history fetch
- Send message function
- Chat UI rendering

**Reactivity Pattern:**
```javascript
import { ref } from "vue";

const daftarPesan = ref([]);    // Reactive array
const pesanBaru = ref("");      // Reactive string

// Updates automatically trigger re-render
daftarPesan.value.push(newMessage);
```

### Project Structure (Backend)

**server.js** - All-in-one file containing:
- Express app setup
- Socket.io server
- MongoDB connection
- Message schema & model
- REST API endpoint
- Socket event handlers

### Common Development Tasks

**Add Message Timestamp Filter:**
```javascript
// Backend
app.get('/api/messages', async (req, res) => {
  const since = req.query.since || 0;
  const messages = await Message.find({
    timestamp: { $gt: new Date(parseInt(since)) }
  });
  res.json(messages);
});

// Frontend
const response = await fetch(
  `http://localhost:3001/api/messages?since=${Date.now()}`
);
```

**Add User Typing Indicator:**
```javascript
// Client sends
socket.emit("user-typing", { user: namaUser.value });

// Server broadcasts
socket.on("user-typing", (data) => {
  io.emit("typing-indicator", data);
});

// Client receives
socket.on("typing-indicator", (data) => {
  console.log(`${data.user} is typing...`);
});
```

---

## Deployment

### Option 1: Self-Hosted (VPS)

1. Buy VPS (DigitalOcean, Linode, AWS, etc)
2. Install Node.js & MongoDB
3. Clone repository
4. Setup environment variables
5. Build frontend: `npm run build`
6. Use PM2 for process management
7. Setup Nginx as reverse proxy
8. Configure SSL/TLS (Let's Encrypt)

**PM2 Process Manager:**
```bash
npm install -g pm2
pm2 start backend/server.js --name "chat-backend"
pm2 save
pm2 startup
```

### Option 2: Cloud Platforms

**Vercel (Frontend)**
- Deploy `frontendchat/dist/` folder
- Automatic builds on git push
- Free tier available

**Railway / Render (Backend)**
- Deploy `backend/` folder
- Environment variables support
- Auto-restart on crash

**MongoDB Atlas (Database)**
- Cloud-hosted MongoDB
- Automatic backups
- Free tier (512MB)

### Environment Variables (Production)

Create `.env` in backend folder:
```env
PORT=3001
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/chat_db
NODE_ENV=production
FRONTEND_URL=https://yourdomain.com
```

### Build Frontend for Production

```bash
cd frontendchat
npm run build
# Output in dist/ folder
```

---

## Troubleshooting

### Issue: "Cannot connect to MongoDB"

**Symptoms:** Server crashes with MongoDB error

**Solutions:**
1. Check MongoDB is running: `mongod`
2. Check connection string in server.js
3. For Cloud: Verify IP whitelist in MongoDB Atlas

### Issue: "Cannot GET /api/messages"

**Symptoms:** 404 error when loading messages

**Solutions:**
1. Check backend is running on port 3001
2. Check CORS is enabled
3. Check MongoDB has messages data

### Issue: Messages not updating in real-time

**Symptoms:** Send message but don't see it immediately

**Solutions:**
1. Check Socket.io connection (console logs)
2. Check network tab for WebSocket connection
3. Restart both frontend and backend
4. Clear browser cache

### Issue: Port already in use

**Error:** `EADDRINUSE: address already in use :::3001`

**Solutions:**
```bash
# Find process using port
lsof -i :3001

# Kill process
kill -9 <PID>

# Or use different port
NODE_PORT=3002 npm start
```

### Issue: Vite dev server not starting

**Symptoms:** Port 5173 shows blank page

**Solutions:**
1. Check Node.js version: `node -v` (should be 16+)
2. Delete node_modules: `rm -rf node_modules`
3. Reinstall: `npm install`
4. Clear Vite cache: `rm -rf .vite`

---

## Performance Tips

### Frontend Optimizations
- Lazy load message history
- Implement virtual scrolling for large lists
- Cache DOM queries
- Use `v-show` instead of `v-if` for frequent toggles

### Backend Optimizations
- Add database indexes on timestamp
- Implement message pagination
- Use Redis for caching
- Add rate limiting

### Database Optimizations
- Archive old messages
- Create TTL index for auto-deletion
- Monitor query performance
- Optimize MongoDB connection pool

---

## Security Checklist

- [ ] Never hardcode sensitive data
- [ ] Use environment variables for secrets
- [ ] Validate all user input
- [ ] Sanitize message content
- [ ] Add authentication (JWT/Sessions)
- [ ] Use HTTPS in production
- [ ] Implement rate limiting
- [ ] Add CORS restrictions
- [ ] Keep dependencies updated
- [ ] Use MongoDB authentication

---

## License

Specify your license here (MIT, Apache 2.0, etc)

---

## Support & Contact

- **Issues:** [GitHub Issues](https://github.com/yourrepo/issues)
- **Discussions:** [GitHub Discussions](https://github.com/yourrepo/discussions)
- **Email:** your-email@example.com

---

**Last Updated:** April 2024
