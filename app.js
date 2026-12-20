const $ = s => document.querySelector(s);
const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
let otp = null, otpId = null; // status sementara alur lupa sandi
const foto = (src, alt) => `<img class="foto" src="${src}" alt="${esc(alt)}" onerror="this.style.visibility='hidden'">`; // tag gambar; kalau file tidak ada, disembunyikan
// ikon('nama') memanggil file ikon/nama.svg. Ganti file-nya untuk mengganti ikon.
const ikon = (n, c = '') => `<img class="ik ${c}" src="ikon/${n}.svg" alt="" onerror="this.style.visibility='hidden'">`;
const fotoUser = u => FOTO.dokter[u.nama] || FOTO[u.peran];   
const val = id => ($('#' + id) || { value: '' }).value.trim();

/* Data & fungsi bantu */
const semuaAkun = () => DB.get('akun', AKUN_AWAL);
const user = () => semuaAkun().find(a => a.id == DB.get('sesi', ''));   // akun yang sedang login
const Q = () => DB.get('q', SEED), simpanQ = q => DB.set('q', q);       // antrean
const J = id => JADWAL.find(j => j.id == id);
const kuota = j => DB.get('kuota', {})[j.id] ?? j.kuota;                // kuota bisa diubah petugas
const terisi = j => j.base + Q().filter(x => x.jid == j.id && x.st != 'Batal').length;
const sisa = j => Math.max(0, kuota(j) - terisi(j));
const urut = n => parseInt(n.split('-')[1]);
const sandiKuat = p => /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(p);
const HOME = { pasien: 'beranda', petugas: 'loket', dokter: 'dokter' };
const NAV = {
  pasien: [['beranda', 'Beranda', 'beranda'], ['jadwal', 'Jadwal', 'kalender'], ['daftar', 'Daftar', 'medkit'], ['tiket', 'Tiket', 'tiket'], ['panduan', 'Panduan', 'tanya']],
  petugas: [['loket', 'Loket', 'loket'], ['kuota', 'Kuota', 'kalender']],
  dokter: [['dokter', 'Pasien', 'dokter']]
};
function nomorBaru(kode) {
  const maks = Math.max(0, ...Q().filter(x => x.n[0] == kode).map(x => urut(x.n)));
  return kode + '-' + String(maks + 1).padStart(3, '0');
}
function estimasi(t) { // 8 menit per pasien yang masih di depan
  const depan = Q().filter(x => x.jid == t.jid && urut(x.n) < urut(t.n) && !['Selesai', 'Batal'].includes(x.st)).length;
  return { depan, menit: depan * 8 };
}
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('show'); setTimeout(() => t.classList.remove('show'), 2600) }
function galat(m) { const e = $('#err'); if (e) e.textContent = m; else toast(m) }       // pesan error di bawah form
const field = (id, label, ph, type = 'text') => `<label for="${id}">${label}</label><input id="${id}" type="${type}" placeholder="${ph}">`;
const opsi = (id, label, list) => `<label for="${id}">${label}</label><select id="${id}">${list.map(o => `<option>${o}</option>`).join('')}</select>`;

