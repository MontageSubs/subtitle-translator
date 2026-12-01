# Tidak Bisa Mengakses Layanan? Mungkin Filter DNS-mu

Backend Penerjemah Subtitle Montage berjalan di Cloudflare Workers. Kami memakai domain tingkat kedua gratis `sub.qzz.io` sebagai pintu masuk layanan, dan aturan firewall pada domain itu melindunginya dari penyalahgunaan. Kami memilih domain gratis karena ingin menekan biaya serendah mungkin, agar proyek nirlaba ini bisa terus berjalan selama mungkin.

Beberapa filter DNS, seperti daftar yang dilanggan AdGuard atau Pi-hole, misalnya "HaGeZi's Badware Hoster Blocklist", menganggap `qzz.io` sebagai domain berisiko. Itu bisa dimaklumi: siapa pun bisa mendaftarkan subdomain di sana, dan sebagian orang mungkin menaruh konten berbahaya di subdomain mereka. Kami tidak menyimpan hal semacam itu, dan kode sumber kami terbuka untuk diperiksa siapa pun.

## Kalau kamu diarahkan ke sini

Kemungkinan besar kamu diarahkan ke halaman ini karena DNS-mu memblokir `sub.qzz.io`, domain yang kami pakai untuk melayanimu. Jika bisa, tolong tambahkan `sub.qzz.io` ke daftar izin. Kamu tidak perlu membuka blokir seluruh `qzz.io`: kami tidak memakai subdomain milik siapa pun, dan kami tidak bisa berbicara atas nama apa yang dihosting orang lain di sana.

## Kalau kamu tidak memakai filter DNS

Penyedia jaringanmu atau bagian lain dari koneksimu mungkin sedang memblokirnya. Silakan [gabung dengan komunitas](../community/id.md) dan ceritakan apa yang kamu alami. Anggota komunitas dengan senang hati membantu mencari tahu apa yang terjadi, dan laporanmu juga membantu kami memahami seberapa luas masalah ini.

Kami mohon maaf atas ketidaknyamanannya, dan terima kasih atas kesabaranmu.
