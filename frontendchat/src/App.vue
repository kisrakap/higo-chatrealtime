<script setup>
import { ref, onMounted } from "vue";
import { io } from "socket.io-client";

const socket = io("http://localhost:3001");
const daftarPesan = ref([]);
const namaUser = ref("User-" + Math.floor(Math.random() * 1000));
const pesanBaru = ref("");

onMounted(async () => {
  // 1. Ambil data dari database lewat API kita
  const response = await fetch("http://localhost:3001/api/messages");
  const history = await response.json();
  daftarPesan.value = history;

  // 2. Dengarkan pesan baru (realtime)
  socket.on("terima-pesan", (data) => {
    daftarPesan.value.push(data);
  });
});

const kirimPesan = () => {
  if (pesanBaru.value.trim() !== "") {
    const data = {
      user: namaUser.value,
      teks: pesanBaru.value,
      waktu: new Date().toLocaleTimeString(),
    };
    socket.emit("kirim-pesan", data);
    pesanBaru.value = "";
  }
};
</script>

<template>
  <div class="chat-container">
    <div class="header">
      <h3>💬 Room: Umum</h3>
      <small
        >Login sebagai: <b>{{ namaUser }}</b></small
      >
    </div>

    <div class="chat-box" ref="chatWindow">
      <div
        v-for="(msg, index) in daftarPesan"
        :key="index"
        :class="[
          'message-wrapper',
          msg.user === namaUser ? 'sent' : 'received',
        ]"
      >
        <div class="message-bubble">
          <small class="sender-name" v-if="msg.user !== namaUser">{{
            msg.user
          }}</small>
          <p class="text">{{ msg.teks }}</p>
          <span class="time">{{ msg.waktu }}</span>
        </div>
      </div>
    </div>

    <div class="input-area">
      <input
        v-model="pesanBaru"
        @keyup.enter="kirimPesan"
        placeholder="Ketik pesan..."
      />
      <button @click="kirimPesan">
        <svg viewBox="0 0 24 24" width="24" height="24">
          <path
            fill="currentColor"
            d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"
          ></path>
        </svg>
      </button>
    </div>
  </div>
</template>

<style scoped>
/* Container Utama */
.chat-container {
  max-width: 500px;
  width: 90%;
  margin: 20px auto;
  display: flex;
  flex-direction: column;
  height: 90vh;
  background: #e5ddd5; /* Warna background khas chat */
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
}

.header {
  background: #075e54;
  color: white;
  padding: 15px;
  text-align: left;
}

/* Area Chat */
.chat-box {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

/* Pembungkus Pesan */
.message-wrapper {
  display: flex;
  width: 100%;
}

/* Logika Kanan (Sent) */
.sent {
  justify-content: flex-end;
}

/* Logika Kiri (Received) */
.received {
  justify-content: flex-start;
}

/* Bubble Chat */
.message-bubble {
  max-width: 70%;
  padding: 8px 12px;
  border-radius: 10px;
  position: relative;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
}

.sent .message-bubble {
  background: #dcf8c6;
  color: #303030;
  border-top-right-radius: 0;
}

.received .message-bubble {
  background: #ffffff;
  color: #303030;
  border-top-left-radius: 0;
}

/* Detail Teks */
.sender-name {
  display: block;
  font-weight: bold;
  color: #075e54;
  font-size: 0.8em;
  margin-bottom: 4px;
}

.text {
  margin: 0;
  line-height: 1.4;
  text-align: left;
}

.time {
  font-size: 0.65em;
  color: #888;
  display: block;
  text-align: right;
  margin-top: 4px;
}

/* Input Area */
.input-area {
  background: #f0f0f0;
  padding: 10px;
  display: flex;
  gap: 10px;
}

input {
  flex: 1;
  padding: 12px;
  border: none;
  border-radius: 25px;
  outline: none;
}

button {
  background: #075e54;
  color: white;
  border: none;
  width: 45px;
  height: 45px;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

button:hover {
  background: #128c7e;
}
</style>