/*Aksi tombol (dipanggil lewat data-a)*/
function ubahStatus(n, st) { const q = Q(); q.find(x => x.n == n).st = st; simpanQ(q); toast(n + ' → ' + st); go() }
const A = {
  tab(v) { DB.set('tab', v); go() },
  lihat() { const p = $('#pw'); p.type = p.type == 'password' ? 'text' : 'password' },
  sso() { toast('SSO UNSRI belum tersedia di prototype. Gunakan NIM/NIP & sandi.') },
  login() {
    // tab diambil dari tombol yang sedang terlihat aktif di layar (bukan dari penyimpanan bersama)
    const id = val('id'), pw = $('#pw').value, med = $('.seg .on').dataset.v == 'med';
    if (!id || !pw) return galat('Isi NIM/NIP dan kata sandi.');
    const a = semuaAkun().find(x => x.id == id);
    if (!a || a.sandi != pw) return galat('NIM/NIP atau kata sandi salah.');     // dicocokkan dengan data akun
    if (med && a.peran == 'pasien') return galat('Akun ini akun civitas. Pilih tab "Civitas Kampus".');
    if (!med && a.peran != 'pasien') return galat('Akun ini tenaga medis. Pilih tab "Tenaga Medis".');
    DB.set('sesi', a.id); location.hash = '#' + HOME[a.peran]; go();
  },
  daftarAkun() {
    const d = { id: val('nim'), nama: val('nama'), email: val('email'), wa: val('wa'), pw: $('#pw').value, pw2: $('#pw2').value };
    if (!/^\d{8,20}$/.test(d.id)) return galat('NIM/NIP harus berupa angka (8–20 digit).');
    if (semuaAkun().some(a => a.id == d.id)) return galat('NIM/NIP ini sudah terdaftar.');
    if (d.nama.length < 3) return galat('Nama lengkap wajib diisi.');
    if (!/^\S+@\S+\.\S+$/.test(d.email)) return galat('Format email tidak valid.');
    if (!/^(08|\+?628)\d{7,11}$/.test(d.wa)) return galat('Nomor WhatsApp tidak valid (contoh 081234567890).');
    if (!val('lahir')) return galat('Tanggal lahir wajib diisi.');
    if (!sandiKuat(d.pw)) return galat('Sandi min. 8 karakter dengan huruf besar, huruf kecil, dan angka.');
    if (d.pw != d.pw2) return galat('Konfirmasi kata sandi tidak sama.');
    if (!$('#setuju').checked) return galat('Anda harus menyetujui ketentuan layanan.');
    const baru = { id: d.id, nama: d.nama, sandi: d.pw, peran: 'pasien', fak: val('kat'), email: d.email, wa: d.wa, jk: val('jk'), lahir: val('lahir'), darah: val('darah'), alergi: val('alergi') };
    DB.set('akun', [...semuaAkun(), baru]); toast('Akun berhasil dibuat. Silakan masuk.'); location.hash = '#login';
  },
  kirimOtp() {
    const a = semuaAkun().find(x => x.id == val('id'));
    if (!a) return galat('NIM/NIP tidak ditemukan.');
    otp = String(Math.floor(100000 + Math.random() * 900000)); otpId = a.id; go();
  },
  resetSandi() {
    if (val('kode') != otp) return galat('Kode OTP salah.');
    const p = $('#pw').value; if (!sandiKuat(p)) return galat('Sandi min. 8 karakter dengan huruf besar, huruf kecil, dan angka.');
    if (p != $('#pw2').value) return galat('Konfirmasi kata sandi tidak sama.');
    DB.set('akun', semuaAkun().map(a => a.id == otpId ? { ...a, sandi: p } : a)); otp = otpId = null; toast('Kata sandi diperbarui. Silakan masuk.'); location.hash = '#login'; go();
  },
  batalLupa() { otp = otpId = null },
  out() { DB.set('sesi', ''); location.hash = '#login'; go() },
  fp(v) { DB.set('fp', v); go() },
  pilih(v) { DB.set('pilih', +v); location.hash = '#daftar' },
  pilih2(v) { simpanDraf(); DB.set('pilih', +v) },
  poli(v) { simpanDraf(); DB.set('pilih', (JADWAL.find(j => j.poli == v && sisa(j)) || JADWAL.find(j => j.poli == v)).id); go() },
  kirim() {
    simpanDraf(); const u = user(), j = J(DB.get('pilih', 1)), d = DB.get('draf', {});
    if (!/^(08|\+?628)\d{7,11}$/.test(d.wa || '')) return galat('Nomor WhatsApp tidak valid (contoh 081234567890).');
    if ((d.kel || '').trim().length < 5) return galat('Keluhan singkat wajib diisi (min. 5 karakter).');
    if (sisa(j) <= 0) return galat('Kuota sesi ini penuh. Pilih sesi lain.');
    if (Q().some(x => x.u == u.id && !['Selesai', 'Batal'].includes(x.st))) return galat('Anda masih punya antrean aktif.');
    const q = Q(), n = nomorBaru(j.kode);
    q.push({ n, nama: u.nama, nim: u.id, fak: u.fak || 'Civitas', kel: d.kel.trim(), jid: j.id, st: 'Belum Check-in', u: u.id }); simpanQ(q);
    DB.set('draf', {}); toast('Antrean ' + n + ' berhasil diambil.'); location.hash = '#tiket';
  },
  refresh() { go(); toast('Status diperbarui') },
  checkin: n => ubahStatus(n, 'Menunggu'), panggil: n => ubahStatus(n, 'Dipanggil'), periksa: n => ubahStatus(n, 'Diperiksa'), selesai: n => ubahStatus(n, 'Selesai'),
  kuota(v) { // v = "idJadwal,perubahan"
    const [id, d] = v.split(','), j = J(id), baru = kuota(j) + +d;
    if (baru < terisi(j) || baru > 60) return toast('Kuota tidak boleh di bawah jumlah terisi.');
    DB.set('kuota', { ...DB.get('kuota', {}), [id]: baru }); go();
  }
};
function simpanDraf() { const w = $('#wa'), k = $('#kel'); if (w) DB.set('draf', { wa: w.value.trim(), kel: k.value }) }

