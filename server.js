const express = require('express');
const mongoose = require('mongoose');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

// Muhit o'zgaruvchilarini yuklash
dotenv.config();

const app = express();
const server = http.createServer(app);

// Socket.io sozlamalari
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname)); // index.html va boshqa fayllarni to'g'ridan-to'g'ri xizmat qilish

// Route-larni import qilish
const authRoutes = require('./auth');
const sofaRoutes = require('./Sofa');
const User = require('./User');
const Message = require('./Message');

// MongoDB ulanishi
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB-ga ulanish hosil qilindi'))
  .catch((err) => console.error('❌ MongoDB ulanishida xato:', err));

// Real-vaqt (Socket.io) funksiyalari
io.on('connection', (socket) => {
  console.log('Foydalanuvchi ulandi:', socket.id);

  socket.on('send_message', (data) => {
    // Xabarni barcha ulanganlarga yuborish (Frontendda filtrlanadi)
    // Amalda faqat qabul qiluvchiga yuboriladi
    socket.broadcast.emit('receive_message', data);
  });

  socket.on('disconnect', () => {
    console.log('Foydalanuvchi tarmoqdan uzildi');
  });
});

// API yo'nalishlarini ro'yxatdan o'tkazish
app.use('/api/auth', authRoutes);
app.use('/api/sofa', sofaRoutes);
app.use('/api/posts', sofaRoutes); // Frontend /api/posts deb so'rov yuborgani uchun

// Foydalanuvchilarni qidirish API
app.get('/api/users/search', async (req, res) => {
  const query = req.query.q;
  try {
    const users = await User.find({ 
      $or: [
        { name: new RegExp(query, 'i') },
        { headline: new RegExp(query, 'i') }
      ] 
    }).limit(10);
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Asosiy test yo'nalishi
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Xatoliklarni boshqarish
app.use((err, req, res, next) => {
  res.status(500).json({ error: err.message });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 Server ${PORT}-portda ishga tushdi: http://localhost:${PORT}`);
});