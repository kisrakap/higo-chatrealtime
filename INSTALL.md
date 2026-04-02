# Panduan Instalasi Chat Real-time

Panduan lengkap untuk setup aplikasi Chat Real-time di mesin lokal Anda.

## Prerequisites

Pastikan Anda sudah menginstall:
- **Node.js** v16+ ([Download](https://nodejs.org))
- **npm** atau **yarn** (biasanya sudah included dengan Node.js)
- **MongoDB** (local atau cloud) ([Docs](https://docs.mongodb.com/manual/installation/))
- **Git** ([Download](https://git-scm.com))

Verifikasi instalasi:
```bash
node --version
npm --version
mongod --version
```

## Step 1: Clone Repository

```bash
git clone <URL_REPOSITORY_ANDA>
cd chatrealtime
```

## Step 2: Setup Backend

### 2.1 Navigasi ke folder backend
```bash
cd backend
```

### 2.2 Install dependencies
```bash
npm install
```

### 2.3 Setup environment variables (opsional)
Buat file `.env` di folder `backend/`:
```env
PORT=3001
MONGODB_URI=mongodb://127.0.0.1:27017/chat_db
NODE_ENV=development
```

### 2.4 Mulai MongoDB
Pastikan MongoDB berjalan di terminal terpisah:
```bash
# macOS dengan Homebrew
brew services start mongodb-community

# Linux
sudo systemctl start mongod

# Windows
mongod
```

### 2.5 Jalankan server
```bash
npm start
# atau dengan nodemon untuk development:
npx nodemon server.js
```

Server akan berjalan di: `http://localhost:3001`

## Step 3: Setup Frontend

### 3.1 Navigasi ke folder frontend (terminal baru)
```bash
cd frontendchat
```

### 3.2 Install dependencies
```bash
npm install
```

### 3.3 Jalankan development server
```bash
npm run dev
```

Frontend akan berjalan di: `http://localhost:5173` (atau port lain yang ditampilkan)

## Step 4: Test Aplikasi

1. Buka browser: `http://localhost:5173`
2. Aplikasi akan otomatis terhubung ke backend via Socket.io
3. Coba tulis pesan, tekan Enter atau klik tombol kirim
4. Buka tab browser lain dengan URL yang sama untuk test multiple users

## Troubleshooting

### ❌ Error: "Cannot GET /api/messages"
- Pastikan backend sudah running (`http://localhost:3001`)
- Check console backend untuk error MongoDB

### ❌ Error: "MongoDB connection failed"
- Pastikan `mongod` service running
- Check connection string di `server.js` atau `.env`

### ❌ "Cannot find module" errors
- Delete `node_modules` folder
- Jalankan `npm install` lagi

### ❌ Port sudah digunakan
```bash
# Cek port yang running
lsof -i :3001    # Backend
lsof -i :5173    # Frontend

# Terminate process
kill -9 <PID>
```

## Struktur Folder yang Benar

Setelah setup, folder Anda harus terlihat seperti:
```
chatrealtime/
├── backend/
│   ├── node_modules/     (auto dibikin oleh npm install)
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
├── frontendchat/
│   ├── node_modules/     (auto dibikin oleh npm install)
│   ├── src/
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── .gitignore
└── README.md
```

## Selanjutnya

- 📖 Baca [DOCS.md](DOCS.md) untuk dokumentasi lengkap
- 🏗️ Lihat [ARCHITECTURE.md](ARCHITECTURE.md) untuk struktur kode
- 🔌 Check [API.md](API.md) untuk endpoint API
