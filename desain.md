# desain.md: Kiblat Desain Portal Kegiatan Kampus

Versi 1.1 (menambah mode terang dan gelap) | Referensi tampilan untuk seluruh halaman portal (CodeIgniter 4)
Sumber kebenaran visual: `portal.css` dan `index.html` di paket ini. Dokumen ini menjelaskan cara memakainya.

## 0. Cara pakai

1. Buka `index.html` di browser untuk melihat semua komponen, lalu buka halaman contoh yang ditautkan di sana.
2. Saat membuat halaman, salin pola dari halaman contoh yang paling mirip. Jangan menulis CSS baru kalau komponen sudah ada.
3. Butuh komponen yang belum ada: tambahkan ke `portal.css` dan `index.html` lebih dulu (satu PR), baru dipakai di halaman.
4. Setiap tiket tampilan menyebut FR/NFR dan AC yang dipenuhi (aturan traceability project).

Isi paket:

| Berkas | Fungsi |
|---|---|
| `portal.css` | Seluruh gaya. Tanpa framework. |
| `portal.js` | JS minimal: tema terang/gelap, drawer menu, favorit, tab, dialog, galat form. |
| `fonts/literata-latin-wght-normal.woff2` | Font judul (lisensi SIL OFL 1.1), lokal tanpa CDN. |
| `assets/poster/*.svg` | Poster contoh dan placeholder berpalet. Gambar asli dibuat sendiri, bukan hasil unduhan. |
| `*.html` | Halaman referensi (10 halaman). Datanya fiktif, nama peserta memakai "Peserta Contoh n". |

## 1. Prinsip

1. **Rak buku adalah ciri khas.** Poster berdiri di atas garis rak navy. Efeknya satu, tidak ditambah dekorasi lain.
2. **Tenang dan terbaca.** Latar cream, teks navy, kontras tinggi. Tidak ada gradasi, bayangan tebal, atau animasi masuk.
3. **Rose berarti "bisa diklik".** Tombol utama dan garis bawah tautan. Tidak dipakai sebagai warna teks kecil atau hiasan.
4. **Status dibaca lewat teks.** Warna dan bentuk garis hanya penguat.
5. **HP dulu.** Rancang di 360 px, lalu lebarkan ke 768 dan 1280.
6. **Satu mekanisme untuk tiap hal.** Satu tombol, satu badge, satu tabel, satu dialog.
7. **Dua mode, satu identitas.** Mode terang dan gelap memakai komponen yang sama. Beda hanya nilai token.

## 2. Warna (PRD K-17, 60/30/10)

| Token | Hex | Porsi | Dipakai untuk |
|---|---|---|---|
| `--cream` | `#EDE4D3` | 60% | Latar halaman |
| `--cream-card` | `#F3EBDC` | | Kartu, panel, input, teks di atas navy atau rose |
| `--navy` | `#1B2A49` | 30% | Navbar, sidebar, teks, garis rak, border input |
| `--rose` | `#B83B5E` | 10% | Hanya elemen yang bisa diklik |
| `--rose-hover` | `#9E2F4E` | | Hover tombol rose |
| `--ink-muted` | `#4A5670` | | Teks sekunder |
| `--ok` / `--warn` / `--bad` | `#2E6A57` / `#6F4E0F` / `#A3322F` | | Sukses, perhatian, bahaya (selalu disertai teks) |

Kontras dihitung dengan skrip (rumus WCAG 2.x), bukan perkiraan:

| Pasangan | Rasio | Lolos AA teks normal (4,5:1) |
|---|---|---|
| Navy di cream kusam | 11,29:1 | ya |
| Navy di cream kartu | 12,03:1 | ya |
| Cream kartu di rose (teks tombol) | 4,63:1 | ya, tipis. Tombol memakai teks tebal. |
| Rose di cream kusam (teks) | 4,35:1 | **tidak. Dilarang untuk teks kecil.** |
| Cream kartu di rose hover | 5,97:1 | ya |
| `--ink-muted` di cream kusam | 5,83:1 | ya |
| `--ok` di cream kusam / kartu | 5,02 / 5,35 | ya |
| `--warn` di cream kusam / kartu | 6,00 / 6,39 | ya |
| `--bad` di cream kusam / kartu | 5,45 / 5,80 | ya |

Catatan perubahan dari usulan awal: peringatan `#9A6B1E` hanya 3,70:1 di cream kusam sehingga gagal. Diganti `#6F4E0F`.

### 2a. Token semantik (wajib dipakai, jangan hex langsung)

