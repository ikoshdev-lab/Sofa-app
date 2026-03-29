const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
  sender: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  receiver: { type: String, required: true }, // Idsi yoki nomi (simulyatsiya uchun)
  text: { type: String, required: true },
  type: { type: String, default: 'text' },
  read: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Message', messageSchema);