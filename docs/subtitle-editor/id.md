# Panduan Editor Subtitle

Setelah terjemahan selesai, kamu bisa membuka editor subtitle bawaan untuk membaca hasilnya baris demi baris, memperbaiki bagian yang terdengar janggal, dan mengatur di mana tiap baris muncul di layar. Setelah halaman termuat, editor ini bisa dipakai secara luring: penyuntingan terjadi di browser kamu, dan apa pun yang kamu ketik di editor tidak dikirim ke mana-mana.

Panduan ini menelusuri tiap bagian editor, termasuk pintasan papan ketik dan beberapa hal yang tidak bisa dilakukannya.

## Membuka Editor

Pilih **Pratinjau & edit** pada berkas yang sudah selesai. Editor terbuka dalam jendela di atas halaman. Pakai **Perbesar** jika kamu butuh ruang lebih; jendela mengingat ukurannya selama kunjunganmu. **Tutup** menutupnya, dan jika ada perubahan yang belum diterapkan, kamu akan diminta konfirmasi lebih dulu.

Hasil suntinganmu baru masuk ke berkas unduhan setelah kamu memilih **Terapkan perubahan**. Tombol ini tetap nonaktif sampai ada yang berubah. Setelah diterapkan, tab **Asli** dan **Terjemahan** disegarkan, dan keterangan "Diedit" di samping tombol menunjukkan kapan terakhir kali kamu menerapkan.

## Sekilas tentang Tab

Tab di bagian atas jendela adalah **Editor**, **Glosarium**, **Konteks**, **Asli**, **Terjemahan**, dan **Bandingkan**. Editor adalah tempat sebagian besar pekerjaan berlangsung. Tab lainnya dibahas di bagian masing-masing di bawah.

## Membaca Tab Editor

Setiap baris subtitle adalah sebuah kartu. Bagian atas tiap kartu menampilkan nomor baris dan waktunya, misalnya `#12 · 00:01:02,345 → 00:01:04,100`. Di bawahnya ada teks asli, yang hanya bisa dibaca, dan terjemahan, yang bisa kamu sunting. Baris tanpa terjemahan menampilkan teks petunjuk **Terjemahan belum ada**.

Kartu dikelompokkan menjadi adegan, dengan pembatas berlabel **Adegan 1**, **Adegan 2**, dan seterusnya. Ini adalah kelompok adegan yang sama dengan yang dipakai penerjemah untuk menjaga konteks tetap bersama, jadi bisa jadi petunjuk di mana satu percakapan berakhir dan percakapan berikutnya dimulai.

Untuk menyunting, klik teks terjemahan lalu ketik. Menempel selalu memasukkan teks polos. Tekan Enter untuk baris baru, dan tekan Esc atau Ctrl+Enter untuk selesai. Jika kamu mencapai sebuah kartu dengan tombol Tab, tekan Enter untuk mulai menyuntingnya.

## Sorotan dan Penanda

Sebuah jalur berwarna membentang di sisi awal tiap kartu, dan beberapa petunjuk lain memberi tahu apa yang sedang terjadi:

- **Jalur warna aksen:** kamu telah menyunting baris ini sejak terjemahan dibuat.
- **Jalur merah dan rona merah:** baris tidak punya terjemahan, atau teks asli mungkin masih tersisa di dalamnya.
- **Jalur oranye dan rona oranye:** baris terlalu panjang, atau kecepatan bacanya terlalu cepat. Pada sebagian tata letak dwibahasa, peringatan baris panjang memakai rona yang lebih pucat.
- **Rona pucat dengan teks yang cocok ditandai:** baris cocok dengan pencarianmu. Hasil yang sedang dipilih mendapat rona lebih kuat dan jalur aksen.
- **Garis tepi putus-putus:** baris dipilih untuk perubahan massal.
- **Bilah penanda tipis di samping daftar:** peta seluruh berkas. Penanda menunjukkan hasil pencarian dan jenis masalah yang kamu aktifkan, dan mengeklik salah satunya akan melompat ke baris itu.

Merah dan oranye hanya muncul untuk jenis masalah yang kamu aktifkan, seperti dijelaskan berikut.

## Pemeriksaan Masalah

Ketika editor menemukan masalah, sederet tombol muncul di atas daftar, masing-masing dengan jumlahnya: **Terjemahan belum ada**, **Teks asli mungkin masih tersisa**, **Baris terlalu panjang**, dan **Kecepatan baca (CPS)**. CPS artinya karakter per detik, jadi angka yang lebih tinggi memberi penonton waktu baca yang lebih sedikit. Ambang batasnya bergantung pada bahasa tujuan.

Klik sebuah tombol untuk menyorot baris-baris tersebut dan menampilkan nomornya sebagai chip kecil yang bisa diklik untuk melompat ke tiap baris. Klik lagi untuk mematikannya. Suntingan diperiksa ulang saat kamu mengetik, jadi sebuah baris berhenti ditandai begitu kamu memperbaikinya. Jika **Tampilkan yang cocok saja** aktif dan kotak pencarian kosong, mengaktifkan satu jenis masalah akan menyempitkan daftar hingga hanya baris-baris itu.