Nama token menyatakan **peran**, bukan warna, supaya dua mode bisa bertukar nilai.

| Token | Peran | Terang | Gelap |
|---|---|---|---|
| `--cream` | Latar halaman | `#EDE4D3` | `#111A2E` |
| `--cream-card` | Kartu, panel, input | `#F3EBDC` | `#1A2540` |
| `--navy` | Permukaan gelap tetap: navbar, sidebar, footer, header tabel | `#1B2A49` | `#0A1020` |
| `--ink` | Teks, garis, ikon, garis rak di atas latar halaman | `#1B2A49` | `#EDE4D3` |
| `--on-navy` | Teks di atas navy, rose, dan merah (selalu terang) | `#F3EBDC` | `#F3EBDC` |
| `--ink-muted` | Teks sekunder | `#4A5670` | `#B4BCCB` |
| `--rose`, `--rose-hover` | Elemen yang bisa diklik | `#B83B5E`, `#9E2F4E` | sama |
| `--ok`, `--warn`, `--bad` | Teks dan garis status | `#2E6A57`, `#6F4E0F`, `#A3322F` | `#6FBF9F`, `#E3B565`, `#F2928C` |
| `--bad-fill` | Isi tombol hapus | `#A3322F` | `#A3322F` |

Aturan pilih token: teks dan garis di atas latar halaman atau kartu memakai `--ink`. Permukaan gelap memakai `--navy` dengan teks `--on-navy`. Jangan memakai `--navy` untuk teks di atas latar halaman, karena di mode gelap ia menjadi hampir hitam.

### 2b. Kontras mode gelap (dihitung)

| Pasangan | Rasio |
|---|---|
| `--ink` di latar / kartu | 13,74:1 / 12,03:1 |
| `--ink-muted` di latar / kartu | 9,08:1 / 7,95:1 |
| `--ok` di latar / kartu | 7,95:1 / 6,96:1 |
| `--warn` di latar / kartu | 9,14:1 / 8,00:1 |
| `--bad` di latar / kartu | 7,65:1 / 6,70:1 |
| `--on-navy` di navy gelap | 16,00:1 |
| Teks tombol rose (`--on-navy` di rose) | 4,63:1 (sama dengan mode terang) |
| Teks tombol hapus (`--on-navy` di `--bad-fill`) | 5,80:1 |

Catatan: tombol rose di atas kartu gelap hanya 2,77:1 terhadap latar kartunya (di atas latar halaman 3,16:1). Tombol tetap dikenali dari label teksnya yang berkontras 4,63:1, tetapi batas tombol tidak setegas di mode terang.

Audit otomatis (Chromium, 10 halaman + index, tab terbuka semua, kedua mode, lebar 1280 px): 0 teks di bawah 4,5:1 (3:1 untuk teks besar). Skrip sanity memastikan audit memang menangkap teks rose kecil (4,35:1).

### 2c. Cara kerja pergantian mode

- Tanpa pilihan tersimpan, portal mengikuti `prefers-color-scheme` sistem.
- Tombol bulan/matahari (`[data-tema]`, `aria-pressed`) memaksa terang atau gelap lewat `data-theme` di `<html>`. Label tombol tetap "Mode gelap", status dibaca dari `aria-pressed`.
- Pilihan disimpan di `localStorage` (kunci `portal-tema`) dibungkus `try/catch`. Skrip kecil di `<head>` memasang tema sebelum halaman digambar agar tidak berkedip.
- Letak tombol: ikon di header (mahasiswa, tamu, topbar staf di HP), teks "Mode gelap" di sidebar staf.
- Poster berpalet tetap sama di dua mode. Garis tipis tambahan memisahkan poster dari latar gelap. Garis rak berubah jadi cream di mode gelap.
- `color-scheme` diatur per mode agar kontrol bawaan browser (select, scrollbar, tanggal) ikut gelap.
- Di CI4: letakkan skrip inisialisasi di layout `<head>`. Pilihan tema cukup di sisi klien, tidak masuk database.

## 3. Tipografi

- Judul: **Literata** variabel (`--font-judul`), cadangan Georgia. Berat 650.
- Isi, tabel, form: font sistem (`--font-isi`). Cepat dan tidak perlu diunduh.
- Ukuran dasar `1rem` (menghormati pengaturan teks OS). Judul memakai `clamp()`.
- Panjang baris isi dibatasi `68ch`. `line-height` isi 1,6, judul 1,2.
- Hanya satu berkas font (`wght` latin, sekitar 52 KB). Tidak memakai italic.
- Produksi: tambahkan `<link rel="preload" as="font" type="font/woff2" crossorigin>` di layout CI4 yang dilayani lewat http. Di paket referensi ini tidak dipasang karena dibuka lewat `file://`.

