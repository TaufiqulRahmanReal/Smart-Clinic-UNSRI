//* Halaman publik: login, daftar akun, lupa sandi */
function vLogin() {
  const m = DB.get('tab', 'civ') == 'med';
  return `<div class="login"><div class="logo">${ikon('medkit')}<b>✓</b></div><h1>Masuk ke Smart Clinic</h1>
  <p class="mut">Akses layanan registrasi antrean, riwayat rekam medis, dan konsultasi kesehatan civitas akademika UNSRI.</p>
  <div class="seg"><button class="${m ? '' : 'on'}" data-a="tab" data-v="civ">${ikon('topi','k')}Civitas Kampus</button><button class="${m ? 'on' : ''}" data-a="tab" data-v="med">${ikon('dokter','k')}Tenaga Medis</button></div>
  <button class="sso" data-a="sso"><span class="bd">${ikon('petir','k')}REKOMENDASI CEPAT</span><b style="font-size:17px">${ikon('kunci','k')}Masuk dengan SSO UNSRI</b><small>Akun resmi @unsri.ac.id / @student.unsri.ac.id</small></button>
  <p class="or">atau masuk dengan identitas klinik</p>
  <div><div class="lb"><label for="id" style="margin:0">${m ? 'NIP' : 'Nomor Induk Mahasiswa (NIM) / NIP'}</label><span>${m ? 'Tenaga Medis' : 'Civitas UNSRI'}</span></div>
  <div class="iw" style="margin-top:6px"><span>${ikon('loket')}</span><input id="id" placeholder="${m ? 'Masukkan NIP' : 'Masukkan NIM / NIP'}" inputmode="numeric" autocomplete="username"></div></div>
  <div><label for="pw" style="margin:0 0 6px">Kata Sandi</label><div class="iw"><span>${ikon('gembok')}</span><input id="pw" type="password" placeholder="Minimal 8 karakter" autocomplete="current-password"><button type="button" data-a="lihat" aria-label="Lihat sandi">${ikon('mata')}</button></div></div>
  <div class="rem"><label><input type="checkbox" id="ingat"> Ingat Saya di Perangkat Ini</label><a href="#lupa">Lupa Kata Sandi?</a></div>
  <p class="err" id="err"></p><button class="btn" data-a="login">Masuk ke Portal Klinik →</button>
  <div class="info"><b>${ikon('tameng','k')}Keamanan & Privasi Medis</b>Data rekam medis terlindungi enkripsi dan tersinkronisasi resmi dengan PDDikti Kemdikbud.</div>
  <div class="two"><div class="mini">${ikon('jam')}<span>Buka Setiap Hari<b class="mono">08:00 - 16:30 WIB</b></span></div><div class="mini">${ikon('lokasi')}<span>Lokasi Faskes<b>Kampus Indralaya</b></span></div></div>
  <p class="mut" style="text-align:center">Belum punya akun Smart Clinic? <a href="#daftar_akun">Daftar Akun Baru</a></p>
  <div class="sos">${ikon('darurat','k')}Butuh bantuan login atau darurat ambulans? (0711) 580000</div>
  <p class="foot"><b>${ikon('tameng','k')}Sistem Terenkripsi & Terintegrasi</b>Pusat Data & TIK Universitas Sriwijaya (UNSRI)</p></div>`;
}
function vDaftarAkun() {
  return `<section class="card"><a href="#login">← Kembali</a><h2 style="margin-top:6px">Daftar Akun Smart Clinic</h2>
  <p class="mut">Pendaftaran akun pasien baru untuk mahasiswa, dosen, tendik, dan keluarga pegawai UNSRI.</p>
  ${opsi('kat', 'Kategori civitas', ['Mahasiswa', 'Dosen', 'Tendik', 'Keluarga Pegawai'])}
  ${field('nim', 'NIM / NIP', 'Hanya angka', 'text')}${field('nama', 'Nama lengkap', 'Sesuai KTP / SIMAK')}
  ${field('email', 'Email', 'nama@student.unsri.ac.id', 'email')}${field('wa', 'Nomor WhatsApp aktif', '08xxxxxxxxxx', 'tel')}
  <div class="two"><div>${opsi('jk', 'Jenis kelamin', ['Laki-laki', 'Perempuan'])}</div><div>${field('lahir', 'Tanggal lahir', '', 'date')}</div></div>
  <div class="two"><div>${opsi('darah', 'Golongan darah', ['Tidak tahu', 'A', 'B', 'AB', 'O'])}</div><div>${field('alergi', 'Alergi (opsional)', 'Contoh: penisilin')}</div></div>
  ${field('pw', 'Kata sandi baru', 'Min. 8 karakter, huruf besar, kecil, angka', 'password')}${field('pw2', 'Ulangi kata sandi', 'Ketik ulang', 'password')}
  <label class="check"><input type="checkbox" id="setuju"> Saya menyetujui ketentuan layanan dan kerahasiaan data medis pasien.</label>
  <p class="err" id="err"></p><button class="btn" data-a="daftarAkun">Daftar & Verifikasi Akun</button>
  <p class="mut" style="text-align:center;margin-top:8px">Sudah punya akun? <a href="#login">Masuk sekarang</a></p></section>`;
}
function vLupa() {
  const langkah1 = `${field('id', 'NIM / NIP terdaftar', 'Masukkan NIM / NIP')}<p class="err" id="err"></p><button class="btn" data-a="kirimOtp">Kirim kode OTP</button>`;
  const langkah2 = `<div class="info">Simulasi: kode OTP Anda adalah <b class="mono">${otp}</b> (di sistem asli dikirim lewat email/WhatsApp).</div>
  ${field('kode', 'Kode OTP 6 digit', '______')}${field('pw', 'Kata sandi baru', 'Min. 8 karakter, huruf besar, kecil, angka', 'password')}${field('pw2', 'Ulangi kata sandi baru', 'Ketik ulang', 'password')}
  <p class="err" id="err"></p><button class="btn" data-a="resetSandi">Simpan kata sandi</button>`;
  return `<section class="card"><a href="#login" data-a="batalLupa">← Kembali ke halaman masuk</a><h2 style="margin-top:6px">Atur Ulang Kata Sandi</h2>${otpId ? langkah2 : langkah1}</section>`;
}

