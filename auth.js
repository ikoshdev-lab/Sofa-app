const jwt = require('jsonwebtoken');

module.exports = function (req, res, next) {
  const token = req.header('x-auth-token');

  if (!token) {
    return res.status(401).json({ message: 'Avtorizatsiya rad etildi, token yo\'q' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded.user; // Decoded obyekt ichidan user-ni olamiz
    req.user = decoded.user; // User ma'lumotlarini payload ichidan olamiz
    next();
  } catch (err) {
    res.status(401).json({ message: 'Token yaroqsiz' });
  }
};