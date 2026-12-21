# Penyata Kebolehcapaian

Penterjemah Sari Kata Montage wujud supaya lebih ramai dapat menikmati filem dan drama dalam bahasa yang difahami. Itu hanya tercapai jika alat ini sendiri boleh digunakan seramai mungkin orang. Halaman ini menerangkan apa yang telah kami lakukan, apa yang masih belum, dan cara memberitahu kami tentang sebarang halangan.

## Komitmen Kami

Kami mahu alat ini berfungsi untuk semua, apa pun peranti yang digunakan dan bagaimana pun cara berinteraksi dengan halaman. Termasuk mereka yang menggunakan papan kekunci, pembaca skrin, perlukan teks lebih besar atau gerakan dikurangkan, membaca bahasa kanan ke kiri, atau hanya ada peranti dan sambungan yang sederhana.

Idea yang sama membentuk seluruh projek: tanpa daftar, tanpa iklan dan tanpa bayaran, supaya wang atau akaun tidak menjadi tembok antara seseorang dengan sari kata. Sari kata itu sendiri teknologi kebolehcapaian. Ia membantu mereka yang tidak dapat mendengar audio, yang tidak bertutur bahasa asal, dan yang lebih mudah mengikuti dialog dalam bentuk teks.

Bagi kami, masalah kebolehcapaian ialah pepijat yang mesti dibaiki, bukan permintaan ciri.

## Apa yang Kami Buat

- **Kendalian papan kekunci.** Penterjemah, editor sari kata (**Pratonton & sunting**) dan dokumentasi direka untuk dikendalikan dengan papan kekunci. Penunjuk fokus disediakan; dialog mengekalkan fokus di dalamnya, menyembunyikan halaman belakang daripada teknologi bantuan dan memulangkan fokus ke tempat asal apabila ditutup.
- **Pautan langkau.** Pautan “Langkau ke kandungan utama” ialah perhentian pertama pada setiap halaman.
- **Semantik dan ARIA.** Halaman menggunakan mercu tanda dan tajuk yang betul. Kawalan tersuai mengikut pola piawai: pemilih bahasa sebagai combobox dan listbox, kumpulan pilihan sebagai kumpulan radio, bahagian sebagai senarai tab yang menyokong kekunci anak panah, Home dan End, dan kemajuan sebagai bar kemajuan.
- **Pengumuman.** Perubahan tanpa memuat semula halaman, seperti bahasa sumber yang dikesan atau pertukaran automatik bahasa sasaran, diumumkan melalui live region.
- **Pintasan editor.** Dalam editor sari kata, Ctrl atau Cmd dengan F membuka carian, dengan H membuka cari dan ganti, dan dengan Z serta Y membuat asal dan membuat semula. Senarai penuh ada dalam [Panduan Editor Sari Kata](../subtitle-editor/ms.md).
- **Paparan teks penuh.** Tab Asal, Terjemahan dan Bandingkan memaparkan setiap baris sepenuhnya, jadi pembaca skrin boleh membaca seluruh fail dari atas ke bawah.
- **Teks biasa yang boleh dipilih.** Kebanyakan antara muka ialah teks biasa yang mudah dipilih, disalin dan dibaca kuat. Dokumentasi dan halaman maklumat dipraterbitkan dan turut berfungsi tanpa JavaScript. Penterjemah pula memerlukan JavaScript dan akan memaklumkannya jika tiada.
- **Bahasa antara muka.** Antara muka tersedia dalam banyak bahasa dan senarainya terus bertambah. Setiap halaman menetapkan bahasa serta arah teksnya, dan reka letak menggunakan gaya peka arah supaya bahasa kanan ke kiri seperti Arab, Parsi, Ibrani dan Urdu dicerminkan dengan betul.
- **Gerakan dan warna.** Animasi dikurangkan apabila sistem anda memintanya, dan rupa cerah atau gelap mengikut tetapan sistem.
- **Ralat yang jelas.** Masalah pada fail atau terjemahan diterangkan dalam bahasa mudah di sebelah puncanya, berserta cadangan langkah seterusnya.

## Sari Kata sebagai Kebolehcapaian