/* Halaman pasien*/
function kartuJadwal(j, tombol) {
  const s = sisa(j), pct = Math.round(terisi(j) / kuota(j) * 100);
  return `<div class="card sc"><div class="dr"><div class="p">${foto(FOTO.dokter[j.dr], j.dr)}</div><div style="flex:1"><b>${esc(j.dr)}</b><br><small>Poli ${j.poli} • ${esc(j.ruang)}</small></div><span class="pill ${s ? 'Selesai' : 'Batal'}">${s ? 'Tersedia' : 'Penuh'}</span></div>
  <div class="r"><span>${j.sesi}<br><b class="mono">${j.jam} WIB</b></span><b class="mono ${s > 5 ? 'ok' : 'warn'}">Sisa ${s}/${kuota(j)}</b></div>
  <div class="bar"><i class="${pct > 90 ? 'r' : pct > 70 ? 'a' : ''}" style="width:${Math.min(100, pct)}%"></i></div>${tombol ? (s ? `<button class="btn" data-a="pilih" data-v="${j.id}">Pilih sesi ini →</button>` : `<button class="btn" disabled>Kuota telah penuh</button>`) : ''}</div>`;
}
function vBeranda() {
  const u = user(), jalan = Q().filter(x => x.n[0] == 'A' && ['Dipanggil', 'Diperiksa'].includes(x.st)).sort((a, b) => urut(b.n) - urut(a.n))[0];
  return `<section class="card"><span class="chip">${esc(u.fak || 'Civitas')} Aktif</span> <small class="ok">✓ Terverifikasi</small><h2 style="margin-top:6px">Halo, ${esc(u.nama.split(' ')[0])}! 👋</h2><p class="mono mut" style="font-size:12px;margin:2px 0 10px">ID: ${esc(u.id)}</p><div class="open">Klinik buka Senin–Jumat • 08:00 - 16:30 WIB<br><small>Gedung PKM Lt. 1, Kampus UNSRI Indralaya</small></div></section>
  <section class="now"><div class="rowt"><small>${ikon('radio','k')}ANTREAN SEDANG BERJALAN</small><span class="tag">Poli Umum</span></div><div class="big mono">${jalan ? jalan.n : '—'}</div>${jalan ? `<span class="tag">${jalan.st.toUpperCase()}</span>` : '<small>Belum ada pasien dipanggil</small>'}</section>
  <div class="acts"><a class="act pri" href="#daftar"><span class="ico">${ikon('medkit')}</span><b>Ambil Antrean</b><small>Daftar mandiri online</small></a><a class="act" href="#tiket"><span class="ico">${ikon('tiket')}</span><b>Tiket Saya</b><small>Lihat status & estimasi</small></a></div>
  <div class="sec-h"><div><h3>Jadwal praktik dokter</h3><small>Hari ini • Sesi pagi dan siang</small></div>${ikon('kalender')}</div>${JADWAL.map(j => kartuJadwal(j, false)).join('')}
  <div class="card info">${ikon('darurat','k')}Unit Gawat Darurat Kampus: <b class="mono">(0711) 580000</b></div>`;
}
function vJadwal() {
  const f = DB.get('fp', 'Semua');
  return `<h2>Jadwal & Profil Dokter</h2><div class="chips">${['Semua', 'Umum', 'Gigi'].map(p => `<button class="${f == p ? 'on' : ''}" data-a="fp" data-v="${p}">${p == 'Semua' ? 'Semua Poli' : 'Poli ' + p}</button>`).join('')}</div>
  ${JADWAL.filter(j => f == 'Semua' || j.poli == f).map(j => kartuJadwal(j, true)).join('')}
  <div class="card info"><b>Ketentuan:</b> pergantian shift dokter 12:00–13:00 WIB. Reservasi online ditutup 30 menit sebelum sesi berakhir.</div>`;
}
function vDaftar() {
  const u = user(), pid = DB.get('pilih', 1), pj = J(pid), draf = DB.get('draf', {});
  const daftarSesi = JADWAL.filter(j => j.poli == pj.poli);
  return `<h2>Pendaftaran Pasien Mandiri</h2><div class="info">Biaya konsultasi dan resep obat generik ditanggung untuk civitas akademika aktif.</div>
  <section class="card"><h3>Data identitas</h3><div class="two"><div><label>Nama</label><input value="${esc(u.nama)}" readonly></div><div><label>ID (NIM/NIP)</label><input value="${esc(u.id)}" readonly></div></div>
  <label for="wa">Nomor WhatsApp aktif *</label><input id="wa" inputmode="tel" placeholder="08xxxxxxxxxx" value="${esc(draf.wa ?? u.wa ?? '')}"></section>
  <section class="card"><h3>Pilih layanan</h3><div class="chips">${['Umum', 'Gigi'].map(p => `<button class="${pj.poli == p ? 'on' : ''}" data-a="poli" data-v="${p}">Poli ${p}</button>`).join('')}</div>
  ${daftarSesi.map(j => `<label class="opt ${sisa(j) ? '' : 'dis'}"><input type="radio" name="sesi" value="${j.id}" ${j.id == pid ? 'checked' : ''} ${sisa(j) ? '' : 'disabled'} data-a="pilih2" data-v="${j.id}"><span><b>${j.sesi} • ${j.jam}</b><br><small>${esc(j.dr)} • ${sisa(j) ? 'Sisa ' + sisa(j) + ' dari ' + kuota(j) : 'Kuota penuh'}</small></span></label>`).join('')}</section>
  <section class="card"><h3>Keluhan singkat</h3><textarea id="kel" rows="3" maxlength="250" placeholder="Contoh: demam sejak 2 hari, sakit kepala...">${esc(draf.kel || '')}</textarea></section>
  <p class="err" id="err"></p><button class="btn" data-a="kirim">Kirim pendaftaran & ambil antrean</button>`;
}
const TAHAP = ['Menunggu', 'Dipanggil', 'Diperiksa', 'Selesai'];
function vTiket() {
  const u = user(), semua = Q().filter(x => x.u == u.id), t = semua.filter(x => !['Selesai', 'Batal'].includes(x.st)).pop() || semua.pop();
  if (!t) return `<div class="card"><h3>Belum ada tiket</h3><p class="mut">Ambil antrean lebih dulu.</p><a class="btn" style="display:block;text-align:center;margin-top:10px" href="#daftar">Daftar sekarang</a></div>`;
  const j = J(t.jid), e = estimasi(t), idx = Math.max(0, TAHAP.indexOf(t.st));
  const dipanggil = Q().filter(x => x.jid == t.jid && ['Dipanggil', 'Diperiksa'].includes(x.st)).map(x => x.n)[0] || '—';
  return `<section class="card tk"><div class="r" style="display:flex;justify-content:space-between"><span class="pill ${t.st.split(' ')[0]}">${t.st}</span><small class="mono">Klinik Utama UNSRI</small></div>
  <div><small>NOMOR ANTREAN</small><div class="big mono" style="color:var(--g)">${t.n}</div><small>Poli ${j.poli} • ${esc(j.dr)} • ${j.sesi}</small></div>
  <div class="two"><div class="info"><small>Sedang dipanggil</small><br><b class="mono">${dipanggil}</b><br><small>${e.depan} pasien di depan Anda</small></div><div class="info"><small>Estimasi tunggu</small><br><b class="mono">~${e.menit} mnt</b></div></div>
  <div class="st">${TAHAP.map((s, i) => `<span class="${i <= idx && t.st != 'Batal' ? 'on' : ''}"><i>${i + 1}</i>${s}</span>`).join('')}</div>
  ${t.st == 'Belum Check-in' ? '<div class="info">Datang ke klinik dan tunjukkan KTM/KTP ke petugas untuk check-in.</div>' : ''}
  <button class="btn" data-a="refresh">${ikon('segarkan','k')}Refresh status antrean</button></section>`;
}

