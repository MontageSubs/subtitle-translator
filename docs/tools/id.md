# Alat

Sebagian besar alat yang kami buat lahir dari pekerjaan subtitle kami sendiri. Kalau ada langkah yang bikin repot, kami cari cara supaya lebih mudah. Kadang hasilnya cuma skrip kecil, kadang tumbuh jadi alat yang layak pakai.

Penerjemah Subtitle Montage pun berawal begitu: beberapa skrip Python yang kami pakai untuk menyiapkan pratinjau terjemahan selagi tim masih menerjemahkan secara manual. Lama-lama ia tumbuh jadi sesuatu yang bisa dipakai orang lain juga. Alat-alat di bawah ini kami bagikan dengan alasan yang sama: kalau bisa meringankan pekerjaanmu walau sedikit, itu sudah cukup berharga.

---

## Sekilas

| Alat | Fungsi | Tautan |
| :--- | :--- | :--- |
| **Konverter SVG ke ASS** | Mengubah grafik SVG menjadi perintah gambar ASS | [Buka alat](https://subs.js.org/svg-to-ass/) |
| **Konverter ASS ke SVG** | Mengubah perintah gambar ASS kembali menjadi SVG yang bisa diedit | [Buka alat](https://subs.js.org/ass-to-svg/) |
| **Subset & Penyematan Font ASS** | Menyematkan font dan memperkecil ukuran berkas subtitle | [Buka alat](https://subs.js.org/ass-subset/) |

## Detail Tiap Alat

### Konverter SVG ke Perintah Gambar ASS

Perintah gambar ASS memungkinkan kamu membuat grafik langsung di dalam subtitle, tapi memakainya sama sekali tidak nyaman. Siapa pun yang pernah memindahkan desain dari Illustrator atau Inkscape ke berkas ASS pasti pernah mengalaminya: SVG dan ASS menggambarkan bentuk dengan cara yang benar-benar berbeda.

Alat ini mengubah grafik SVG menjadi perintah gambar ASS, jadi kamu bisa menggambar di editor vektor favoritmu lalu langsung membawa desainnya ke subtitle. Semuanya berjalan di browser, sehingga berkasmu tidak pernah keluar dari perangkat.

**Kontributor:** NickCollect, Meow P

**Tautan:** [Alat daring](https://subs.js.org/svg-to-ass/) · [Kode sumber](https://github.com/MontageSubs/svg-to-ass)

### Konverter Perintah Gambar ASS ke SVG

Kadang kamu perlu membuka kembali typesetting lama atau memperbaiki cepat sebuah grafik yang terkubur dalam subtitle yang sudah ada. Daripada menggambar ulang dari nol, pakai alat ini untuk mengubah perintah gambar ASS kembali menjadi SVG yang bisa diedit.

Buka hasilnya di editor vektor pilihanmu lalu lanjutkan dari titik terakhir. Konversi berjalan sepenuhnya di browser, tanpa unggah apa pun.

**Kontributor:** NickCollect

**Tautan:** [Alat daring](https://subs.js.org/ass-to-svg/) · [Kode sumber](https://github.com/MontageSubs/ass-to-svg)

### Alat Subset & Penyematan Font untuk ASS

Font punya peran besar dalam karakter sebuah fansub. Tapi perangkat penonton belum tentu punya font yang sama, dan tanpa font itu typesetting yang digarap susah payah bisa berantakan. ASS memang mendukung penyematan font, tetapi menyematkan seluruh berkas font membuat subtitle jadi berat tanpa perlu.

Alat ini memungkinkan kamu menyematkan font ke dalam subtitle dan hanya menyimpan karakter yang benar-benar dipakai. Alat ini juga bisa mengubah perintah gambar ASS menjadi font, sehingga berkas lebih ringan tanpa mengubah tampilan. Semua pemrosesan terjadi di browser, jadi berkas subtitle dan fontmu tidak pernah diunggah ke server.

**Kontributor:** Meow P, NickCollect, JULIANLEEEEE

**Tautan:** [Alat daring](https://subs.js.org/ass-subset/) · [Kode sumber](https://github.com/MontageSubs/ass-subset/)

---

## Lebih Banyak dari MontageSubs

Karya kami yang lain bisa kamu lihat di [GitHub](https://github.com/orgs/MontageSubs/repositories) dan [situs resmi](https://subs.js.org/), termasuk alat dan proyek lain yang sedang kami kerjakan.

Kalau kamu punya ide, menemukan bug, atau ingin ikut membantu, kami senang mendengarnya. Kami selalu senang berbagi apa yang sudah kami pelajari dan membuat hal-hal yang membuat pekerjaan subtitle sedikit lebih ringan bagi semua orang.

**Selamat membuat subtitle! ❤️**