## Pencarian

Kotak pencarian mencari di teks asli dan terjemahan, tanpa membedakan huruf besar-kecil. Di samping kotak, sebuah tanda panah membuka **Alat pencarian lainnya**: jumlah hasil yang cocok (seperti 3/12), **Tampilkan yang cocok saja**, **Hasil sebelumnya** dan **Hasil berikutnya**, **Urungkan** dan **Ulangi**, serta **Cari & ganti**.

Kamu bisa mencari dengan tiga cara:

- **Teks:** ketik kata atau frasa apa pun. Hasil yang cocok ditandai di dalam kartu.
- **Waktu:** ketik penanda waktu seperti `01:02:03`, `1:02`, atau `90s`, atau rentang seperti `00:10-00:20`. Kamu akan tiba di baris yang tampil pada saat itu, atau yang terdekat.
- **Nomor baris:** ketik `#42` untuk menemukan baris 42.

Dengan **Tampilkan yang cocok saja** nonaktif, setiap baris tetap di tempatnya, hasil yang cocok disorot, dan daftar bergulir ke hasil pertama. Aktifkan, dan daftar menyusut hanya menjadi baris yang cocok. Ini cara termudah untuk menangani sebuah pola, misalnya setiap baris yang memuat not musik. Pilihan ini diingat sampai kamu memuat ulang halaman.

Pakai **Hasil berikutnya** dan **Hasil sebelumnya**, atau pintasan di bawah, untuk menelusuri hasil satu per satu.

## Cari dan Ganti

Pilih **Cari & ganti** atau tekan Ctrl+H untuk menampilkan baris kedua dengan kolom **Ganti dengan**. **Ganti** mengubah hasil yang sedang dipilih, dan **Ganti semua** mengubah setiap hasil yang cocok.

Penggantian hanya menyentuh terjemahan, tidak pernah teks asli, dan membutuhkan teks persis seperti yang kamu ketik, termasuk huruf besar-kecil. Setelah tiap proses, pesan singkat memberi tahu berapa baris yang berubah dan berapa yang dilewati karena hasil yang cocok berada di teks asli. Satu penggantian utuh dihitung sebagai satu langkah untuk urungkan.

## Urungkan dan Ulangi

**Urungkan** dan **Ulangi** menelusuri suntingan, penggantian, dan perubahan posisimu. Semua yang kamu ketik dalam satu kartu selama satu sesi penyuntingan dihitung sebagai satu langkah. Riwayatnya bertahan sampai kamu menutup editor, dan tidak mencakup perubahan di tab Konteks dan Glosarium.

## Pintasan Papan Ketik

Di macOS, pakai Cmd sebagai pengganti Ctrl. Pintasan berfungsi di tab Editor selama editor menjadi jendela paling atas.

| Pintasan | Fungsinya |
| --- | --- |
| Ctrl+F | Memfokuskan kotak pencarian |
| Ctrl+H | Membuka Cari & ganti |
| Enter atau ↓ di kotak pencarian | Ke hasil berikutnya |
| Shift+Enter atau ↑ di kotak pencarian | Ke hasil sebelumnya |
| Ctrl+Z | Urungkan |
| Ctrl+Y atau Ctrl+Shift+Z | Ulangi |
| Enter pada kartu yang terfokus | Mulai menyunting |
| Enter saat menyunting | Menyisipkan baris baru |
| Esc atau Ctrl+Enter saat menyunting | Selesai menyunting |
| Shift+klik pada kartu | Memilih rentang baris |
| Esc | Menutup baris ganti, atau menutup jendela jika baris itu sudah tertutup |

Selama kursor berada di kolom pencarian atau ganti, Ctrl+Z dan Ctrl+Y bekerja pada teks di kolom itu, bukan pada suntingan subtitle-mu.

## Memilih Beberapa Baris

Klik bagian kosong sebuah kartu, jauh dari teksnya, untuk memilihnya. Klik lagi untuk membatalkan pilihan. Tahan Shift lalu klik kartu lain untuk memilih setiap baris di antara keduanya. Baris yang terkunci dilewati.

Pemilihan mengikuti apa yang sedang ditampilkan daftar. Jika kamu mencari dengan **Tampilkan yang cocok saja** aktif, kamu bisa memilih hasil pertama dan terakhir untuk mendapatkan semua baris yang cocok sekaligus.

Pemilihan massal dipakai untuk mengubah posisi banyak baris sekaligus. Lihat bagian berikutnya.

## Mengubah Posisi Subtitle

Setiap kartu punya ikon posisi kecil di sisi akhir kepalanya. Ikon ini disorot ketika baris berbeda dari posisi bawaan. Klik, dan jendela berjudul **Posisi subtitle** terbuka dengan kisi sembilan penempatan, dari kiri atas hingga kanan bawah. Pilih satu dan baris berpindah.