/* Halaman petugas*/
const AKSI = { 'Belum Check-in': ['checkin', 'Check-in hadir'], 'Menunggu': ['panggil', 'Panggil'], 'Dipanggil': ['periksa', 'Mulai periksa'], 'Diperiksa': ['selesai', 'Tandai selesai'] };
function vLoket() {
  const q = Q().sort((a, b) => a.n.localeCompare(b.n)), n = s => q.filter(x => x.st == s).length;
  return `<section class="card dr"><div class="p">${foto(FOTO.petugas, "Petugas")}</div><div><b>${esc(user().nama)}</b><br><small>Loket Registrasi 1 • Online</small></div></section>
  <div class="stats"><div><small>Total daftar</small><b>${q.length}</b></div><div><small>Belum check-in</small><b>${n('Belum Check-in')}</b></div><div><small>Menunggu</small><b>${n('Menunggu')}</b></div><div><small>Selesai</small><b>${n('Selesai')}</b></div></div>
  <h3>Antrean sesi berjalan</h3>
  ${q.map(x => `<div class="card q"><div class="r"><b class="mono">${x.n}</b><span class="pill ${x.st.split(' ')[0]}">${x.st}</span></div><div><b>${esc(x.nama)}</b><br><small class="mono">${esc(x.nim)} • ${esc(x.fak)}</small><br><small>Keluhan: ${esc(x.kel)}</small></div>${AKSI[x.st] ? `<button class="btn sm" data-a="${AKSI[x.st][0]}" data-v="${x.n}">${AKSI[x.st][1]}</button>` : ''}</div>`).join('') || '<div class="card mut">Belum ada pendaftaran.</div>'}`;
}
function vKuota() {
  return `<h2>Kelola Jadwal & Kuota</h2><p class="mut">Perubahan kuota langsung memengaruhi pilihan sesi pasien.</p>
  ${JADWAL.map(j => `<div class="card sc"><b>${esc(j.dr)}</b><small>Poli ${j.poli} • ${j.sesi} • ${j.jam}</small><div class="r"><span>Terisi <b>${terisi(j)}</b> / ${kuota(j)}</span><div class="stepper"><button data-a="kuota" data-v="${j.id},-1" aria-label="Kurangi">−</button><b class="mono">${kuota(j)}</b><button data-a="kuota" data-v="${j.id},1" aria-label="Tambah">+</button></div></div></div>`).join('')}`;
}