## 4. Jarak, ukuran, grid

- Skala jarak kelipatan 4 px: `--s1`..`--s8` (4, 8, 12, 16, 24, 32, 48, 64).
- Gutter tepi halaman: 16 px (HP), 24 px (>=640), 32 px (>=1024).
- Target sentuh minimal 44 px (`--tap`).
- Lebar konten maksimal `72rem` (`.wadah`), form `44rem`, halaman masuk `30rem`.
- Breakpoint: 640 (rak 3 kolom), 860 (navbar mahasiswa melebar), 900 (sidebar staf tampil). Uji di **360, 768, 1280 px**.

## 5. Tata letak

| Peran | Pola | Kelas |
|---|---|---|
| Mahasiswa, tamu | Navbar atas, hamburger + drawer di HP | `.nav-top`, `.hamburger`, `[data-nav]` |
| Admin, superadmin, pemantau | Sidebar kiri >=900 px, topbar + drawer di bawahnya | `.app-staf`, `.sidebar`, `.topbar-staf` |

Aturan: menu ditulis **sekali** di `<nav data-nav>`. `portal.js` mengkloningnya ke drawer HP, jadi tidak ada dua daftar menu yang bisa berbeda. Tautan halaman aktif memakai `aria-current="page"`.

## 6. Katalog komponen

### 6.1 Tombol
```html
<a class="btn" href="...">Daftar kegiatan ini</a>                 <!-- utama (rose), satu per layar -->
<button class="btn btn-tenang" type="button">Batal</button>      <!-- sekunder -->
<button class="btn btn-bahaya" type="button">Hapus</button>      <!-- destruktif -->
<a class="btn btn-di-navy btn-kecil" href="...">Masuk</a>        <!-- di atas navbar navy -->
```
Aturan: satu tombol utama per layar. Tindakan merusak selalu lewat dialog konfirmasi (6.7).

### 6.2 Badge status
```html
<span class="badge badge-dibuka">Dibuka</span>   <!-- navy solid -->
<span class="badge badge-penuh">Penuh</span>     <!-- garis navy -->
<span class="badge badge-ditutup">Ditutup</span> <!-- garis putus-putus -->
<span class="badge badge-selesai">Selesai</span> <!-- redup -->
```
Status kegiatan diturunkan (PRD): Dibuka, Penuh, Ditutup, Selesai. Kehadiran memakai `badge-ok` (Hadir) dan `badge-warn` (Belum hadir).

### 6.3 Kartu poster di rak (elemen khas)
```html
<ul class="rak">
  <li class="kartu">
    <div class="kartu-rak"><div class="poster">
      <img src="poster.webp" alt="" width="300" height="400" loading="lazy">
    </div></div>
    <div class="kartu-info">
      <h3 class="kartu-judul"><a href="/kegiatan/12">Judul kegiatan</a></h3>
      <p class="kartu-meta">Sab, 10 Jan 2027, 09.00</p>
      <p class="kartu-meta">Aula Utama</p>
      <div class="kartu-baris"><span class="badge badge-dibuka">Dibuka</span>
        <button type="button" class="fav kartu-fav" aria-pressed="false" aria-label="Simpan Judul kegiatan">...</button></div>
    </div>
  </li>
</ul>
```
- Rasio poster 3:4. Grid 2 kolom di bawah 640 px, 3 kolom mulai 640 px, 6 kartu per halaman.
- `alt=""` karena judul sudah teks di bawahnya. Di halaman detail, poster diberi `alt` berisi judul.
- Seluruh kartu bisa diklik lewat `::after` pada tautan judul. Tombol favorit tetap bisa ditekan terpisah.
- Garis rak dibuat `.kartu-rak::after`, melebar setengah `--gap` ke tiap sisi sehingga menyambung antar kartu.
- Efek miring (naik 6 px, putar -3 derajat dari pojok kiri bawah) hanya di `@media (hover: hover) and (prefers-reduced-motion: no-preference)`. Fokus keyboard memunculkan efek yang sama, ditambah cincin fokus pada poster.
- Kegiatan tanpa poster memakai `assets/poster/placeholder.svg`.
- Anggaran gambar (PRD): daftar <=300 KB per halaman, flyer detail <=250 KB. Poster asli dikonversi ke WebP di sisi server saat unggah.

