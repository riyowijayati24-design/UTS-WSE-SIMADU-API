const pengaduanRepo = require('../repositories/pengaduanRepository.cjs');

const VALID_KATEGORI = ['Fasilitas', 'Akademik', 'TI'];
const VALID_STATUS = ['diajukan', 'diproses', 'selesai'];

function createError(statusCode, message) {
  const err = new Error(message);
  err.statusCode = statusCode;
  return err;
}

function parseId(rawId) {
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) {
    throw createError(400, 'ID pengaduan harus berupa bilangan bulat positif.');
  }
  return id;
}

function validatePengaduanPayload(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    throw createError(400, 'Request body harus berupa objek JSON.');
  }

  const allowedFields = ['judul', 'kategori', 'deskripsi'];
  const extraFields = Object.keys(body).filter((k) => !allowedFields.includes(k));
  if (extraFields.length > 0) {
    throw createError(400, `Field tidak diperbolehkan: ${extraFields.join(', ')}.`);
  }

  const { judul, kategori, deskripsi } = body;
  if (
    typeof judul !== 'string' || !judul.trim() ||
    typeof kategori !== 'string' || !kategori.trim() ||
    typeof deskripsi !== 'string' || !deskripsi.trim()
  ) {
    throw createError(400, 'Field judul, kategori, dan deskripsi wajib diisi.');
  }

  if (!VALID_KATEGORI.includes(kategori)) {
    throw createError(400, `Kategori tidak valid. Pilihan: ${VALID_KATEGORI.join(', ')}.`);
  }

  return {
    judul: judul.trim(),
    kategori,
    deskripsi: deskripsi.trim(),
  };
}

function getAllPengaduan(user) {
  if (user.role === 'admin') {
    return pengaduanRepo.findAll();
  }
  return pengaduanRepo.findByMahasiswaId(user.id);
}

function getPengaduanById(rawId, user) {
  const id = parseId(rawId);
  const item = pengaduanRepo.findById(id);
  if (!item) {
    throw createError(404, 'Pengaduan tidak ditemukan.');
  }
  if (user.role === 'mahasiswa' && item.mahasiswaId !== user.id) {
    throw createError(403, 'Akses ditolak. Anda hanya boleh melihat pengaduan milik sendiri.');
  }
  return item;
}

function createPengaduan(body, user) {
  const data = validatePengaduanPayload(body);
  return pengaduanRepo.create({
    mahasiswaId: user.id,
    ...data,
  });
}

function updatePengaduan(rawId, body, user) {
  const id = parseId(rawId);
  const item = pengaduanRepo.findById(id);
  if (!item) {
    throw createError(404, 'Pengaduan tidak ditemukan.');
  }
  if (item.mahasiswaId !== user.id) {
    throw createError(403, 'Akses ditolak. Anda hanya boleh mengubah pengaduan milik sendiri.');
  }
  if (item.status !== 'diajukan') {
    throw createError(403, 'Pengaduan hanya dapat diubah selama berstatus diajukan.');
  }

  const data = validatePengaduanPayload(body);
  return pengaduanRepo.update(id, data);
}

function updateStatusPengaduan(rawId, body) {
  const id = parseId(rawId);
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    throw createError(400, 'Request body harus berupa objek JSON.');
  }

  const allowedFields = ['status'];
  const extraFields = Object.keys(body).filter((k) => !allowedFields.includes(k));
  if (extraFields.length > 0) {
    throw createError(400, `Field tidak diperbolehkan: ${extraFields.join(', ')}.`);
  }

  const { status } = body;
  if (typeof status !== 'string' || !VALID_STATUS.includes(status)) {
    throw createError(400, `Status tidak valid. Pilihan: ${VALID_STATUS.join(', ')}.`);
  }

  const item = pengaduanRepo.findById(id);
  if (!item) {
    throw createError(404, 'Pengaduan tidak ditemukan.');
  }

  return pengaduanRepo.updateStatus(id, status);
}

function deletePengaduan(rawId, user) {
  const id = parseId(rawId);
  const item = pengaduanRepo.findById(id);
  if (!item) {
    throw createError(404, 'Pengaduan tidak ditemukan.');
  }
  if (item.mahasiswaId !== user.id) {
    throw createError(403, 'Akses ditolak. Anda hanya boleh menghapus pengaduan milik sendiri.');
  }
  if (item.status !== 'diajukan') {
    throw createError(403, 'Pengaduan hanya dapat dihapus selama berstatus diajukan.');
  }

  pengaduanRepo.remove(id);
  return item;
}

module.exports = {
  getAllPengaduan,
  getPengaduanById,
  createPengaduan,
  updatePengaduan,
  updateStatusPengaduan,
  deletePengaduan,
};