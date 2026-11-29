let nextId = 3;

const pengaduanList = [
  {
    id: 1,
    mahasiswaId: 'MHS001',
    judul: 'AC Ruang Kuliah 302 Tidak Dingin',
    kategori: 'Fasilitas',
    deskripsi: 'AC di ruang 302 mengeluarkan angin panas sejak pagi.',
    status: 'diajukan',
    createdAt: '2026-11-19T08:00:00.000Z',
  },
  {
    id: 2,
    mahasiswaId: 'MHS002',
    judul: 'Wi-Fi Perpustakaan Sering Terputus',
    kategori: 'TI',
    deskripsi: 'Koneksi Wi-Fi di lantai 2 perpustakaan putus setiap 10 menit.',
    status: 'diajukan',
    createdAt: '2026-11-19T09:30:00.000Z',
  },
];

function findAll() {
  return pengaduanList;
}

function findByMahasiswaId(mahasiswaId) {
  return pengaduanList.filter((item) => item.mahasiswaId === mahasiswaId);
}

function findById(id) {
  return pengaduanList.find((item) => item.id === id) || null;
}

function create({ mahasiswaId, judul, kategori, deskripsi }) {
  const newItem = {
    id: nextId++,
    mahasiswaId,
    judul,
    kategori,
    deskripsi,
    status: 'diajukan',
    createdAt: new Date().toISOString(),
  };
  pengaduanList.push(newItem);
  return newItem;
}

function update(id, { judul, kategori, deskripsi }) {
  const item = findById(id);
  if (!item) return null;
  item.judul = judul;
  item.kategori = kategori;
  item.deskripsi = deskripsi;
  return item;
}

function updateStatus(id, status) {
  const item = findById(id);
  if (!item) return null;
  item.status = status;
  return item;
}

function remove(id) {
  const index = pengaduanList.findIndex((item) => item.id === id);
  if (index === -1) return false;
  pengaduanList.splice(index, 1);
  return true;
}

module.exports = {
  findAll,
  findByMahasiswaId,
  findById,
  create,
  update,
  updateStatus,
  remove,
};