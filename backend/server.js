// const express = require("express");
// const http = require("http");
// const { Server } = require("socket.io");
// const cors = require("cors");

// const app = express();
// app.use(cors()); // Izinkan frontend mengakses backend

// const server = http.createServer(app);
// const io = new Server(server, {
//   cors: {
//     origin: "*", // Dalam produksi, ganti dengan URL frontend kamu
//     methods: ["GET", "POST"],
//   },
// });

// io.on("connection", (socket) => {
//   console.log("User terhubung:", socket.id);

//   // Mendengarkan pesan dari satu client
//   socket.on("kirim-pesan", (data) => {
//     // Kirimkan pesan tersebut ke SEMUA client yang terhubung
//     io.emit("terima-pesan", data);
//   });

//   socket.on("disconnect", () => {
//     console.log("User terputus");
//   });
// });

// server.listen(3001, () => {
//   console.log("Server berjalan di http://localhost:3001");
// });

const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");
const mongoose = require("mongoose"); // 1. Import Mongoose

const app = express();
app.use(cors());

const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*" },
});

// 2. Koneksi ke MongoDB (Localhost)
mongoose
  .connect("mongodb://127.0.0.1:27017/chat_db")
  .then(() => console.log("Terhubung ke MongoDB"))
  .catch((err) => console.error("Gagal konek DB:", err));

// 3. Buat Struktur Tabel (Schema) Pesan
const MessageSchema = new mongoose.Schema({
  user: String,
  teks: String,
  waktu: String,
  timestamp: { type: Date, default: Date.now },
});
const Message = mongoose.model("Message", MessageSchema);

// 4. Endpoint untuk ambil riwayat chat lama
app.get("/api/messages", async (req, res) => {
  const messages = await Message.find().sort({ timestamp: 1 }).limit(50);
  res.json(messages);
});

io.on("connection", (socket) => {
  console.log("User terhubung:", socket.id);

  socket.on("kirim-pesan", async (data) => {
    // 5. Simpan pesan ke MongoDB secara otomatis saat chat masuk
    const newMessage = new Message(data);
    await newMessage.save();

    // 6. Sebar ke semua user
    io.emit("terima-pesan", data);
  });
});

server.listen(3001, () => console.log("Server running on port 3001"));
