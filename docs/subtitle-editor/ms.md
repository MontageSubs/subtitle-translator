# Panduan Editor Sari Kata

Selepas terjemahan siap, anda boleh membuka editor sari kata terbina dalam untuk membaca hasilnya baris demi baris, membetulkan yang janggal dan melaraskan kedudukan setiap baris pada skrin. Sebaik halaman dimuatkan, ia berfungsi luar talian: suntingan berlaku dalam penyemak imbas anda, dan apa yang ditaip dalam editor tidak dihantar ke mana-mana.

Panduan ini membawa anda meneliti setiap bahagian editor, termasuk pintasan papan kekunci dan beberapa perkara yang ia tidak buat.

## Membuka Editor

Pilih **Pratonton & sunting** pada fail yang sudah siap. Editor dibuka dalam tetingkap di atas halaman. Guna **Maksimumkan** kalau mahu ruang lebih; saiz tetingkap diingat sepanjang lawatan anda. **Tutup** menutupnya, dan jika ada perubahan yang belum digunakan, anda akan diminta mengesahkan dahulu.

Suntingan hanya masuk ke fail muat turun selepas anda memilih **Guna perubahan**. Butang itu tidak aktif selagi tiada apa berubah. Selepas digunakan, tab **Asal** dan **Terjemahan** disegarkan, dan nota “Disunting” di sebelah butang menunjukkan bila kali terakhir.

## Sekilas tentang Tab

Tab di bahagian atas tetingkap ialah **Editor**, **Glosari**, **Konteks**, **Asal**, **Terjemahan** dan **Bandingkan**. Kebanyakan kerja dibuat dalam Editor. Yang lain diterangkan dalam bahagian masing-masing di bawah.

## Membaca Tab Editor

Setiap baris sari kata ialah satu kad. Bahagian atas kad memaparkan nombor baris dan timingnya, contohnya `#12 · 00:01:02,345 → 00:01:04,100`. Di bawahnya ada teks asal (baca sahaja) dan terjemahan yang boleh disunting. Baris tanpa terjemahan memaparkan **Terjemahan tiada**.

Kad dikumpulkan mengikut babak, dengan pembahagi berlabel **Babak 1**, **Babak 2** dan seterusnya. Inilah kumpulan babak yang sama digunakan penterjemah untuk menjaga konteks, jadi ia panduan yang baik tentang di mana satu perbualan tamat dan yang seterusnya bermula.

Untuk menyunting, klik teks terjemahan dan taip. Teks yang ditampal sentiasa masuk sebagai teks biasa. Tekan Enter untuk baris baharu, dan Esc atau Ctrl+Enter untuk selesai. Jika sampai ke kad dengan kekunci Tab, tekan Enter untuk mula menyunting.

## Serlahan dan Penanda

Satu jalur berwarna terdapat di tepi permulaan setiap kad, berserta beberapa petunjuk lain:

- **Jalur warna aksen:** anda telah menyunting baris ini sejak terjemahan dihasilkan.
- **Jalur dan rona merah:** terjemahan tiada, atau teks asal mungkin masih tertinggal.
- **Jalur dan rona jingga:** baris terlalu panjang, atau terlalu laju untuk dibaca. Dalam sesetengah reka letak dwibahasa, amaran baris panjang menggunakan rona lebih pudar.
- **Rona pudar dengan teks sepadan ditandakan:** baris sepadan dengan carian anda. Padanan semasa mendapat rona lebih pekat dan jalur aksen.
- **Garis putus-putus:** baris dipilih untuk perubahan berkelompok.
- **Bar penanda nipis di sisi senarai:** peta seluruh fail. Penanda menunjukkan padanan carian dan jenis isu yang dihidupkan; klik untuk melompat ke baris itu.

Merah dan jingga hanya muncul bagi jenis isu yang anda hidupkan, seperti diterangkan berikut.

## Semakan Isu

Apabila editor menemui masalah, sederet butang muncul di atas senarai, masing-masing dengan bilangan: **Terjemahan tiada**, **Teks asal mungkin masih ada**, **Baris terlalu panjang** dan **Kelajuan membaca (CPS)**. CPS bermaksud aksara sesaat, jadi makin tinggi nombornya, makin singkat masa penonton untuk membaca. Ambangnya bergantung pada bahasa sasaran.

Klik satu butang untuk menyerlahkan baris berkenaan dan memaparkan nombornya sebagai cip kecil yang boleh diklik untuk melompat ke situ. Klik sekali lagi untuk mematikannya. Semakan berjalan semasa anda menaip, jadi tanda hilang sebaik baris dibetulkan. Jika **Papar padanan sahaja** hidup dan kotak carian kosong, menghidupkan satu jenis isu akan mengecilkan senarai kepada baris itu sahaja.

