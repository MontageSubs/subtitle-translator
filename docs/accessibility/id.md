# Pernyataan Aksesibilitas

Penerjemah Subtitle Montage ada agar lebih banyak orang bisa menikmati film dan tayangan dalam bahasa yang mereka pahami. Itu hanya berarti jika alatnya sendiri bisa dipakai oleh sebanyak mungkin orang. Halaman ini menjelaskan apa yang sudah kami lakukan untuk aksesibilitas, bagian mana yang masih perlu dikerjakan, dan cara memberi tahu kami jika kamu menemui hambatan.

## Komitmen Kami

Kami ingin alat ini bisa dipakai semua orang, apa pun yang mereka gunakan untuk menjelajah dan bagaimanapun mereka berinteraksi dengan halaman. Itu mencakup orang yang bernavigasi dengan papan ketik, memakai pembaca layar, membutuhkan teks lebih besar atau gerakan yang dikurangi, membaca bahasa dari kanan ke kiri, atau memakai perangkat dan koneksi yang sederhana.

Gagasan yang sama membentuk bagian lain proyek ini: tanpa pendaftaran, tanpa iklan, dan tanpa biaya, agar uang maupun akun tidak berdiri di antara seseorang dan subtitle. Subtitle sendiri adalah teknologi aksesibilitas. Subtitle membantu orang yang tidak bisa mendengar audio, orang yang tidak menguasai bahasa aslinya, dan orang yang memang lebih mudah mengikuti dialog lewat teks.

Kami memandang masalah aksesibilitas sebagai bug yang harus diperbaiki, bukan permintaan fitur.

## Yang Sudah Kami Lakukan

- **Pengoperasian dengan papan ketik.** Penerjemah, editor subtitle (**Pratinjau & edit**), dan dokumentasi dirancang agar bisa dioperasikan dari papan ketik. Indikator fokus tersedia, dan dialog menjaga fokus tetap di dalam selama terbuka, menyembunyikan halaman di belakangnya dari teknologi bantu, lalu mengembalikan fokus ke tempatmu semula saat ditutup.
- **Tautan lompat.** Tautan "Lompat ke konten utama" menjadi perhentian pertama di setiap halaman.
- **Semantik dan ARIA.** Halaman memakai landmark dan judul yang tepat. Kontrol kustom mengikuti pola standar: pemilih bahasa berperilaku sebagai combobox dan listbox, kelompok opsi sebagai radio group, bagian sebagai daftar tab dengan dukungan tombol panah, Home, dan End, dan kemajuan sebagai bilah kemajuan.
- **Pengumuman.** Perubahan yang terjadi tanpa memuat ulang halaman, seperti bahasa sumber yang terdeteksi atau pergantian otomatis bahasa tujuan, diumumkan lewat live region.
- **Pintasan editor.** Di editor subtitle, Ctrl atau Cmd dengan F membuka pencarian, dengan H membuka cari dan ganti, dan dengan Z serta Y membatalkan dan mengulang. Lihat [Panduan Editor Subtitle](../subtitle-editor/id.md) untuk daftar lengkapnya.
- **Tampilan teks penuh.** Tab Asli, Terjemahan, dan Bandingkan menampilkan setiap cue secara utuh, sehingga pembaca layar bisa membaca seluruh berkas dari atas sampai bawah.
- **Teks polos yang bisa dipilih.** Sebagian besar antarmuka berupa teks biasa yang mudah dipilih, disalin, dan dibacakan. Dokumentasi dan halaman informasi dirender lebih dulu dan juga berfungsi tanpa JavaScript. Penerjemahnya sendiri membutuhkan JavaScript dan memberi tahu jika tidak tersedia.
- **Bahasa antarmuka.** Antarmuka tersedia dalam banyak bahasa, dan daftarnya terus bertambah. Setiap halaman menetapkan bahasa dan arah teksnya, dan tata letak memakai gaya yang peka arah sehingga bahasa dari kanan ke kiri seperti Arab, Persia, Ibrani, dan Urdu tercermin dengan benar.
- **Gerakan dan warna.** Animasi dikurangi saat sistemmu meminta pengurangan gerakan, dan tampilan terang atau gelap mengikuti pengaturan sistemmu.
- **Pesan kesalahan yang jelas.** Masalah pada berkas atau terjemahan dijelaskan dengan bahasa sederhana di samping hal yang menyebabkannya, disertai saran langkah selanjutnya.