Alat ini dibina di sekitar kerja sari kata, dan beberapa pilihan penting khususnya untuk kebolehcapaian:

- **Kapsyen SDH dan kurang pendengaran.** Penerangan bunyi dan label penutur berguna kepada mereka yang tidak dapat mendengar, tetapi cenderung mengelirukan terjemahan mesin. Pilihan membuangnya dihidupkan secara lalai bagi bahasa yang disokong. Jika anda bergantung pada penerangan itu, matikan **Buang kapsyen SDH / untuk kurang pendengaran** sebelum menterjemah.
- **Output dwibahasa.** Memaparkan teks asal bersama terjemahan membantu pelajar bahasa dan sesiapa yang mahu menyemak terjemahan dengan dialog.
- **Semakan kebolehbacaan.** Editor menandakan baris terlalu panjang dan bacaan terlalu laju dengan ambang berbeza mengikut bahasa, kerana sari kata yang sukar dibaca juga satu halangan.
- **Tipografi yang betul.** Tanda baca, jarak, pemecahan baris dan teks dwiarah mengikut adab setiap bahasa, penting bagi pembaca tulisan seperti Jawi, Arab atau Ibrani.

## Persekitaran yang Disokong

Kami membina dengan HTML, CSS, JavaScript dan WAI-ARIA piawai, dan menyasarkan versi terkini penyemak imbas utama pada komputer dan telefon: Chrome, Edge, Firefox dan Safari. Teknologi bantuan yang mematuhi piawaian web sepatutnya berfungsi, termasuk pembaca skrin, peranti suis, kawalan suara serta zum atau saiz teks penyemak imbas.

Sesetengah ciri pilihan, seperti pengecaman nama pada peranti, bergantung pada keupayaan penyemak imbas. Alat ini berfungsi sepenuhnya tanpanya.

## Had yang Diketahui

Laman ini belum diaudit oleh pihak ketiga, jadi kami tidak mendakwa mematuhi WCAG. WCAG 2.2 tahap AA menjadi rujukan dan sasaran kami. Inilah bahagian yang kami tahu masih perlu diusahakan:

- **Mod kontras tinggi.** Gaya khusus untuk mod forced-colors Windows atau keutamaan kontras belum ditambah, jadi rupanya dalam mod itu bergantung pada penyemak imbas anda.
- **Komponen pihak ketiga.** Pengesahan manusia disediakan oleh Cloudflare, dan halaman perbincangan membenamkan GitHub Discussions melalui giscus. Kebolehcapaiannya di luar kawalan kami, tetapi kami sedia membantu jika ia menghalang anda. Halaman status perkhidmatan ialah laman berasingan dengan hadnya sendiri.
- **Sumbangan komuniti.** Antara muka dan dokumen ditulis oleh penyumbang komuniti, dan anda dialu-alukan turut membantu menambah baiknya. Lihat [Cara Menyumbang](../contribute/ms.md).
- **Terjemahan mesin.** Output boleh mengandungi kesilapan, dan timing atau gaya asal mungkin tidak sesuai dengan setiap pemain video, jadi berbaloi disemak sekilas sebelum digunakan. Kalau ternampak masalah, beritahu kami. [Maklum Balas & Cadangan](../feedback/ms.md) menerangkan caranya.

## Laporkan Halangan

Jika ada bahagian alat ini yang sukar atau mustahil digunakan, beritahu kami, walaupun anda tidak pasti ia dikira isu kebolehcapaian.

- **Laporan awam:** buka [GitHub issue](https://github.com/MontageSubs/subtitle-translator/issues) dan ceritakan apa yang cuba dibuat, apa yang berlaku, serta penyemak imbas dan teknologi bantuan yang digunakan.
- **Mesej peribadi:** hubungi penyelenggara melalui [Sertai komuniti kami](../community/ms.md) jika tidak mahu menyiarkannya.
- **Pull request:** pembaikan amat dialu-alukan. Lihat [Cara Menyumbang](../contribute/ms.md).

Projek ini dikendalikan sukarelawan. Setiap laporan kami baca, dan isu kebolehcapaian kami pandang amat serius. Untuk pepijat dan idea lain, lihat [Maklum Balas & Cadangan](../feedback/ms.md).