## Carian

Kotak carian meneliti teks asal dan terjemahan tanpa membezakan huruf besar kecil. Di sebelahnya, anak panah membuka **Lagi alat carian**: bilangan padanan (seperti 3/12), **Papar padanan sahaja**, **Padanan sebelumnya** dan **Padanan seterusnya**, **Buat asal** dan **Buat semula**, serta **Cari & ganti**.

Ada tiga cara mencari:

- **Teks:** taip perkataan atau frasa. Padanan ditandakan di dalam kad.
- **Masa:** taip cap masa seperti `01:02:03`, `1:02` atau `90s`, atau julat seperti `00:10-00:20`. Anda akan dibawa ke baris yang terpapar pada saat itu, atau yang paling hampir.
- **Nombor baris:** taip `#42` untuk mencari baris 42.

Apabila **Papar padanan sahaja** mati, semua baris kekal di tempatnya, padanan diserlahkan dan senarai menatal ke padanan pertama. Hidupkannya, dan hanya baris sepadan yang tinggal. Inilah cara paling mudah mengurus sesuatu pola, contohnya semua baris yang ada not muzik. Pilihan ini diingat sehingga halaman dimuat semula.

Guna **Padanan seterusnya** dan **Padanan sebelumnya**, atau pintasan di bawah, untuk bergerak antara hasil.

## Cari dan Ganti

Pilih **Cari & ganti** atau tekan Ctrl+H untuk memaparkan baris kedua dengan ruangan **Ganti dengan**. **Ganti** mengubah padanan semasa, dan **Ganti semua** mengubah kesemuanya.

Penggantian hanya menyentuh terjemahan, tidak sekali-kali teks asal, dan teksnya mesti tepat seperti ditaip, termasuk huruf besar kecil. Selepas setiap kali, mesej ringkas memberitahu berapa baris berubah dan berapa dilangkau kerana padanannya ada pada teks asal. Satu penggantian keseluruhan dikira satu langkah untuk dibuat asal.

## Buat Asal dan Buat Semula

**Buat asal** dan **Buat semula** bergerak melalui suntingan, penggantian dan perubahan kedudukan anda. Semua yang ditaip dalam satu kad sepanjang satu sesi suntingan dikira satu langkah. Sejarahnya bertahan sehingga editor ditutup, dan tidak merangkumi perubahan dalam tab Konteks dan Glosari.

## Pintasan Papan Kekunci

Di macOS, guna Cmd sebagai ganti Ctrl. Pintasan berfungsi pada tab Editor selagi editor ialah tetingkap paling atas.

| Pintasan | Fungsi |
| --- | --- |
| Ctrl+F | Fokus pada kotak carian |
| Ctrl+H | Buka Cari & ganti |
| Enter atau ↓ dalam kotak carian | Ke padanan seterusnya |
| Shift+Enter atau ↑ dalam kotak carian | Ke padanan sebelumnya |
| Ctrl+Z | Buat asal |
| Ctrl+Y atau Ctrl+Shift+Z | Buat semula |
| Enter pada kad yang difokus | Mula menyunting |
| Enter semasa menyunting | Masukkan baris baharu |
| Esc atau Ctrl+Enter semasa menyunting | Selesai menyunting |
| Shift+klik pada kad | Pilih julat baris |
| Esc | Tutup baris ganti, atau tutup tetingkap jika baris itu sudah tertutup |

Selagi kursor berada dalam ruangan carian atau ganti, Ctrl+Z dan Ctrl+Y bertindak pada teks dalam ruangan itu, bukan pada suntingan sari kata.

## Memilih Beberapa Baris

Klik bahagian kosong pada kad, jauh daripada teksnya, untuk memilihnya. Klik lagi untuk nyahpilih. Tahan Shift dan klik kad lain untuk memilih semua baris antara keduanya. Baris berkunci dilangkau.

Pilihan mengikut apa yang dipaparkan senarai. Jika anda mencari dengan **Papar padanan sahaja** hidup, pilih padanan pertama dan terakhir, dan semua baris sepadan terpilih sekali gus.

Pilihan berkelompok digunakan untuk mengubah kedudukan banyak baris serentak. Lihat bahagian seterusnya.

## Mengubah Kedudukan Sari Kata

Setiap kad ada ikon kedudukan kecil di hujung pengepalanya. Ikon itu diserlahkan apabila kedudukan baris berbeza daripada lalai. Klik, dan tetingkap bertajuk **Kedudukan sari kata** terbuka dengan grid sembilan tempat, dari kiri atas hingga kanan bawah. Pilih satu, dan baris itu berpindah.

