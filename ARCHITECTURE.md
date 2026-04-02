# Architecture - Chat Real-time

Dokumentasi arsitektur sistem dan alur data aplikasi Chat Real-time.

## Overview Sistem

```
┌─────────────────┐         Socket.io         ┌──────────────────┐
│                 │◄────────── & HTTP ────────►│                  │
│  Frontend       │    (Real-time Events)     │  Backend         │
│  (Vue 3)        │                           │  (Express.js)    │
│                 │                           │                  │
└─────────────────┘                           └──────────────────┘
       │                                               │
       │                                               │
       └──────────────────────────┬───────────────────┘
                                  │
                          ┌───────▼──────────┐
                          │    MongoDB       │
                          │   (Database)     │
                          └──────────────────┘
```

---

## Technology Stack

### Frontend
- **Vue 3** - Progressive JavaScript Framework
- **Vite** - Build tool & development server
- **Socket.io-client** - Real-time communication library
- **CSS3** - Styling

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **Socket.io** - WebSocket library for real-time
- **Mongoose** - MongoDB ODM
- **MongoDB** - NoSQL database

---

## Data Flow Diagram

### 1. Initial Load (Page Refresh)

```
┌─────────────────────────────────────────────────────────────┐
│ User membuka aplikasi di browser                            │
└────────────────────────┬──────────────────────────────────┘
                         │
                         ▼
        ┌────────────────────────────────────┐
        │ Frontend: onMounted() hook trigger │
        └────────────┬───────────────────────┘
                     │
                     ▼
        ┌────────────────────────────────────────┐
        │ Fetch /api/messages dari backend       │
        └────────────┬───────────────────────────┘
                     │
                     ▼
        ┌────────────────────────────────────────┐
        │ Backend: GET /api/messages handler     │
        │ Query 50 pesan terakhir dari MongoDB   │
        └────────────┬───────────────────────────┘
                     │
                     ▼
        ┌────────────────────────────────────────┐
        │ Return response JSON ke frontend       │
        └────────────┬───────────────────────────┘
                     │
                     ▼
        ┌────────────────────────────────────────┐
        │ Frontend: daftarPesan.value = history  │
        │ Render semua pesan yang ada            │
        └────────────────────────────────────────┘
```

### 2. Sending Message (Real-time)

```
┌──────────────────────────────────────────────────┐
│ User mengetik dan tekan Enter / klik Send button │
└────────────┬─────────────────────────────────────┘
             │
             ▼
    ┌─────────────────────────────┐
    │ kirimPesan() function        │
    │ - Validasi input            │
    │ - Siapkan data              │
    └────────┬────────────────────┘
             │
             ▼
    ┌─────────────────────────────┐
    │ socket.emit("kirim-pesan")  │
    │ Kirim ke server via Socket  │
    └────────┬────────────────────┘
             │
             ▼
    ┌──────────────────────────────────────┐
    │ Backend: socket.on("kirim-pesan")    │
    │ Handler menerima data dari client    │
    └────────┬─────────────────────────────┘
             │
             ▼
    ┌──────────────────────────────────────┐
    │ Create new Message document          │
    │ Save ke MongoDB collection           │
    └────────┬─────────────────────────────┘
             │
             ▼
    ┌──────────────────────────────────────┐
    │ io.emit("terima-pesan", data)        │
    │ Broadcast ke SEMUA clients           │
    └────────┬─────────────────────────────┘
             │
      ┌──────┴──────┬──────────┬──────────┐
      │             │          │          │
      ▼             ▼          ▼          ▼
  ┌────────┐   ┌────────┐ ┌────────┐ ┌────────┐
  │Client 1│   │Client 2│ │Client 3│ │Client N│
  │(Open)  │   │(Open)  │ │(Open)  │ │(Open)  │
  │        │   │        │ │        │ │        │
  │Socket  │   │Socket  │ │Socket  │ │Socket  │
  │on recv │   │on recv │ │on recv │ │on recv │
  │        │   │        │ │        │ │        │
  │Update  │   │Update  │ │Update  │ │Update  │
  │list    │   │list    │ │list    │ │list    │
  └────────┘   └────────┘ └────────┘ └────────┘
       │             │          │          │
       └─────────────┴──────────┴──────────┘
             Semua user lihat pesan yang sama
```

---

## Component Architecture

