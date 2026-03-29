const express = require('express');
const router = express.Router();
const Post = require('./Post'); // Sizda Sofa modeli yo'q, Post ishlatishimiz mumkin yoki yangi model yarating
const auth = require('./middleware/auth'); // Middleware yo'li

// Barcha divanlarni olish
router.get('/', async (req, res) => {
  try {
    const sofas = await Post.find().sort({ createdAt: -1 });
    res.json(sofas);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Yangi divan qo'shish
router.post('/', auth, async (req, res) => {
  try {
    const newSofa = new Post({
      ...req.body,
      user: req.user.id // Token orqali aniqlangan foydalanuvchi ID-sini qo'shamiz
    });
    const sofa = await newSofa.save();
    res.status(201).json(sofa);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ID bo'yicha olish
router.get('/:id', async (req, res) => {
  try {
    const sofa = await Post.findById(req.params.id);
    if (!sofa) return res.status(404).json({ message: 'Divan topilmadi' });
    res.json(sofa);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Yangilash
router.put('/:id', auth, async (req, res) => {
  try {
    const sofa = await Post.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!sofa) return res.status(404).json({ message: 'Divan topilmadi' });
    res.json(sofa);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// O'chirish
router.delete('/:id', auth, async (req, res) => {
  try {
    const sofa = await Post.findByIdAndDelete(req.params.id);
    if (!sofa) return res.status(404).json({ message: 'Divan topilmadi' });
    res.json({ message: 'Muvaffaqiyatli o\'chirildi' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;