Untuk memindahkan banyak baris sekali gus, pilih dahulu seperti di atas, kemudian klik ikon kedudukan pada mana-mana baris terpilih. Tajuk tetingkap akan menyebut bilangan baris, dan pilihan anda dikenakan pada semuanya. Lagu dan teks pada skrin ialah sebab biasa berbuat begini.

Kedudukan ditulis ke dalam fail sebagai penjajaran ASS, tetapan cue WebVTT atau tag SRT. Sejauh mana pemain video mematuhinya berbeza-beza, terutamanya bagi SRT.

## Kredit “Sokong projek ini”

Jika **Sokong projek ini** hidup, satu kredit pendek ditambah selepas baris terakhir dan dipaparkan beberapa saat. Dalam editor, ia muncul sebagai kad terakhir berlabel **Asal dikekalkan**. Ia tidak boleh disunting atau dipindahkan, dan bukan sebahagian daripada terjemahan. Ia dijana daripada tetapan, bukan daripada sari kata anda.

Untuk membuangnya, tutup editor, buka **Output** dalam penterjemah, kembangkan **Lagi pilihan**, dan matikan **Sokong projek ini**. Kali berikutnya editor dibuka, kad itu sudah tiada. Ia hidup secara lalai kerana inilah salah satu cara orang menemui alat ini. [Cara Menyumbang](../contribute/ms.md#support-this-project) menerangkan ideanya, dan kenapa kami amat menghargai jika anda membiarkannya hidup.

## Konteks dan Glosari

Dua tab ini memuatkan tetapan yang sama seperti sebelum menterjemah. **Glosari** ialah senarai istilah berserta terjemahan yang anda mahu bagi setiap satu. **Konteks** ialah nota latar ringkas, dengan pembilang aksara, yang membantu enjin memahami cerita. **Import daripada sejarah** menyalin nota daripada kerja terdahulu. Sesetengah enjin tidak menyokong konteks, dan dalam kes itu tabnya dikunci.

Pilih **Guna perubahan** untuk menyimpannya. Ia berkuat kuasa apabila fail ini diterjemah lagi, dan tidak mengubah baris yang anda lihat sekarang.

## Asal, Terjemahan dan Bandingkan

**Asal** memaparkan fail sari kata sumber sebagai teks, dan **Terjemahan** memaparkan fail terjemahan tepat seperti yang akan dimuat turun. Kedua-duanya ada butang **Muat turun**. Tab Terjemahan hanya berubah selepas anda memilih **Guna perubahan**.

**Bandingkan** meletakkan kedua-dua fail sebelah-menyebelah, sejajar baris demi baris, dengan nama bahasa di bahagian bawah. Tatalan mendatar kedua-dua belah bergerak serentak. Ia baca sahaja, jadi paling sesuai untuk semakan akhir pada fail sebenar.

## Had

- Teks asal tidak boleh disunting. Hanya terjemahan boleh diubah.
- Baris kredit dikunci, seperti diterangkan di atas.
- Dengan reka letak **Berasingan**, grid kedudukan hanya menawarkan tempat untuk terjemahan, iaitu barisnya sendiri dan baris tengah. Kawasan bahasa satu lagi adalah tetap, jadi kedudukannya tidak boleh diubah. Reka letak ini juga hanya untuk output dwibahasa, dan SRT akan kembali kepada Bergabung.
- Sejarah buat asal hilang apabila editor ditutup, dan perubahan Konteks serta Glosari tidak termasuk di dalamnya.
- Carian mengikut masa atau nombor baris memilih baris, tetapi tidak menyerlahkan teks.

## Bahasa Kanan ke Kiri

Dalam bahasa antara muka kanan ke kiri, seluruh editor dicerminkan. Tab, alat carian, jalur pada kad dan ikon kedudukan bertukar sisi, dan ikon buat asal serta buat semula terbalik arahnya. Sebab itu panduan ini menyebut permulaan dan hujung, bukan kiri dan kanan. Teks sari kata dalam setiap kad mengikut arah bahasanya sendiri.

## Melaporkan Masalah

Pautan **Cara guna** di bahagian bawah tetingkap editor membawa anda ke halaman ini. Jika ada yang tidak berkelakuan seperti diterangkan, kami mahu tahu, dan [Maklum Balas & Cadangan](../feedback/ms.md) menerangkan cara menghantar laporan.

Sangat membantu jika anda sertakan nombor baris (seperti `#12`), apa yang dibuat sejurus sebelum itu, dan nombor versi di bahagian bawah halaman. Untuk aspek kebolehcapaian dan papan kekunci editor, lihat [Penyata Kebolehcapaian](../accessibility/ms.md).