### Frontend Structure

```
src/
├── App.vue
│   ├── Script Setup
│   │   ├── Socket.io connection
│   │   ├── State (daftarPesan, namaUser, pesanBaru)
│   │   ├── onMounted hook (fetch history)
│   │   ├── socket.on("terima-pesan") listener
│   │   └── kirimPesan() function
│   │
│   ├── Template
│   │   ├── Header (room name + user name)
│   │   ├── Chat box (list pesan)
│   │   │   └── Message bubbles (sent/received styling)
│   │   └── Input area
│   │       ├── Input field
│   │       └── Send button
│   │
│   └── Style (CSS)
│       ├── .chat-container
│       ├── .message-bubble
│       ├── .sent / .received
│       └── Input/button styling
│
└── main.js (Entry point)
    └── createApp(App).mount('#app')
```

### Backend Structure

```
backend/
├── server.js
│   ├── Express setup
│   ├── Socket.io setup
│   ├── MongoDB connection
│   │
│   ├── Schema & Model
│   │   └── Message schema
│   │
│   ├── REST API
│   │   └── GET /api/messages
│   │
│   └── Socket.io Event Handlers
│       ├── io.on("connection")
│       ├── socket.on("kirim-pesan")
│       └── socket.on("disconnect")
│
└── package.json (Dependencies)
```

---

## State Management

### Frontend State (Reactive Data)

```javascript
const socket = io("http://localhost:3001");
const daftarPesan = ref([]);           // Array of message objects
const namaUser = ref("User-xxx");      // Auto-generated user ID
const pesanBaru = ref("");             // Input text dari user
```

**State Flow:**
```
daftarPesan: [
  {
    user: "User-123",
    teks: "Halo",
    waktu: "10:30:45"
  },
  {
    user: "User-456",
    teks: "Hi!",
    waktu: "10:31:00"
  }
  // ... more messages
]
```

---

## Database Schema

### Messages Collection

```javascript
const MessageSchema = new mongoose.Schema({
  user: String,                          // Sender name
  teks: String,                          // Message content
  waktu: String,                         // Local time (HH:mm:ss)
  timestamp: { 
    type: Date, 
    default: Date.now                   // Server timestamp for sorting
  }
});
```

**Queries:**
```javascript
// Get 50 latest messages
Message.find()
  .sort({ timestamp: 1 })
  .limit(50)

// Get messages from specific user
Message.find({ user: "User-123" })

// Delete all messages
Message.deleteMany({})
```

---

## Event Flow Summary

| Event | Direction | Trigger | Handler | Action |
|-------|-----------|---------|---------|--------|
| `connection` | - | Socket.io | Backend | Log connection |
| `kirim-pesan` | Client → Server | User sends message | Backend | Save + Broadcast |
| `terima-pesan` | Server → All Clients | New message sent | Frontend | Update UI |
| `disconnect` | - | User closes/leaves | Backend | Log disconnection |

---

## Performance Considerations

### Current Optimizations
- ✅ Limit message fetch to 50 (prevent large data transfer)
- ✅ Sort by timestamp (efficient database index)
- ✅ Real-time updates via Socket.io (no polling)

### Future Optimizations
- 🔲 Pagination (load more messages on scroll)
- 🔲 Message compression
- 🔲 Redis caching for hot messages
- 🔲 Lazy loading images/media
- 🔲 Message search/filtering

---

## Security Considerations

### Current Implementation
- ⚠️ **No Authentication** - Anyone can access
- ⚠️ **No Input Validation** - Messages not sanitized
- ⚠️ **No Authorization** - No user roles/permissions

### Recommended for Production
```javascript
// 1. Add authentication (JWT, Sessions)
// 2. Validate/sanitize message content
// 3. Rate limiting on messages
// 4. HTTPS + Secure WebSocket (WSS)
// 5. Helmet.js for security headers
// 6. Input length limits
```

---

## Deployment Architecture

### Development Setup (Current)
```
localhost:5173  ←→  localhost:3001  ←→  localhost:27017
(Vite Dev)        (Express)          (MongoDB local)
```

### Production Setup (Recommended)
```
https://yourapp.com
       │
       ├─→ CDN (Static files: frontendchat/dist/)
       │
       └─→ Backend Server (Node.js)
            └─→ MongoDB Cloud (MongoDB Atlas)
```
