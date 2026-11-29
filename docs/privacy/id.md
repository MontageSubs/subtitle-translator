# Kebijakan Privasi

Kebijakan privasi ini berlaku untuk **Penerjemah Subtitle Montage**. Ini bukan kebijakan privasi komunitas MontageSubs secara keseluruhan, tetapi kami menganut prinsip inti yang sama: **privasi sejak perancangan, keterbukaan, dan transparansi**.

## Filosofi Privasi di Balik Alat Ini

Kami adalah komunitas subtitle sumber terbuka yang bergerak karena cinta. Alat terjemahan ini dirawat oleh para kontributor komunitas dengan waktu, keterampilan, dan sumber daya yang mereka sediakan secara sukarela, dan ada untuk melayani semua orang yang mencintai subtitle.

Kami menjadikan "privasi sejak perancangan" sebagai premis utama alat ini: **tanpa akun, tanpa profil pengguna, tanpa penyimpanan konten subtitle**. Tujuan kami adalah melindungi privasi Anda sejauh mungkin sambil tetap menyediakan terjemahan berkualitas.

## Cara Kami Menangani Data Anda

### 1. Kondisi bawaan: hanya memproses apa yang dibutuhkan untuk menerjemahkan

Kami berkomitmen memberikan perlindungan privasi berstandar tertinggi bagi semua pengguna. **Kecuali mekanisme perlindungan otomatis yang dijelaskan di bawah menandai aktivitas yang tidak wajar, kami tidak akan meninggalkan catatan apa pun yang terkait dengan Anda di basis data kami.**

Dalam praktiknya, ini berarti:

- **Tidak perlu mendaftar atau masuk**: Layanan tidak memerlukan login maupun pendaftaran. Kami tidak mengumpulkan alamat email, nama, atau informasi serupa milik Anda.
- **Tidak ada pembuatan profil pengguna**: Kami organisasi nirlaba dan tidak punya dorongan untuk membangun profil pengguna atau menganalisis data perilaku demi keuntungan.
- **Tanpa iklan komersial**: Setiap bentuk iklan komersial membawa risiko privasi. Kami tidak memasang iklan komersial apa pun, sehingga risiko privasi akibat pelacakan iklan hilang dari akarnya.
- **Tanpa cookie**: Cookie adalah potongan kecil data yang disimpan permanen di browser, biasanya dipakai untuk menjaga status login atau melacak lintas situs. Layanan terjemahan kami tidak bergantung pada cookie, karena komitmen tanpa login, tanpa pembuatan profil, dan tanpa iklan membuatnya tidak lagi diperlukan.
- **Subtitle tidak disimpan**: Subtitle Anda melewati server kami dan diteruskan ke penyedia layanan di hulu. Subtitle **tidak pernah ditulis ke basis data kami**; setelah diproses langsung dikembalikan kepada Anda. Kami hanya tahu berapa banyak terjemahan yang selesai hari ini, bukan apa yang diterjemahkan.
- **Riwayat subtitle ada di tangan Anda**: Riwayat terjemahan Anda hanya disimpan di penyimpanan lokal browser (melalui IndexedDB dan localStorage), tidak disinkronkan ke cloud atau server kami. Anda dapat menghapus catatan ini kapan saja.

**Berdasarkan komitmen di atas, hanya informasi minimum yang diperlukan yang melewati server kami:**

- **Subtitle yang Anda terjemahkan**: Tidak kami simpan. Server meneruskannya ke penyedia layanan di hulu dan mengembalikannya kepada Anda setelah selesai diproses.
- **Pengenal anti-penyalahgunaan**: Hanya ditulis ke basis data ketika sistem mendeteksi aktivitas yang tidak wajar, untuk membantu menjaga ketersediaan layanan (lihat di bawah).

### 2. Perlindungan otomatis yang menjaga layanan tetap tersedia

Selama penggunaan normal, basis data kami tidak menyimpan catatan terkait kunjungan Anda, alamat IP Anda, atau informasi apa pun yang dapat mengidentifikasi Anda.

Hanya ketika sistem anti-penyalahgunaan mendeteksi aktivitas yang tidak wajar, server menyimpan **pengenal anti-penyalahgunaan** yang terkait dengan lalu lintas mencurigakan itu ke basis data. Pengenal ini disimpan paling lama 40 hari sejak aktivitas tidak wajar terakhir dan dipakai untuk menerapkan pembatasan laju yang diperlukan atau memblokir lalu lintas secara otomatis. Untuk meminimalkan data yang tersimpan, pengenal dibentuk dari alamat IP dan sebuah string; basis data tidak menyimpan alamat IP dalam bentuk teks biasa. Bahkan jika basis data bocor, sangat sulit menelusuri balik alamat IP Anda dari pengenal ini. Pengenal tidak pernah dipublikasikan dan otomatis dihapus ketika jangka waktu tersebut berakhir.

