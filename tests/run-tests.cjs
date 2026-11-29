const BASE_URL = 'http://localhost:3000';

let passed = 0;
let failed = 0;

async function request(method, path, { token, body } = {}) {
  const headers = {};
  if (token) headers['Authorization'] = `Bearer ${token}`;
  if (body !== undefined) headers['Content-Type'] = 'application/json';

  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  const data = await res.json().catch(() => null);
  return { status: res.status, data };
}

function assertScenario(no, name, expectedStatus, actual) {
  const ok = actual.status === expectedStatus;
  if (ok) passed++;
  else failed++;

  const icon = ok ? 'PASS' : 'FAIL';
  console.log(`[${icon}] Skenario ${no}: ${name}`);
  console.log(`       Expected: ${expectedStatus} | Actual: ${actual.status}`);
  console.log(`       Response: ${JSON.stringify(actual.data)}\n`);
}

async function run() {
  console.log('=== PENGUJIAN OTOMATIS 12 SKENARIO SIMADU API ===\n');

  // 1. Login dengan kredensial benar (mhs1)
  const s1 = await request('POST', '/api/auth/login', {
    body: { username: 'mhs1', password: 'mhs123' },
  });
  assertScenario(1, 'Login dengan kredensial benar (mhs1)', 200, s1);
  const mhsToken = s1.data?.data?.token;

  // Login admin untuk skenario 9 & 10
  const adminLogin = await request('POST', '/api/auth/login', {
    body: { username: 'admin', password: 'admin123' },
  });
  const adminToken = adminLogin.data?.data?.token;

  // 2. Login dengan password salah
  const s2 = await request('POST', '/api/auth/login', {
    body: { username: 'mhs1', password: 'password_salah' },
  });
  assertScenario(2, 'Login dengan password salah', 401, s2);

  // 3. Akses endpoint terlindungi tanpa token
  const s3 = await request('GET', '/api/pengaduan');
  assertScenario(3, 'Akses endpoint terlindungi tanpa token', 401, s3);

  // 4. Akses menggunakan token tidak valid
  const s4 = await request('GET', '/api/pengaduan', {
    token: 'token.palsu.tidakvalid',
  });
  assertScenario(4, 'Akses menggunakan token tidak valid', 401, s4);

  // 5. Mahasiswa membuat pengaduan valid
  const s5 = await request('POST', '/api/pengaduan', {
    token: mhsToken,
    body: {
      judul: 'Proyektor Ruang 201 Buram',
      kategori: 'Fasilitas',
      deskripsi: 'Layar proyektor redup saat digunakan kuliah.',
    },
  });
  assertScenario(5, 'Mahasiswa membuat pengaduan valid', 201, s5);
  const createdId = s5.data?.data?.id || 1;

  // 6. Mahasiswa membaca pengaduan sendiri
  const s6 = await request('GET', `/api/pengaduan/${createdId}`, {
    token: mhsToken,
  });
  assertScenario(6, 'Mahasiswa membaca pengaduan sendiri', 200, s6);

  // 7. Mahasiswa mencoba membaca pengaduan orang lain (id 2 milik MHS002)
  const s7 = await request('GET', '/api/pengaduan/2', {
    token: mhsToken,
  });
  assertScenario(7, 'Mahasiswa mencoba membaca pengaduan orang lain', 403, s7);

  // 8. Mahasiswa mengubah status pengaduan
  const s8 = await request('PATCH', `/api/pengaduan/${createdId}/status`, {
    token: mhsToken,
    body: { status: 'diproses' },
  });
  assertScenario(8, 'Mahasiswa mengubah status pengaduan', 403, s8);

  // 9. Admin melihat seluruh pengaduan
  const s9 = await request('GET', '/api/pengaduan', {
    token: adminToken,
  });
  assertScenario(9, 'Admin melihat seluruh pengaduan', 200, s9);

  // 10. Admin memperbarui status pengaduan
  const s10 = await request('PATCH', `/api/pengaduan/${createdId}/status`, {
    token: adminToken,
    body: { status: 'diproses' },
  });
  assertScenario(10, 'Admin memperbarui status pengaduan', 200, s10);

  // 11. Membuat pengaduan dengan field wajib kosong
  const s11 = await request('POST', '/api/pengaduan', {
    token: mhsToken,
    body: { judul: '', kategori: 'Fasilitas', deskripsi: '' },
  });
  assertScenario(11, 'Membuat pengaduan dengan field wajib kosong', 400, s11);

  // 12. Mengakses ID pengaduan yang tidak ditemukan
  const s12 = await request('GET', '/api/pengaduan/9999', {
    token: adminToken,
  });
  assertScenario(12, 'Mengakses ID pengaduan yang tidak ditemukan', 404, s12);

  console.log('=================================================');
  console.log(`HASIL AKHIR: ${passed}/12 PASS, ${failed} FAIL`);
  console.log('=================================================');
}

run().catch((err) => {
  console.error('Gagal menjalankan pengujian:', err.message);
  process.exit(1);
});