/* Halaman dokter */
// Dokter boleh memanggil, memulai, dan menyelesaikan pemeriksaan (check-in tetap tugas petugas)
const tombolDokter = x => ['Menunggu', 'Dipanggil', 'Diperiksa'].includes(x.st) ? `<button class="btn sm" data-a="${AKSI[x.st][0]}" data-v="${x.n}">${AKSI[x.st][1]}</button>` : '';
function vDokter() {
  const u = user(), ids = JADWAL.filter(j => j.dr == u.nama).map(j => j.id), q = Q().filter(x => ids.includes(x.jid)).sort((a, b) => a.n.localeCompare(b.n));
  const sedang = q.filter(x => ['Dipanggil', 'Diperiksa'].includes(x.st)), antri = q.filter(x => ['Menunggu', 'Belum Check-in'].includes(x.st)), selesai = q.filter(x => x.st == 'Selesai');
  const baris = x => `<div class="card q"><div class="r"><b class="mono">${x.n}</b><span class="pill ${x.st.split(' ')[0]}">${x.st}</span></div><b>${esc(x.nama)}</b><small>${esc(x.fak)} • Keluhan: ${esc(x.kel)}</small>${tombolDokter(x)}</div>`;
  return `<section class="card dr"><div class="p">${foto(fotoUser(u), u.nama)}</div><div><b>${esc(u.nama)}</b><br><small>Terisi ${q.length} pasien terdaftar pada sesi Anda</small></div></section>
  <h3>Sedang dipanggil / diperiksa</h3>${sedang.map(baris).join('') || '<div class="card mut">Belum ada.</div>'}
  <h3>Pasien berikutnya (${antri.length})</h3>${antri.map(baris).join('') || '<div class="card mut">Tidak ada antrean.</div>'}
  <div class="card"><b>Selesai dilayani: ${selesai.length}</b><br><small class="mono">${selesai.map(x => x.n).join(', ') || '-'}</small></div>`;
}


