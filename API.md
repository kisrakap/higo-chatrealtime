# API Documentation - Chat Real-time

Dokumentasi lengkap untuk API Backend dan Socket.io Events.

## Backend API Endpoints

### Base URL
```
http://localhost:3001
```

---

## REST API Endpoints

### 1. GET /api/messages
Mengambil riwayat pesan yang tersimpan di database.

**Request:**
```http
GET /api/messages HTTP/1.1
Host: localhost:3001
```

**Response (200 OK):**
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "user": "User-123",
    "teks": "Halo, apa kabar?",
    "waktu": "10:30:45",
    "timestamp": "2024-04-02T10:30:45.000Z"
  },
  {
    "_id": "507f1f77bcf86cd799439012",
    "user": "User-456",
    "teks": "Baik! Kamu gimana?",
    "waktu": "10:31:20",
    "timestamp": "2024-04-02T10:31:20.000Z"
  }
]
```

**Deskripsi:**
- Mengambil maksimal 50 pesan terakhir
- Diurutkan berdasarkan `timestamp` (ascending - oldest first)
- Dipanggil saat aplikasi pertama kali load

**Use Case:**
```javascript
// Frontend - App.vue
onMounted(async () => {
  const response = await fetch("http://localhost:3001/api/messages");
  const history = await response.json();
  daftarPesan.value = history;
});
```

---

## Socket.io Events

Socket.io digunakan untuk real-time communication antara client dan server.

### Connection
Ketika client terhubung ke server:
```javascript
const socket = io("http://localhost:3001");
```

---

### Event: `kirim-pesan` (Client → Server)
Client mengirim pesan ke server.

**Emit dari Frontend:**
```javascript
const data = {
  user: "User-123",
  teks: "Halo semua!",
  waktu: "10:30:45"
};
socket.emit("kirim-pesan", data);
```

**Handler di Backend:**
```javascript
socket.on("kirim-pesan", async (data) => {
  // 1. Simpan ke MongoDB
  const newMessage = new Message(data);
  await newMessage.save();
  
  // 2. Broadcast ke semua client
  io.emit("terima-pesan", data);
});
```

**Data Structure:**
| Field | Type | Deskripsi |
|-------|------|-----------|
| `user` | String | Nama pengguna (auto-generated: "User-xxx") |
| `teks` | String | Isi pesan |
| `waktu` | String | Waktu pesan (format: HH:mm:ss) |

---

### Event: `terima-pesan` (Server → Client)
Server mengirim pesan yang baru ke semua client yang terhubung.

**Listen di Frontend:**
```javascript
socket.on("terima-pesan", (data) => {
  daftarPesan.value.push(data);
});
```

**Data Structure (sama dengan `kirim-pesan`):**
```json
{
  "user": "User-123",
  "teks": "Halo semua!",
  "waktu": "10:30:45"
}
```

---

### Event: `connection` (Built-in)
Dipicu ketika client berhasil terhubung ke server.

**Backend Handler:**
```javascript
io.on("connection", (socket) => {
  console.log("User terhubung:", socket.id);
  
  // socket.id adalah unique identifier untuk setiap client
});
```

---

### Event: `disconnect` (Built-in)
Dipicu ketika client terputus dari server.

**Backend Handler:**
```javascript
socket.on("disconnect", () => {
  console.log("User terputus");
  // Cleanup atau notifikasi ke clients lain
});
```

---

## Database Schema (MongoDB)

### Collection: `messages`

```javascript
{
  _id: ObjectId,           // MongoDB auto-generated ID
  user: String,            // Nama user
  teks: String,            // Isi pesan
  waktu: String,           // Waktu lokal user
  timestamp: Date          // Waktu server (untuk sorting)
}
```

**Example Document:**
```json
{
  "_id": {
    "$oid": "507f1f77bcf86cd799439011"
  },
  "user": "User-789",
  "teks": "Dokumentasi lengkap!",
  "waktu": "14:25:30",
  "timestamp": {
    "$date": "2024-04-02T14:25:30.123Z"
  }
}
```

---

## Error Handling

### Common HTTP Errors

**500 Internal Server Error**
```json
{
  "error": "Database connection failed",
  "message": "MongoDB tidak tersedia"
}
```

**Sollution:** Pastikan MongoDB service running.

---

## Rate Limiting (Optional Future Enhancement)

Saat ini tidak ada rate limiting. Untuk production, tambahkan:
```bash
npm install express-rate-limit
```

```javascript
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit setiap IP ke 100 requests per windowMs
});

app.use(limiter);
```

---

## CORS Configuration

Backend saat ini accept requests dari origin mana pun:
```javascript
cors: {
  origin: "*",
  methods: ["GET", "POST"]
}
```

**Untuk Production, ganti dengan:**
```javascript
cors: {
  origin: "https://yourdomain.com",
  methods: ["GET", "POST"]
}
```

---

## Testing dengan Postman / cURL

### Test GET /api/messages
```bash
curl -X GET http://localhost:3001/api/messages
```

### Test Socket.io (menggunakan socket.io-client library)
```javascript
const io = require('socket.io-client');
const socket = io('http://localhost:3001');

socket.on('connect', () => {
  console.log('Connected!');
  
  socket.emit('kirim-pesan', {
    user: 'Test-User',
    teks: 'Testing message',
    waktu: new Date().toLocaleTimeString()
  });
});

socket.on('terima-pesan', (data) => {
  console.log('Message received:', data);
});
```
