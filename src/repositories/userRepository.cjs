const bcrypt = require('bcryptjs');

const users = [
  {
    id: 'MHS001',
    username: 'mhs1',
    nama: 'Riyo Wijaya',
    role: 'mahasiswa',
    passwordHash: bcrypt.hashSync('mhs123', 10),
  },
  {
    id: 'MHS002',
    username: 'mhs2',
    nama: 'Budi Santoso',
    role: 'mahasiswa',
    passwordHash: bcrypt.hashSync('mhs123', 10),
  },
  {
    id: 'ADM001',
    username: 'admin',
    nama: 'Administrator SIMADU',
    role: 'admin',
    passwordHash: bcrypt.hashSync('admin123', 10),
  },
];

function findByUsername(username) {
  return users.find((u) => u.username === username) || null;
}

function findById(id) {
  return users.find((u) => u.id === id) || null;
}

module.exports = { findByUsername, findById };