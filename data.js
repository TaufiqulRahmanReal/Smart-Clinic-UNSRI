const DB = {
  get(k, d) { try { const v = JSON.parse(localStorage.getItem('scc_' + k)); return v == null ? d : v } catch (e) { return d } },
  set(k, v) { localStorage.setItem('scc_' + k, JSON.stringify(v)) }
};

// Akun contoh untuk tes login. 
const AKUN_AWAL = [
  { id: '09031282530001', nama: 'Aulia Rahma',            sandi: 'Pasien@123',  peran: 'pasien',  fak: 'Fasilkom', wa: '081200000001' },
  { id: '198001012010012001', nama: 'Sari Wulandari, S.Tr.Kes', sandi: 'Petugas@123', peran: 'petugas' },
  { id: '197501012005011001', nama: 'dr. Andika Putra, Sp.PD',  sandi: 'Dokter@123',  peran: 'dokter' },
  { id: '198205052008012002', nama: 'drg. Sarah Melati',        sandi: 'Dokter@123',  peran: 'dokter' }
];

// ===== FOTO: letakkan gambar di folder foto/ lalu samakan nama file di sini =====
// Cara paling mudah: timpa file di folder foto/ dengan gambar Anda, nama file SAMA persis.
// Kalau gambar Anda .jpg, ganti ekstensinya di bawah ini (misal 'foto/dokter-andika.jpg').
const FOTO = {
  dokter: {                                   // kunci = nama dokter di JADWAL
    'dr. Andika Putra, Sp.PD': 'foto/dokter-andika.jpeg',
    'drg. Sarah Melati':       'foto/dokter-sarah.jpg'
  },
  petugas: 'foto/petugas.png',                // foto semua petugas loket
  pasien:  'foto/pasien.png'                  // foto bawaan semua pasien
};

// ===== JADWAL DOKTER =====
// kuota = jumlah maksimal pasien per sesi 
// base  = pendaftar dari luar aplikasi yang sudah mengisi kuota (isi 0 kalau tidak ada)
// Sisa kuota = kuota - base - pasien yang daftar lewat aplikasi
const JADWAL = [
  { id: 1, dr: 'dr. Andika Putra, Sp.PD', poli: 'Umum', kode: 'A', ruang: 'Ruang 01 Gedung PKM', sesi: 'Sesi 1 (Pagi)',  jam: '08:30 - 11:30', kuota: 25, base: 3 },
  { id: 2, dr: 'dr. Andika Putra, Sp.PD', poli: 'Umum', kode: 'A', ruang: 'Ruang 01 Gedung PKM', sesi: 'Sesi 2 (Siang)', jam: '13:00 - 15:30', kuota: 25, base: 5 },
  { id: 3, dr: 'drg. Sarah Melati',       poli: 'Gigi', kode: 'G', ruang: 'Ruang Gigi Lt. 1',    sesi: 'Sesi 1 (Pagi)',  jam: '09:00 - 12:00', kuota: 15, base: 0 },
  { id: 4, dr: 'drg. Sarah Melati',       poli: 'Gigi', kode: 'G', ruang: 'Ruang Gigi Lt. 1',    sesi: 'Sesi 2 (Siang)', jam: '13:00 - 15:00', kuota: 15, base: 6 }
];

// Antrean awal (contoh). Status: Belum Check-in -> Menunggu -> Dipanggil -> Diperiksa -> Selesai
const SEED = [
  { n: 'A-001', nama: 'Budi Santoso', nim: '09011382025001', fak: 'FKIP', kel: 'Batuk pilek dan radang', jid: 1, st: 'Diperiksa' },
  { n: 'A-002', nama: 'Nadia Putri',  nim: '09021282227002', fak: 'FEB',  kel: 'Migrain berdenyut',      jid: 1, st: 'Menunggu' },
  { n: 'A-003', nama: 'Rizky Pratama', nim: '09011382025003', fak: 'FKIP', kel: 'Maag kambuh',           jid: 1, st: 'Belum Check-in' }
];
