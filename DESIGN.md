# DESIGN.md: Landfield Outdoor Pekuncen

Arah visual situs rental peralatan outdoor Landfield. File ini memberi arah
desain, dan `antislop.md` menjadi filternya. Kalau keduanya bertabrakan,
arah di sini yang menang untuk soal selera, dan aturan antislop yang menang
untuk soal kejujuran dan fungsi.

## Identitas

Rental alat gunung dan camping untuk pendaki Indonesia. Suasananya seperti
majalah outdoor: hangat, jujur, dan praktis. Bukan toko yang berteriak,
melainkan basecamp yang tahu medan. Setiap halaman harus terasa seperti
catatan lapangan, bukan seperti template toko online.

Design Read: rental alat outdoor untuk pendaki Indonesia, bahasa visual
majalah outdoor editorial yang hangat, dial ENERGY 2 / RHYTHM 3 / MOTION 1.

## Palet

Palet dipertahankan dari identitas lama, hanya pemakaiannya yang diperketat.

| Token | Nilai | Pakai untuk |
| --- | --- | --- |
| Krem hangat `--background` | `#fbf9f5` | Latar halaman |
| Putih `--surface` | `#ffffff` | Kartu dan panel |
| Krem gelap `--surface-alt` | `#f3efe6` | Bidang sekunder |
| Tinta `--foreground` | `#1c211a` | Teks utama |
| Abu hijau `--foreground-muted` | `#576152` | Teks sekunder |
| Hijau hutan `--brand-primary` | `#224a27` | Judul, tombol utama, penanda aktif |
| Hijau gelap `--brand-primary-dark` | `#153218` | Pita gelap (cara sewa, footer) |
| Hijau muda `--brand-primary-light` | `#3b6c41` | Aksen hijau sekunder |
| Hijau pucat `--brand-primary-tint` | `#eaf3eb` | Latar label dan status |
| Terracotta `--brand-accent` | `#e26c36` | Satu aksen: harga penting, kata kunci judul, garis pemisah |
| Terracotta gelap `--brand-accent-dark` | `#c45421` | Hover aksen |
| Garis `--border-subtle` | `#e5dfd3` | Semua pemisah dan bingkai |

Aturan palet: maksimal 2 warna inti (hijau hutan, krem) plus 1 aksen
(terracotta). Hijau WhatsApp `#25D366` hanya dipakai pada tombol
konfirmasi WhatsApp, karena warnanya adalah identitas WhatsApp itu sendiri.

## Tipografi

- Display: **Fraunces** (serif, `next/font/google`), untuk semua judul.
  Dipakai tebal (700) untuk judul besar dan miring (italic) untuk kata yang
  ditekankan di dalam judul.
- Body: **Plus Jakarta Sans** (sans, `next/font/google`), untuk teks, tombol,
  dan label.
- Fallback: kalau font gagal dimuat, display jatuh ke Georgia dan serif
  sistem, body jatuh ke tumpukan font sistem. Situs tetap terbaca dan tetap
  berkarakter.

## Dial

- **ENERGY 2 (seimbang):** halaman menyapa dengan judul serif besar dan
  foto produk asli, tanpa teriak dan tanpa hiasan berlebihan.
- **RHYTHM 3 (bervariasi):** tiap section memakai komposisi berbeda.
  Hero tipografi penuh, kategori berupa daftar indeks, produk berupa grid
  kartu, keunggulan berupa baris ledger bernomor, cara sewa berupa pita
  gelap dengan daftar vertikal, testimoni berupa kutipan besar plus dua
  kutipan kecil.
- **MOTION 1 (tenang):** hanya hover state. Tidak ada animasi loop, tidak
  ada elemen yang berdenyut atau melayang tanpa henti.

## Motif identitas

- **Garis kontur topografi** (`.contour-bg`): motif peta yang sudah ada,
  dipakai di hero dan di ilustrasi pengganti foto. Inilah satu-satunya
  dekorasi berulang di situs.
- **Angka serif besar:** nomor urut (01, 02, 03) dan angka statistik
  ditulis dengan Fraunces, seperti nomor halaman majalah.
- **Garis terracotta:** satu garis pendek warna aksen dipakai sebagai
  penanda awal section dan pemisah, bukan sebagai hiasan di mana-mana.

## Sistem bentuk

- Tombol dan input: sudut `rounded-lg`. Kartu: `rounded-2xl`. Label status:
  `rounded-md`. Tidak ada tombol atau input berbentuk pil.
- Elevasi ditunjukkan dengan garis batas, bukan bayangan. Bayangan hanya
  dipakai tipis pada header yang menempel.
- Foto produk selalu memakai foto asli dari `public/images/products/`.
  Tidak ada foto dari URL yang ditebak dan tidak ada aset yang dibuat tanpa
  konfirmasi. Kalau foto belum ada, tampilkan ilustrasi pengganti bertema
  kategori yang sudah ada.

## Alasan tiap keputusan besar (R-31)

- Serif Fraunces untuk judul: memberi rasa majalah outdoor editorial dan
  membedakan situs dari default sans yang dipakai hampir semua hasil AI.
- Plus Jakarta Sans untuk body: huruf sans Indonesia yang ramah dibaca
  pada layar kecil dan cocok dipasangkan dengan serif display.
- Palet krem, hijau hutan, terracotta dipertahankan: ketiganya sudah
  identitas Landfield, dan warna alamnya langsung menjelaskan produknya.
- Hero tipografi-led plus strip foto asli: kata dan foto produk nyata
  menjual rental lebih jujur daripada kartu paket mengambang.
- Kategori sebagai daftar indeks, bukan grid kartu seragam: isinya adalah
  daftar isi katalog, dan bentuk daftar membacanya lebih cepat.
- Keunggulan sebagai baris ledger bernomor: empat keunggulan punya bobot
  yang sama, jadi bentuk daftar bernomor lebih jujur daripada empat kartu
  yang berpura-pura berbeda.
- Cara sewa sebagai pita gelap dengan daftar vertikal: langkahnya memang
  berurutan, jadi bentuk vertikal mengikuti alurnya.
- Testimoni sebagai satu kutipan besar plus dua kecil: kutipan pertama
  adalah yang paling kuat, dan hierarki itu harus terlihat.
- Footer bukan empat kolom sama besar: kelompok tautannya memang tidak
  sama penting, jadi merek mendapat ruang paling besar.
- Satu aksen terracotta di momen kunci saja: aksen yang dipakai di mana-mana
  berhenti menjadi aksen.

## Yang dipertahankan dan yang dicatat

- Semua teks, harga, dan isi katalog dipertahankan. Tidak ada statistik
  atau testimoni baru yang dibuat.
- Angka dan testimoni yang sudah ada di situs (mis. 1.200+ pendaki,
  rating 4.9, tiga testimoni pendaki) adalah konten demo lama dan
  dipertahankan atas instruksi pemilik. Sebelum situs ini dipakai untuk
  pelanggan sungguhan, angka dan testimoni itu wajib diganti dengan data
  nyata yang bisa dibuktikan.
- Foto produk adalah thumbnail kecil (paling kecil 166x107), jadi di kartu
  besar foto bisa terlihat lembut. Foto yang lebih tajam akan memperbaiki
  ini, dan bisa diganti kapan saja tanpa mengubah kode.