Singkatnya, selama sistem perlindungan tidak menandai kunjungan Anda sebagai tidak wajar, catatan akses Anda tidak disimpan di basis data kami.

### 3. Log teknis

Layanan terjemahan berjalan di Cloudflare Worker. Kebijakan pencatatan lognya sebagai berikut:

- **Layanan terjemahan**: Secara bawaan tidak mencatat permintaan secara rinci. Hanya saat menangani kesalahan sistem atau menanggulangi penyalahgunaan jahat yang tidak dapat dicegah dengan cara lain, kami mengaktifkan log pengamatan sementara. Selama waktu itu, log dapat memuat metadata teknis seperti alamat IP dan informasi browser. Hanya pengelola yang berwenang yang dapat mengaksesnya, tidak diungkapkan ke luar, dan dinonaktifkan segera setelah masalah selesai.
- **Log terjemahan**: Log yang dihasilkan selama menerjemahkan subtitle hanya disimpan di browser Anda, hanya Anda yang bisa melihatnya, dan hanya disimpan sementara. Jika perlu menyelidiki kesalahan terjemahan, kami dapat meminta Anda membagikan log terkait. Karena log dapat memuat teks dari subtitle Anda, secara bawaan kami tidak memiliki akses. Kami hanya dapat memintanya saat membantu menyelesaikan masalah terjemahan, dan keputusan untuk membagikannya sepenuhnya ada pada Anda.

## Bagaimana Pihak Ketiga Menangani Data Anda

Alat ini berjalan di platform berikut atau memakai layanan pihak ketiga berikut, yang masing-masing memiliki log dan kebijakan sendiri. Platform dan layanan ini beroperasi di seluruh dunia, sehingga data dapat ditransfer ke Amerika Serikat, Inggris, Uni Eropa, dan wilayah lain.

### 1. Platform infrastruktur

