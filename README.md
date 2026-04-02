# Chat Real-time 💬

Aplikasi chat real-time modern menggunakan **Vue 3**, **Express.js**, **Socket.io**, dan **MongoDB**. Support multiple users dengan message persistence dan history.

## 🌟 Features

✅ Real-time messaging  
✅ Message history (50 messages)  
✅ Multiple concurrent users  
✅ Auto-generated user IDs  
✅ Responsive design (mobile & desktop)  
✅ Data persistence dengan MongoDB  

## 🚀 Quick Start

```bash
# 1. Clone repository
git clone <repository-url>
cd chatrealtime

# 2. Setup Backend (Terminal 1)
cd backend
npm install
npm start

# 3. Setup Frontend (Terminal 2)
cd ../frontendchat
npm install
npm run dev

# 4. Open browser
# http://localhost:5173
```

Lihat [INSTALL.md](INSTALL.md) untuk panduan instalasi lengkap.

## 📚 Documentation

| File | Deskripsi |
|------|-----------|
| [DOCS.md](DOCS.md) | Dokumentasi lengkap & complete reference |
| [INSTALL.md](INSTALL.md) | Step-by-step installation guide |
| [API.md](API.md) | API endpoints & Socket.io events |
| [ARCHITECTURE.md](ARCHITECTURE.md) | System architecture & data flow |
| [CONTRIBUTING.md](CONTRIBUTING.md) | Panduan kontribusi untuk developers |

## 📁 Project Structure

```
chatrealtime/
├── backend/              # Express + Socket.io + MongoDB
│   ├── server.js        # Main server
│   └── package.json
├── frontendchat/         # Vue 3 + Vite
│   ├── src/App.vue      # Main component
│   └── package.json
├── DOCS.md              # Complete documentation
├── INSTALL.md           # Installation guide
├── API.md               # API reference
├── ARCHITECTURE.md      # Architecture diagrams
├── CONTRIBUTING.md      # Contribution guidelines
└── .gitignore           # Git ignore rules
```

## 🛠️ Tech Stack

### Frontend
- Vue 3 (Composition API)
- Vite (Build tool)
- Socket.io-client
- CSS3

### Backend
- Node.js + Express.js
- Socket.io (Real-time)
- Mongoose ODM
- MongoDB

## 📦 Dependencies

### Backend
```json
{
  "cors": "^2.8.6",
  "express": "^5.2.1",
  "mongoose": "^9.3.3",
  "nodemon": "^3.1.14",
  "socket.io": "^4.8.3"
}
```

### Frontend
```json
{
  "socket.io-client": "^4.8.3",
  "vue": "^3.5.30",
  "@vitejs/plugin-vue": "^6.0.5",
  "vite": "^8.0.1"
}
```

## 🚀 Build untuk Production

```bash
cd frontendchat
npm run build
# Output: frontendchat/dist/
```

## 📝 Environment Variables

Buat file `.env` di folder `backend/`:
```env
PORT=3001
MONGODB_URI=mongodb://127.0.0.1:27017/chat_db
NODE_ENV=development
```

## 🐛 Troubleshooting

| Problem | Solution |
|---------|----------|
| MongoDB connection error | Pastikan `mongod` service running |
| Port already in use | Ubah PORT di `.env` atau kill process yang running |
| Module not found | Jalankan `npm install` lagi |
| Real-time not working | Check Socket.io connection di console |

Lihat [DOCS.md](DOCS.md) untuk troubleshooting lengkap.

## 🤝 Contributing

Ikuti panduan di [CONTRIBUTING.md](CONTRIBUTING.md) untuk berkontribusi.

Commit message format:
```
git commit -m "feat: Add typing indicator"
git commit -m "fix: Fix message display on mobile"
git commit -m "docs: Update API documentation"
```

## 📄 License

MIT License

## 📮 Support

- 📖 Lihat [DOCS.md](DOCS.md) untuk dokumentasi lengkap
- 🎯 Check [API.md](API.md) untuk API reference
- 🏗️ Review [ARCHITECTURE.md](ARCHITECTURE.md) untuk system design
- 💻 Baca [CONTRIBUTING.md](CONTRIBUTING.md) untuk development guide
