# Panduan Pengungkapan Keamanan

Penerjemah Subtitle Montage adalah layanan publik yang dirancang agar bisa diakses tanpa pendaftaran atau login, dengan privasi sebagai inti. Karena siapa pun bisa memakainya, sumber daya yang menjadi sandarannya harus dilindungi agar tetap tersedia secara adil bagi semua orang. Kami melakukannya dengan perlindungan penyalahgunaan buatan kami sendiri, yang menerapkan pemeriksaan secara berjenjang, dan kami menganggap keamanannya serius.

Kami menghargai setiap orang yang meluangkan waktu untuk menemukan potensi kerentanan dan melaporkannya dengan bertanggung jawab. Upayamu membantu kami menjaga layanan tetap aman dan andal bagi seluruh komunitas.

Panduan ini menjelaskan jenis masalah apa yang perlu dilaporkan, cara mengungkapkannya secara pribadi, dan apa yang bisa kamu harapkan setelah laporan dikirim.

## Apa yang Termasuk Masalah Keamanan

Masalah keamanan adalah kerentanan yang bisa menempatkan pengguna atau layanan dalam risiko. Kelemahan pada perlindungan penyalahgunaan sangat menarik bagi kami, sebab perlindungan itu menjaga sumber daya yang dipakai bersama. Contohnya:

- Memperoleh akses tidak sah ke sistem internal.
- Menembus atau melemahkan pembatasan laju atau perlindungan penyalahgunaan, misalnya untuk memakai layanan melebihi bagian yang wajar.
- Menyebabkan pengguna yang sah terkena pembatasan secara keliru.
- Memakai permintaan kecil untuk menghabiskan sumber daya bersama secara tidak proporsional.
- Menyisipkan skrip atau konten berbahaya lain ke dalam halaman, pratinjau subtitle, atau hasil terjemahan (misalnya lewat cross-site scripting).
- Membocorkan informasi sensitif, seperti kunci API atau token akses.
- Mengeksploitasi cacat logika yang bisa berakibat serius pada keamanan.

Tidak yakin apakah sesuatu termasuk? Lebih baik kami tahu. Gunakan saja kanal pelaporan pribadi yang dijelaskan di bawah.

## Cara Melaporkan Kerentanan Secara Pribadi

Mohon jangan mengungkapkan masalah keamanan lewat GitHub Issues, GitHub Discussions, atau kanal obrolan publik. Laporan publik bisa menempatkan pengguna dan layanan dalam risiko sebelum perbaikan tersedia.

Sebagai gantinya, [bergabunglah dengan komunitas](../community/id.md) kami dan hubungi pengelola inti atau administrator komunitas lewat pesan pribadi. Ini cara tercepat untuk menghubungi kami. Kamu tidak perlu langsung membagikan semua detail. Pesan singkat yang memberi tahu bahwa kamu punya kekhawatiran keamanan sudah cukup untuk memulai percakapan. Setelah mereka memastikan bisa membahasnya secara pribadi, kamu bisa mengirim laporan lengkap.