### 6.4 Formulir
```html
<form data-validasi method="post">
  <div class="field">
    <label for="email">Email kampus</label>
    <span class="petunjuk" id="h-email">Format nama@contoh.ac.id.</span>
    <input id="email" name="email" type="email" required data-error="e-email" aria-describedby="h-email">
    <span id="e-email" class="galat">Isi email dengan format nama@contoh.ac.id.</span>
  </div>
  <button class="btn" type="submit">Kirim</button>
</form>
```
- Label selalu terlihat, terhubung dengan `for`. Placeholder bukan pengganti label.
- Galat tampil setelah pengguna selesai mengisi (`:user-invalid`), bukan saat halaman dibuka. `portal.js` menyamakan `aria-invalid` dengan keadaan visual dan mengumumkan lewat satu live region.
- Pesan galat berisi cara memperbaiki, bukan "invalid input". Galat dari server memakai `.alert-bad` di atas form.
- Setelah submit gagal, fokus pindah ke kolom bermasalah pertama.
- Unggah poster: berkas JPG/PNG/WebP, maksimal 2 MB, pratinjau poster saat ini di kiri.

### 6.5 Tabel staf
```html
<div class="tabel-bungkus"><table>
  <caption>Semua kegiatan</caption>
  <thead><tr><th scope="col">Kegiatan</th><th scope="col" class="angka">Terisi</th>...</tr></thead>
  <tbody><tr><th scope="row">Judul</th><td class="angka" data-label="Terisi">64/100</td>...</tr></tbody>
</table></div>
```
- Header sticky. Di wadah <640 px tabel berubah jadi kartu bertumpuk (`@container`), label diambil dari `data-label`. Setiap `<td>` wajib punya `data-label`.
- Angka rata kanan, `tabular-nums`. Angka ditulis `x/n` (aturan project), contoh `64/100`.
- Tombol aksi di sel memakai `.btn-kecil` dalam `.aksi-sel`.

### 6.6 Tab
Pola ARIA tab: `.tablist > [role=tab][aria-selected]` dan `[role=tabpanel][hidden]`. Keadaan awal ditulis di HTML (panel non-aktif `hidden`). Tab terpilih bergaris bawah rose 4 px (bukan hanya warna). Panah kiri/kanan, Home, End berfungsi. Hanya untuk isi dalam satu halaman, bukan navigasi antar halaman.

### 6.7 Dialog konfirmasi
`<dialog class="dialog">` dibuka `showModal()` lewat `data-dialog="id"`. Fokus awal ke tombol aman ("Batal"/"Tidak jadi"), tombol merusak ada di kanan dan berwarna `btn-bahaya`. Esc dan klik area gelap menutup. Teks menyebut nama objek yang akan terdampak.

### 6.8 Peringatan
`.alert` + `.alert-ok|warn|bad`. Tiap peringatan punya judul tebal dan kalimat penjelas. Sukses memakai `role="status"`, gagal `role="alert"`. Border kiri 8 px sebagai penguat, bukan penanda tunggal.

### 6.9 Lainnya
`.paginasi` (halaman daftar), `.remah` (jejak halaman), `.kosong` (keadaan kosong, selalu ada tombol tujuan), `.stat` (angka ringkasan), `.sertifikat` (baris sertifikat), `.fav` (toggle simpan, `aria-pressed`), `.kuota` (`<progress>` dengan teks "64 dari 100 kursi terisi").

## 7. Template halaman

| Halaman | Berkas contoh | Pola |
|---|---|---|
| Daftar kegiatan | `kegiatan.html` | Hero singkat, filter, rak 6 kartu, paginasi |
| Detail kegiatan | `kegiatan-detail.html` | Remah, poster kiri (>=860), fakta `<dl>`, kuota, tombol Daftar + Simpan |
| Masuk, Daftar | `login.html`, `daftar.html` | Kartu sempit di tengah, form `data-validasi` |
| Kegiatan Saya | `kegiatan-saya.html` | Tab: Terdaftar (tabel), Disimpan (rak), Sertifikat |
| Ringkasan staf | `staf-dashboard.html` | 4 kartu angka, tabel 5 kegiatan terdekat |
| Kelola kegiatan | `staf-kegiatan.html` | Tabel + alert sukses + dialog hapus |
| Form kegiatan | `staf-kegiatan-form.html` | Form 2 kolom, unggah poster |
| Pendaftar | `staf-pendaftar.html` | Tabel + Tandai hadir + Ekspor |
| Status dan galat | `status.html` | Alert, keadaan kosong, 403, 404 |

Halaman Fase 3 (di luar contoh) mengikuti pola tabel staf + form.

