const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  headline: { type: String, default: "SOFA User" },
  bio: { type: String, default: "" },
  avatar: { type: String, default: "" },
  skills: [String],
  experience: [{ title: String, company: String, duration: String }]
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);