## Subtitle sebagai Aksesibilitas

Alat ini dibangun di sekitar pekerjaan subtitle, dan beberapa opsi penting khususnya untuk aksesibilitas:

- **SDH dan teks untuk tunarungu.** Deskripsi suara dan label pembicara berguna bagi orang yang tidak bisa mendengar audio, tetapi cenderung membingungkan terjemahan mesin. Opsi untuk menghapusnya aktif secara bawaan untuk bahasa yang didukung. Jika kamu mengandalkan deskripsi tersebut, matikan **Hapus teks SDH untuk tuli dan tunarungu** sebelum menerjemahkan.
- **Keluaran dwibahasa.** Menampilkan teks asli dan terjemahan bersamaan membantu pembelajar bahasa dan siapa pun yang ingin mencocokkan terjemahan dengan dialog.
- **Pemeriksaan keterbacaan.** Editor subtitle menandai baris yang terlalu panjang dan kecepatan baca yang terlalu cepat, dengan ambang batas yang berbeda menurut bahasa, karena subtitle yang sulit dibaca juga masalah akses.
- **Tipografi yang tepat.** Tanda baca, spasi, pemenggalan baris, dan penanganan teks dua arah mengikuti kaidah tiap bahasa, yang penting bagi pembaca aksara seperti Arab atau Ibrani.

## Lingkungan yang Didukung

Kami membangun dengan HTML, CSS, JavaScript, dan WAI-ARIA standar, dan menargetkan versi terkini browser utama di desktop dan seluler: Chrome, Edge, Firefox, dan Safari. Teknologi bantu yang mengikuti standar web seharusnya berfungsi, termasuk pembaca layar, perangkat switch, kendali suara, serta zoom browser atau pengaturan ukuran teks.

Beberapa fitur opsional, seperti pengenalan nama di perangkat, bergantung pada kemampuan browser. Alat ini tetap berfungsi penuh tanpa fitur-fitur tersebut.

## Keterbatasan yang Diketahui

Situs ini belum diaudit pihak ketiga, jadi kami tidak mengklaim kesesuaian dengan WCAG. Kami memakai WCAG 2.2 tingkat AA sebagai acuan dan berupaya mencapainya. Berikut area yang kami tahu masih perlu dikerjakan:

- **Mode kontras tinggi.** Kami belum menambahkan gaya khusus untuk mode forced-colors Windows maupun preferensi kontras, sehingga tampilan di mode tersebut bergantung pada browsermu.
- **Komponen pihak ketiga.** Langkah verifikasi manusia disediakan oleh Cloudflare, dan halaman diskusi menyematkan GitHub Discussions lewat giscus. Kami tidak bisa mengendalikan aksesibilitasnya, tetapi senang membantu jika salah satunya menghalangimu. Halaman status layanan adalah situs terpisah dengan keterbatasannya sendiri.
- **Kontribusi komunitas.** Antarmuka dan dokumen ditulis oleh kontributor komunitas, dan kamu dipersilakan ikut membantu memperbaikinya. Lihat [Cara Berkontribusi](../contribute/id.md).
- **Terjemahan mesin.** Hasil bisa mengandung kesalahan, dan waktu atau gaya subtitle asli mungkin tidak cocok di semua pemutar, jadi pemeriksaan singkat sebelum dipakai ada gunanya. Jika kamu menemukan masalah, kami ingin mendengarnya. [Masukan & Saran](../feedback/id.md) menjelaskan caranya.

## Laporkan Hambatan

Jika ada bagian alat ini yang sulit atau mustahil dipakai, tolong beri tahu kami, meski kamu tidak yakin itu termasuk masalah aksesibilitas.

- **Laporan publik:** buka [GitHub issue](https://github.com/MontageSubs/subtitle-translator/issues) dan jelaskan apa yang ingin kamu lakukan, apa yang terjadi, serta browser dan teknologi bantu yang kamu pakai.
- **Pesan pribadi:** hubungi pengelola lewat [Gabung dengan Komunitas](../community/id.md) jika kamu tidak ingin memposting secara publik.
- **Pull request:** perbaikan sangat disambut. Lihat [Cara Berkontribusi](../contribute/id.md).

Proyek ini dijalankan oleh sukarelawan. Kami membaca setiap laporan, dan kami menanggapi masalah aksesibilitas dengan sangat serius. Untuk bug dan ide lainnya, lihat [Masukan & Saran](../feedback/id.md).
