# Contributing Guide - Chat Real-time

Panduan bagi developer yang ingin berkontribusi ke proyek Chat Real-time.

## Sebelum Memulai

- Baca [README.md](README.md) untuk overview
- Baca [ARCHITECTURE.md](ARCHITECTURE.md) untuk memahami struktur
- Baca [API.md](API.md) untuk API documentation

## Development Setup

### 1. Clone Repository
```bash
git clone https://github.com/yourusername/chatrealtime.git
cd chatrealtime
```

### 2. Create Feature Branch
```bash
git checkout -b feature/nama-fitur
# atau bug fix:
git checkout -b bugfix/nama-bug
```

### 3. Setup Backend & Frontend
Ikuti [INSTALL.md](INSTALL.md) untuk setup lokal.

---

## Workflow Kontribusi

### Step 1: Identify Issue / Feature
- Periksa [Issues](https://github.com/yourrepo/issues) di GitHub
- Atau buat issue baru dengan deskripsi jelas

### Step 2: Create Branch
```bash
# Branch naming convention
git checkout -b feature/feature-name
git checkout -b bugfix/bug-name
git checkout -b docs/documentation-update
```

### Step 3: Make Changes
```bash
# Edit kode di editor VS Code
# Test changes di development

# Check status
git status

# Stage changes
git add .

# Commit dengan pesan yang jelas
git commit -m "feat: Add typing indicator feature"
```

### Step 4: Push & Create Pull Request
```bash
git push origin feature/feature-name
# Buka GitHub, create Pull Request
```

### Step 5: Code Review
- Wait untuk review dari maintainer
- Respond to comments & make changes jika diperlukan
- Merge ke main branch setelah approval

---

## Git Commit Message Conventions

Gunakan format Conventional Commits:

```
<type>[optional scope]: <description>

[optional body]

[optional footer]
```

### Types
- **feat**: Feature baru
- **fix**: Bug fix
- **docs**: Documentation changes
- **style**: Formatting, missing semicolons, etc
- **refactor**: Code refactoring (tanpa feature/fix baru)
- **perf**: Performance improvements
- **test**: Adding tests
- **chore**: Build, dependencies, etc

### Examples
```bash
git commit -m "feat: Add typing indicator for active users"
git commit -m "fix: Fix message not displaying properly on mobile"
git commit -m "docs: Update API documentation for WebSocket events"
git commit -m "refactor: Extract message validation to utility function"
```

---

## Code Style Guidelines

### Frontend (Vue 3 / JavaScript)

**File naming:**
```javascript
// Components
App.vue              // Main component (PascalCase)
ChatMessage.vue      // Sub components (PascalCase)

// Scripts
main.js              // Entry point
utils.js             // Utility functions (camelCase)
```

**Code formatting:**
```javascript
// ✅ Good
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

// ❌ Bad
const kirimPesan=()=>{if(pesanBaru.value.trim()!=''){...}}
```

**Vue 3 Best Practices:**
```vue
<script setup>
// Use script setup syntax
import { ref, onMounted } from "vue";

const message = ref("");

// Functions
const handleSend = () => {
  // Logic here
};
</script>

<template>
  <div class="container">
    <!-- Template markup -->
  </div>
</template>

<style scoped>
/* Scoped styles only */
.container {
  /* styles */
}
</style>
```

### Backend (Node.js / Express)

**File naming:**
```javascript
server.js            // Main server file
routes/              // API routes
models/              // Database models
controllers/         // Request handlers
middleware/          // Custom middleware
utils/               // Helper functions
```

**Code formatting:**
```javascript
// ✅ Good
io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("kirim-pesan", async (data) => {
    // Validate data
    if (!data.teks || data.teks.trim() === "") {
      return;
    }

    // Save to database
    const newMessage = new Message(data);
    await newMessage.save();

    // Broadcast to clients
    io.emit("terima-pesan", data);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected");
  });
});
```

---

## Testing

### Manual Testing Checklist

**Frontend:**
- [ ] Can load chat history on page load
- [ ] Can send message (Enter key)
- [ ] Can send message (Click button)
- [ ] Message appears in chat immediately
- [ ] Multiple tabs show same messages
- [ ] Works on mobile/responsive

**Backend:**
- [ ] GET /api/messages returns 200 & valid data
- [ ] Pesan tersimpan di MongoDB setelah dikirim
- [ ] All connected clients receive message
- [ ] Disconnection handled gracefully

### Automated Testing (Future)
```bash
# Backend tests
npm test

# Frontend tests
npm run test

# Component tests  
npm run test:unit

# E2E tests
npm run test:e2e
```

---

## Common Development Tasks

### Add New Message Property
1. Update MongoDB schema di backend
2. Update frontend state
3. Update API response
4. Test dari end-to-end

### Add New Socket Event
1. Add `socket.on()` handler di backend
2. Add `socket.emit()` di frontend
3. Document di [API.md](API.md)
4. Test dengan multiple clients

### Fix Bug
1. Create branch: `git checkout -b bugfix/description`
2. Reproduce bug dengan test
3. Fix kode
4. Test lagi
5. Commit & push

### Update Documentation
1. Edit `.md` files
2. Keep format consistent
3. Commit: `git commit -m "docs: Update section"`

---

## Reporting Issues

### Issue Template

```markdown
## Description
Brief description of the issue

## Steps to Reproduce
1. Open application at localhost:5173
2. Send a message
3. ...

## Expected Behavior
Apa yang seharusnya terjadi

## Actual Behavior
Apa yang actually terjadi

## Screenshots
(if applicable)

## Environment
- OS: macOS / Windows / Linux
- Node version: v16.x
- Browser: Chrome / Firefox / Safari
```

---

## Pull Request Template

```markdown
## Description
Explain the changes made

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Documentation
- [ ] Performance improvement

## Related Issue(s)
Closes #issue-number

## Testing
- [ ] Manual tested on frontend
- [ ] Manual tested on backend
- [ ] No breaking changes
- [ ] Documentation updated

## Checklist
- [ ] Code follows style guidelines
- [ ] Comments added for complex logic
- [ ] Commit messages are clear
```

---

## Helpful Resources

- [Vue 3 Documentation](https://vuejs.org/)
- [Express.js Guide](https://expressjs.com/)
- [Socket.io Docs](https://socket.io/docs/)
- [MongoDB Manual](https://docs.mongodb.com/)
- [Mongoose Docs](https://mongoosejs.com/)

---

## Questions?

- Check existing [Issues](https://github.com/yourrepo/issues)
- Start a [Discussion](https://github.com/yourrepo/discussions)
- Contact maintainer

---

## Code of Conduct

- Be respectful to all contributors
- No harassment atau discrimination
- Report issues ke maintainer
- Constructive feedback only

---

Thank you for contributing! 🙏
