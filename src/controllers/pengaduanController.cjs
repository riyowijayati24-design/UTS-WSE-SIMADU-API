const pengaduanService = require('../services/pengaduanService.cjs');

function getAll(req, res, next) {
  try {
    const data = pengaduanService.getAllPengaduan(req.user);
    return res.status(200).json({
      success: true,
      message: 'Daftar pengaduan berhasil diambil.',
      data,
    });
  } catch (err) {
    return next(err);
  }
}

function getById(req, res, next) {
  try {
    const data = pengaduanService.getPengaduanById(req.params.id, req.user);
    return res.status(200).json({
      success: true,
      message: 'Detail pengaduan berhasil diambil.',
      data,
    });
  } catch (err) {
    return next(err);
  }
}

function create(req, res, next) {
  try {
    const data = pengaduanService.createPengaduan(req.body, req.user);
    return res.status(201).json({
      success: true,
      message: 'Pengaduan berhasil dibuat.',
      data,
    });
  } catch (err) {
    return next(err);
  }
}

function update(req, res, next) {
  try {
    const data = pengaduanService.updatePengaduan(req.params.id, req.body, req.user);
    return res.status(200).json({
      success: true,
      message: 'Pengaduan berhasil diperbarui.',
      data,
    });
  } catch (err) {
    return next(err);
  }
}

function updateStatus(req, res, next) {
  try {
    const data = pengaduanService.updateStatusPengaduan(req.params.id, req.body);
    return res.status(200).json({
      success: true,
      message: 'Status pengaduan berhasil diperbarui.',
      data,
    });
  } catch (err) {
    return next(err);
  }
}

function remove(req, res, next) {
  try {
    const data = pengaduanService.deletePengaduan(req.params.id, req.user);
    return res.status(200).json({
      success: true,
      message: 'Pengaduan berhasil dihapus.',
      data,
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = { getAll, getById, create, update, updateStatus, remove };