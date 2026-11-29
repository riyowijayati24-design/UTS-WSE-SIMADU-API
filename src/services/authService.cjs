const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const userRepo = require('../repositories/userRepository.cjs');

function createError(statusCode, message) {
  const err = new Error(message);
  err.statusCode = statusCode;
  return err;
}

function login(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    throw createError(400, 'Request body harus berupa objek JSON.');
  }

  const allowedFields = ['username', 'password'];
  const extraFields = Object.keys(body).filter((k) => !allowedFields.includes(k));
  if (extraFields.length > 0) {
    throw createError(400, `Field tidak diperbolehkan: ${extraFields.join(', ')}.`);
  }

  const { username, password } = body;
  if (!username || !password || typeof username !== 'string' || typeof password !== 'string') {
    throw createError(400, 'Username dan password wajib diisi.');
  }

  const user = userRepo.findByUsername(username.trim());
  if (!user || !bcrypt.compareSync(password, user.passwordHash)) {
    throw createError(401, 'Username atau password salah.');
  }

  const token = jwt.sign(
    { id: user.id, username: user.username, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '1h' }
  );

  return {
    token,
    user: {
      id: user.id,
      username: user.username,
      nama: user.nama,
      role: user.role,
    },
  };
}

module.exports = { login };