- **GitHub**: menghosting halaman web dan men-deploy kode. [Kebijakan privasi](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement)
- **Cloudflare**: menjalankan relai terjemahan; menyediakan deteksi penyalahgunaan dan pembatasan laju, layanan CDN untuk sebagian alat, hosting sebagian sumber daya statis, informasi status, dan verifikasi manusia; serta hanya menyimpan pengenal anti-penyalahgunaan dari akses tidak wajar di basis data. Pengenal ini tidak dibagikan ke platform lain mana pun. [Kebijakan privasi](https://www.cloudflare.com/privacypolicy/)
- **Turso**: hanya menyimpan jumlah terjemahan dan jumlah tiap jenis kesalahan, tanpa informasi pribadi.

### 2. Penyedia layanan terjemahan

Kami memakai arsitektur relai: konten subtitle Anda diproses di browser dan di server kami sebelum diteruskan ke penyedia layanan. Mereka menerima permintaan dari server kami, bukan alamat IP Anda. Kami meneruskan teks yang akan diterjemahkan, glosarium Anda, catatan konteks, dan informasi terkait lainnya ke penyedia berikut. Kami juga dapat meneruskan jenis browser Anda (User-Agent) untuk membantu menjaga ketersediaan layanan.

- **Layanan yang didukung dan kebijakan privasinya**: [Google](https://policies.google.com/privacy), [DeepL](https://www.deepl.com/id/privacy), [Microsoft](https://www.microsoft.com/en-us/privacy/privacystatement).
- **Peringatan risiko penting**: Setelah konten subtitle diserahkan ke penyedia, penanganannya ditentukan oleh kebijakan penyedia tersebut. Sebagian penyedia dapat memakai data yang dikirim untuk meningkatkan atau melatih model mereka. **Mohon jangan mengirim konten subtitle yang memuat informasi pribadi sensitif, rahasia dagang, atau materi yang sangat privat**, karena setelah dikirim, data tersebut berada di luar kendali kami.

### 3. Forum diskusi tertanam

Kami memakai [giscus](https://giscus.app/) untuk forum diskusi di dalam alat. Menurut situs giscus, ia adalah proyek sumber terbuka yang tidak melacak pengguna dan tidak menayangkan iklan, gratis, dan tidak memerlukan basis data. Isi diskusi disimpan di GitHub Discussions dan tunduk pada kebijakan privasi GitHub. Situs giscus.app di-host di Vercel, sehingga Vercel juga dapat menjadi salah satu penyedia pihak ketiga yang terlibat saat Anda memakai forum diskusi. Lihat [Kebijakan Privasi Vercel](https://vercel.com/legal/privacy-policy).

### 4. Model lokal yang berjalan di browser

Untuk membantu meningkatkan kualitas terjemahan, kami memakai beberapa model sumber terbuka yang berjalan langsung di browser Anda. Pemrosesan model terjadi di browser dan tidak mengirim data ke server mana pun. Untuk menjaga kualitas dan stabilitas layanan, selalu menyediakan versi yang sudah diuji dan kompatibel, serta mengurangi risiko pelacakan oleh pihak ketiga, kami menghosting model di server sumber daya statis kami sendiri yang berjalan di Cloudflare.

Jika server sumber daya statis kami tidak tersedia, browser Anda dapat terhubung langsung ke penyedia di hulu untuk mengunduh atau memperbarui model. Saat ini mencakup [Hugging Face](https://huggingface.co/privacy) dan GitHub. Silakan lihat kebijakan privasi masing-masing untuk rinciannya.

## Hak Anda dan Kepatuhan Hukum

- **Hak akses dan penghapusan**: Karena kami tidak membuat akun pengguna, tidak ada profil pribadi. Jika Anda yakin kunjungan Anda ditandai tidak wajar karena kekeliruan dan sebuah "pengenal anti-penyalahgunaan" telah dibuat, Anda dapat memberikan alamat IP Anda melalui kanal kontak di bawah, dan kami akan segera menghapusnya.
- **Kendali atas data lokal**: Anda dapat menghapus catatan terjemahan yang tersimpan secara lokal kapan saja melalui pengaturan browser atau halaman riwayat di dalam alat.
- **Perlindungan anak di bawah umur**: Layanan ini tidak ditujukan bagi anak di bawah 13 tahun, atau usia yang lebih tinggi sesuai hukum setempat yang berlaku. Jika orang tua atau wali menemukan bahwa seorang anak telah mengirimkan informasi pribadi, segera hubungi kami melalui kanal di bawah.
- **Soal sinyal jangan lacak**: Karena kami selalu menerapkan standar privasi tertinggi bagi semua pengguna, sinyal "Do Not Track" (DNT) dan Global Privacy Control (GPC) tidak mengubah cara layanan bekerja, sebab sejak awal kami memang tidak melacak Anda.

## Transparansi

Kepercayaan harus bisa diverifikasi, bukan sekadar dijanjikan. Sejalan dengan komitmen kami pada transparansi, [kode sumber](https://github.com/MontageSubs/subtitle-translator) alat ini sepenuhnya terbuka dan di-deploy langsung melalui GitHub Actions. Anda dapat membaca kodenya untuk memverifikasi rancangan privasi kami dan memastikan komitmen kami nyata.

## Kontak

- **Laporan masalah**: lihat cara dan tempat melapor di [Masukan & Saran](../feedback/id.md).
- **Kontak privasi**: untuk pertanyaan umum, silakan ajukan GitHub issue; untuk hal yang menyangkut informasi sensitif seperti alamat IP Anda, silakan kirim pesan pribadi ke salah satu pengelola melalui obrolan di halaman [Gabung dengan Komunitas](../community/id.md). Dengan melakukannya, Anda menyetujui penggunaan informasi tersebut oleh kami untuk memproses permintaan Anda, misalnya menghapus pengenal yang bersangkutan.


**Mengapa tidak ada alamat email publik?**  
Sebagai proyek sumber terbuka kecil yang dirawat sukarelawan, kami lebih memilih komunikasi langsung di platform komunitas. Cara ini menghindari spam sekaligus membantu masalah sampai ke kontributor yang tepat. Jika kelak kami menyiapkan alamat email organisasi, bagian ini akan diperbarui.

---

**Tanggal berlaku:** 20 November 2026

**Riwayat versi:** [Lihat riwayat revisi](https://github.com/MontageSubs/subtitle-translator/commits/main/docs/privacy/id.md)

**Versi yang mengikat secara hukum:** Versi bahasa Inggris dan bahasa Tionghoa merupakan teks yang mengikat dari kebijakan ini. Terjemahan ke bahasa lain hanya untuk referensi.