## 8. Aksesibilitas (NFR, wajib)

- Kontras WCAG 2.x AA (tabel di bagian 2). Cek ulang bila warna diubah.
- Fokus selalu terlihat: cincin navy 3 px dengan jarak (cream di atas navy). Tidak boleh `outline: none` tanpa pengganti.
- Semua fungsi bisa dipakai dengan keyboard. Tautan "Lewati ke konten" ada di tiap halaman.
- Tiap `<input>` punya `<label>`. Galat dihubungkan lewat `aria-describedby`.
- Satu `<h1>` per halaman, urutan heading tidak melompat.
- Tabel memakai `<caption>`, `<th scope>`.
- `prefers-reduced-motion` mematikan semua animasi dan efek miring. Mode `forced-colors` ditangani.
- Gambar: `width` dan `height` terisi (cegah loncatan tata letak), `loading="lazy"` kecuali gambar paling atas halaman.

## 9. Larangan ringkas

- Menambah framework CSS (AdminLTE, Bootstrap, Tailwind) atau CDN eksternal.
- Warna di luar token atau hex langsung di CSS komponen. Rose untuk teks kecil. Gradasi. `#FFFFFF` area besar.
- `--navy` sebagai warna teks di atas latar halaman (pakai `--ink`).
- Ikon emoji, badge berkilau, animasi masuk di tiap bagian, efek miring di layar sentuh.
- Menandai status hanya dengan warna.
- Mengubah `portal.css` langsung di PR fitur tanpa memperbarui `index.html`.

## 10. Checklist sebelum merge (tampilan)

- [ ] Dibuka di 360, 768, 1280 px: tidak ada scroll horizontal.
- [ ] Seluruh alur bisa dilakukan hanya dengan keyboard, fokus terlihat.
- [ ] Tidak ada warna di luar token. Kontras tidak turun.
- [ ] Halaman dicek di mode terang **dan** gelap, serta saat sistem diatur gelap tanpa pilihan tersimpan.
- [ ] Setiap input punya label. Galat jelas dan bisa dipahami.
- [ ] Tabel di 360 px berubah jadi kartu bertumpuk dan labelnya terbaca.
- [ ] `prefers-reduced-motion: reduce` mematikan efek miring.
- [ ] Gambar punya ukuran, lazy, dan sesuai anggaran KB.
- [ ] Judul tiket mencantumkan FR/NFR dan AC yang dipenuhi.

## 11. Catatan penerapan ke CodeIgniter 4

- Repo saat ini memakai AdminLTE 4 + Bootstrap lokal (`public/assets/adminlte`, `public/assets/bootstrap`). Ini bertentangan dengan PRD AP-11 (tanpa framework CSS). Rencana: AdminLTE dan Bootstrap dicopot saat penerapan tampilan, diganti `portal.css`. **Keputusan ini perlu disetujui tim sebelum dikerjakan**, karena menyentuh `header.php`/`footer.php` dan semua view.
- Pemetaan layout (PRD): `app/Views/layouts/{mahasiswa,staf,tamu}.php` mengambil pola `nav_mhs`, `staf`, `nav_tamu` dari halaman contoh. Konten tiap view lewat `$this->renderSection('konten')`.
- Salin `portal.css`, `portal.js`, dan `fonts/` ke `public/assets/`. Poster unggahan masuk `writable/uploads`, dilayani lewat controller atau symlink, bukan di folder aset ini.
- Pesan flash CI4 (`session()->getFlashdata`) dipetakan ke `.alert-ok` dan `.alert-bad`. Galat validasi CI4 (`validation_show_error`) mengisi `.galat` dengan kelas tambahan `galat-server`.
- Keluaran HTML selalu lewat `esc()`. Token CSRF `csrf_field()` ada di tiap form POST.
- Tombol hapus dan tandai hadir tetap `POST` (bukan tautan GET).

## 12. Status dokumen

- Fakta: palet, tata letak, aturan gambar dan aksesibilitas bersumber dari PRD (K-17 dan butir terkait). Kontras dihitung dengan skrip dan diaudit otomatis di dua mode. Tampilan diuji di 360/768/1280 px dengan Chromium: tanpa scroll horizontal dan tanpa galat konsol. Pergantian tema, penyimpanan, dan mode sistem diuji otomatis.
- Keputusan desain (belum diuji pengguna): font Literata, efek rak varian A, badge dengan bentuk garis, mode gelap berbasis navy gelap dengan cream sebagai teks.
- Belum diuji: Safari, Firefox, pembaca layar sungguhan, dan perangkat sentuh fisik.