// Halaman Panduan Layanan & FAQ
// Ubah teks langkah dan pertanyaan di dua daftar di bawah ini. Format: [ikon, judul, isi] dan [pertanyaan, jawaban].
function vPanduan() {
  const langkah = [
    ['tiket', 'Daftar Mandiri Online', 'Pilih dokter dan booking sesi konsultasi lewat portal ini. Nomor antrean digital langsung terbit otomatis.'],
    ['loket', 'Datang & Check-In', 'Tunjukkan Kartu Tanda Mahasiswa (KTM) fisik/digital di loket resepsionis 15 menit sebelum estimasi waktu panggilan.'],
    ['medkit', 'Pemeriksaan Medis', 'Konsultasi langsung di bilik periksa dokter spesialis/umum, lalu ambil paket obat resmi di loket farmasi klinik.']
  ];
  const faq = [
    ['Apakah berobat di Smart Clinic Kampus berbayar?', 'Pelayanan gratis untuk civitas akademika UNSRI. Cukup tunjukkan KTM digital/fisik atau KTP di loket konfirmasi saat giliran dipanggil.'],
    ['Apa yang harus dilakukan jika kuota sesi hari ini sudah penuh?', 'Buka menu Jadwal, lalu pilih sesi lain atau dokter lain yang masih tersedia. Pendaftaran pada sesi yang kuotanya penuh akan ditolak oleh sistem.'],
    ['Bagaimana jika mengalami kondisi darurat medis saat jam tutup klinik?', 'Hubungi Unit Gawat Darurat Kampus di (0711) 580000. Unit respons gawat darurat dan ambulans siaga 24/7.'],
    ['Apakah obat generik langsung disediakan di klinik?', 'Obat generik sesuai resep dokter diambil di loket farmasi klinik setelah pemeriksaan selesai, sesuai ketersediaan stok.']
  ];
  return `<div><span class="chip">${ikon('tameng', 'k')}Pedoman Resmi Layanan Medis</span></div>
  <h1>Pusat Bantuan & Panduan Berobat</h1>
  <p class="mut">Akses cepat informasi registrasi, jam praktik dokter, dan fasilitas kesehatan gratis khusus seluruh civitas akademika Universitas Sriwijaya.</p>
  <div class="iw"><span>${ikon('cari')}</span><input id="cari" placeholder="Cari pertanyaan atau info layanan..." autocomplete="off"></div>
  <section class="card w"><div class="rowt"><div><h3>Alur Berobat Cepat</h3><small>3 tahap ringkas tanpa antre manual</small></div><span class="chip">SOP Mandiri</span></div>
  ${langkah.map((l, i) => `<div class="step faq"><b class="no">${i + 1}</b><div><b>${l[1]}</b><br><small>${l[2]}</small></div></div>`).join('')}</section>
  <div class="rowt"><h3>Tanya Jawab Populer</h3><small>Tap untuk membuka</small></div>
  ${faq.map(f => `<details class="faq card w"><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('')}
  <div class="info"><b>${ikon('jam', 'k')}Jam Operasional Klinik Reguler</b>Senin – Jumat: 08.00 - 16.30 WIB | Gedung PKM Lt. 1</div>
  <section class="sosbox"><h3>${ikon('darurat', 'k')}Keadaan Darurat Medis?</h3><small>Unit respons gawat darurat dan ambulans siaga 24/7 di seluruh area kampus UNSRI Indralaya & Palembang.</small><a class="btn" href="tel:0711580000">Panggil Ambulans (0711) 580000</a><small>Posko Medik Terpadu: Gerbang Utama & Pusat Asrama</small></section>`;
}