Jika obrolan bukan pilihan bagimu, atau kamu lebih suka GitHub, kamu juga bisa memakai [pelaporan kerentanan privat](https://github.com/MontageSubs/subtitle-translator/security/advisories/new). Mohon kirim juga pesan singkat di obrolan agar kami lebih cepat menyadarinya.

## Apa yang Perlu Disertakan dalam Laporan

Untuk membantu kami memahami dan menyelidiki masalah, sertakan sebanyak mungkin hal berikut:

- **Deskripsi masalah:** Apa yang kamu temukan, dan mengapa kamu yakin hal itu menimbulkan risiko keamanan?
- **Langkah untuk mereproduksi:** Sertakan langkah yang jelas beserta contoh yang relevan. Jika dibutuhkan berkas subtitle atau permintaan, mohon pakai konten buatanmu sendiri, bukan milik orang lain.
- **Versi dan lingkungan yang terdampak:** Kamu bisa melihat versi saat ini dengan mengeklik nomor versi di bagian bawah aplikasi. Jika memungkinkan, sertakan juga browser beserta versinya.
- **Potensi dampak:** Apa yang bisa dilakukan penyerang dengan mengeksploitasi masalah ini?
- **Preferensi pencantuman nama:** Beri tahu kami bagaimana kamu ingin dicantumkan, atau jika kamu lebih suka tetap anonim.

Tidak perlu khawatir kalau tidak bisa memberikan semua detail. Apa pun yang bisa kamu bagikan akan membantu penyelidikan kami.

## Apa yang Terjadi Setelah Kamu Melapor

Sebagai proyek yang dirawat komunitas, kami tidak bisa menjamin waktu respons yang pasti. Kami akan berusaha sebaik mungkin mengakui laporanmu, menyelidiki masalahnya, dan mengerjakan perbaikan secepat mungkin.

Begitu perbaikan siap, kami akan merilisnya dan memberi tahu kamu. Kami mungkin juga menghubungimu jika butuh informasi tambahan atau penjelasan di tengah proses.

Sementara itu, mohon rahasiakan kerentanan dan detail apa pun yang bisa mengidentifikasi atau mereproduksinya sampai perbaikan dirilis.

## Pengungkapan dan Pencantuman Nama

Setelah perbaikan tersedia, kami mungkin menerbitkan deskripsi singkat tentang kerentanan dan cara penanganannya.

Jika kamu ingin dicantumkan, kami senang mengakui kontribusimu dalam pengungkapan itu. Kami hanya melakukannya dengan izinmu, dan tidak akan pernah menerbitkan informasi pribadimu tanpa persetujuan. Pencantuman juga bisa berupa tempat di halaman [Ucapan Terima Kasih](../acknowledgements/id.md) kami, sekali lagi hanya jika kamu menginginkannya.

## Pedoman Pengujian

Mohon batasi pengujianmu pada hal yang diperlukan untuk memverifikasi masalah. Kami meminta kamu menghindari tindakan apa pun yang dapat memengaruhi pengguna lain atau stabilitas layanan.

Secara khusus, mohon jangan:

- Menjalankan pemindaian otomatis atau mengirim permintaan dalam jumlah besar ke layanan, karena bisa menghabiskan sumber daya bersama. Jika pengujian perlindungan penyalahgunaan tampaknya membutuhkan volume, jelaskan pendekatanmu dan tanyakan dulu kepada kami.
- Mengganggu layanan atau menghalangi pengguna lain memakainya.
- Menggunakan rekayasa sosial terhadap pengelola atau anggota komunitas lain.

Jika kamu ragu apakah suatu pengujian pantas dilakukan, tanyakan dulu kepada kami secara pribadi sebelum melanjutkan.

## Versi yang Didukung

Perbaikan keamanan dirilis untuk versi terbaru aplikasi web dan layanan. Kami tidak merawat versi lama secara aktif, jadi pastikan kamu memakai versi terbaru dan periksa apakah masalahnya masih ada sebelum mengirim laporan.

## Di Luar Cakupan

Hal-hal berikut berada di luar cakupan proses pengungkapan ini:

- Kerentanan pada layanan pihak ketiga yang menjadi sandaran kami, termasuk penyedia hosting, mesin terjemahan, dan platform komunitas. Laporkan masalah ini langsung kepada penyedia yang bersangkutan.
- Temuan alat otomatis yang tidak menunjukkan masalah keamanan yang dapat direproduksi atau dampak yang berarti.
- Serangan denial-of-service dan serangan bervolume tinggi lainnya sebagai demikian. Kelemahan pada perlindungan kami yang tersingkap oleh serangan semacam itu tetap termasuk dalam cakupan.
- Rekayasa sosial dan serangan fisik.

---

## Terima Kasih

Keamanan adalah tanggung jawab bersama, dan kami tidak bisa melakukannya tanpa orang-orang yang cukup peduli untuk membantu.

Entah kamu menemukan kerentanan, membantu kami menyelidiki masalah, atau sekadar meluangkan waktu melaporkan sesuatu yang tampak janggal, kami sungguh menghargai kontribusimu.

Terima kasih telah membantu menjadikan Penerjemah Subtitle Montage tempat yang lebih aman dan lebih baik bagi semua orang.