/* Router: memilih halaman berdasarkan hash dan peran */
const RUTE = {
  login: [vLogin], daftar_akun: [vDaftarAkun], lupa: [vLupa],                         // publik
  beranda: [vBeranda, 'pasien'], jadwal: [vJadwal, 'pasien'], daftar: [vDaftar, 'pasien'], tiket: [vTiket, 'pasien'],
  loket: [vLoket, 'petugas'], kuota: [vKuota, 'petugas'], dokter: [vDokter, 'dokter'], panduan: [vPanduan, 'pasien']
};
function go() {
  let r = (location.hash || '#login').slice(1); if (!RUTE[r]) r = 'login';
  const u = user(), peran = RUTE[r][1];
  if (peran && !u) { location.hash = '#login'; return }                               // wajib login
  if (peran && u.peran != peran) { location.hash = '#' + HOME[u.peran]; return }      // salah peran
  if (!peran && u && r == 'login') { location.hash = '#' + HOME[u.peran]; return }    // sudah login
  $('#app').innerHTML = RUTE[r][0]();
  $('#top').innerHTML = u ? `<div class="br">Smart Clinic <span class="chip">UNSRI</span><small>${u.peran[0].toUpperCase() + u.peran.slice(1)} • ${esc(u.nama)}</small></div><button class="av" data-a="out" title="Keluar" aria-label="Keluar">${foto(fotoUser(u), u.nama)}</button>` : '<div class="br"><span class="chip">' + ikon('medkit', 'k') + 'Smart Clinic UNSRI</span></div><span class="av">' + ikon('profil') + '</span>';
  $('#nav').style.display = u ? 'flex' : 'none';
  $('#nav').innerHTML = u ? NAV[u.peran].map(n => `<a href="#${n[0]}" class="${n[0] == r ? 'on' : ''}"><i>${ikon(n[2])}</i>${n[1]}</a>`).join('') : '';
  scrollTo(0, 0);
}
document.addEventListener('click', e => { const t = e.target.closest('[data-a]'); if (t && A[t.dataset.a]) A[t.dataset.a](t.dataset.v) });
document.addEventListener('keydown', e => { if (e.key == 'Enter' && e.target.tagName == 'INPUT' && e.target.type != 'radio') { const b = $('main .btn[data-a]'); if (b) b.click() } });
// kotak pencarian di halaman Panduan: sembunyikan item yang tidak cocok
document.addEventListener('input', e => { if (e.target.id == 'cari') { const k = e.target.value.toLowerCase(); document.querySelectorAll('.faq').forEach(d => d.hidden = !d.textContent.toLowerCase().includes(k)) } });
window.addEventListener('hashchange', go);
window.addEventListener('storage', () => { if (['beranda', 'tiket', 'loket', 'dokter'].includes(location.hash.slice(1))) go() }); // sinkron antar tab
go();