Untuk memindahkan banyak baris bersama-sama, pilih dulu seperti dijelaskan di atas, lalu klik ikon posisi pada baris terpilih mana pun. Jendela kemudian berjudul sesuai jumlah baris, dan pilihanmu berlaku untuk semuanya. Lagu dan teks di layar adalah alasan yang lazim untuk melakukan ini.

Posisi ditulis ke dalam berkas sebagai perataan ASS, pengaturan cue WebVTT, atau tag SRT. Seberapa setia pemutar menghormatinya bervariasi, terutama untuk SRT.

## Kredit "Dukung proyek ini"

Jika **Dukung proyek ini** aktif, sebaris kredit singkat ditambahkan setelah baris subtitle terakhir dan ditampilkan beberapa detik. Di editor, ia muncul sebagai kartu terakhir berlabel **Dibiarkan asli**. Kartu ini tidak bisa disunting atau dipindahkan, dan bukan bagian dari terjemahan. Ia dihasilkan dari sebuah pengaturan, bukan dari subtitle-mu.

Untuk menghapusnya, tutup editor, buka **Hasil** di penerjemah, perluas **Opsi lainnya**, dan matikan **Dukung proyek ini**. Saat berikutnya kamu membuka editor, kartu itu sudah tidak ada. Opsi ini aktif secara bawaan karena menjadi salah satu cara orang menemukan alat ini. [Cara Berkontribusi](../contribute/id.md#support-this-project) menjelaskan gagasannya, dan mengapa kami akan sangat menghargai jika kamu membiarkannya aktif.

## Konteks dan Glosarium

Kedua tab ini memuat pengaturan yang sama dengan yang bisa kamu atur sebelum menerjemahkan. **Glosarium** adalah daftar istilah beserta terjemahan yang kamu inginkan untuk masing-masing. **Konteks** adalah catatan latar singkat, dengan penghitung karakter, yang membantu mesin memahami ceritanya. **Ambil dari riwayat** menyalin catatan dari pekerjaan sebelumnya. Sebagian mesin tidak mendukung konteks, dan dalam hal itu tab terkunci.

Pilih **Terapkan perubahan** untuk menyimpannya. Perubahan berlaku saat berkas ini diterjemahkan berikutnya, dan tidak mengubah baris yang sedang kamu lihat sekarang.

## Asli, Terjemahan, dan Bandingkan

**Asli** menampilkan berkas subtitle sumber sebagai teks, dan **Terjemahan** menampilkan berkas hasil terjemahan persis seperti yang akan diunduh. Keduanya punya tombol **Unduh**. Tab Terjemahan hanya berubah setelah kamu memilih **Terapkan perubahan**.

**Bandingkan** menempatkan kedua berkas berdampingan, sejajar baris demi baris, dengan nama bahasa di bagian bawah. Pengguliran horizontal terhubung di antara kedua sisi. Tab ini hanya-baca, jadi paling cocok untuk pemeriksaan akhir pada berkas yang sebenarnya.

## Keterbatasan

- Teks asli tidak bisa disunting. Hanya terjemahan yang bisa disunting.
- Baris kredit terkunci, seperti dijelaskan di atas.
- Dengan tata letak **Terpisah**, kisi posisi hanya menawarkan penempatan untuk terjemahan, yaitu barisnya sendiri dan baris tengah. Area yang ditempati bahasa lainnya bersifat tetap, jadi kamu tidak bisa mengubah posisi bahasa lainnya. Terpisah juga hanya berlaku untuk keluaran dwibahasa, dan SRT kembali ke Bertumpuk.
- Riwayat urungkan hilang saat kamu menutup editor, dan perubahan Konteks dan Glosarium tidak termasuk di dalamnya.
- Pencarian menurut waktu atau nomor baris memilih baris, tetapi tidak menyorot teks.

## Bahasa dari Kanan ke Kiri

Pada bahasa antarmuka dari kanan ke kiri, seluruh editor tercermin. Tab, alat pencarian, jalur di setiap kartu, dan ikon posisi saling bertukar sisi, dan ikon urungkan serta ulangi berbalik arah. Itulah sebabnya panduan ini membahas awal dan akhir, bukan kiri dan kanan. Teks subtitle di setiap kartu mengikuti arah bahasanya sendiri.

## Melaporkan Masalah

Tautan **Cara penggunaan** di bagian bawah jendela editor membawamu ke halaman ini. Jika ada bagian editor yang tidak berperilaku seperti dijelaskan di sini, kami ingin mendengarnya, dan [Masukan & Saran](../feedback/id.md) menjelaskan cara mengirim laporan.

Akan sangat membantu jika kamu menyertakan nomor baris (seperti `#12`), apa yang kamu lakukan tepat sebelumnya, dan nomor versi yang ditampilkan di bagian bawah halaman. Untuk sisi akses dan papan ketik editor, lihat [Pernyataan Aksesibilitas](../accessibility/id.md).
