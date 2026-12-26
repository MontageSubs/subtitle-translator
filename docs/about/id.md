# Tentang Penerjemah Subtitle Montage

Penerjemah Subtitle Montage adalah penerjemah subtitle sumber terbuka yang gratis, dikembangkan dan dirawat oleh komunitas MontageSubs. Alat ini menerjemahkan berkas subtitle SRT, VTT, dan ASS di antara lebih dari 200 bahasa, serta bisa membaca subtitle langsung dari video MKV. Tanpa pendaftaran, tanpa iklan, tanpa pelacakan pengguna.

## Siapa Kami

MontageSubs adalah komunitas nirlaba para pencinta film dan serial, pembuat subtitle, dan pengembang. Kami peduli pada detail subtitle: kualitas terjemahan, ketepatan waktu, dan typesetting yang profesional.

Komunitas kami juga punya grup fansub sendiri, MontageSubs, yang mengerjakan subtitle sepenuhnya secara manual. Pekerjaan ini teliti dan lambat, satu judul bisa memakan waktu berminggu-minggu. Akibatnya, banyak film dan serial tidak pernah mendapat fansub, sehingga penonton harus menunggu atau terpaksa memakai terjemahan mesin berkualitas rendah.

## Mengapa Kami Membuat Penerjemah Subtitle

Kami ingin ada pilihan di antara kedua kutub itu: alat yang cepat dan sederhana yang memberi siapa pun terjemahan yang enak dibaca dengan tata letak rapi, tanpa pengaturan rumit dan tanpa biaya.

Alat ini berawal dari sekumpulan skrip internal untuk menyiapkan draf terjemahan bagi para pembuat subtitle di tim kami sendiri. Karena tumbuh dari pekerjaan subtitle yang nyata, alat ini punya fitur yang dibutuhkan pembuat subtitle, seperti membaca subtitle dari berkas video, menangani subtitle untuk tunarungu, dan memeriksa kecepatan baca. Setelah itu kami sempurnakan dan kami buka untuk semua orang.

## Cara Kerja Penerjemah Subtitle

Kebanyakan alat terjemahan mengirim subtitle ke mesin terjemahan baris demi baris. Cara ini membuang konteks di sekitarnya, kalimat yang membentang di beberapa baris subtitle diterjemahkan sepotong-sepotong, dan hasilnya dialog yang kaku, istilah yang tidak konsisten, serta ungkapan yang meleset.

Sistem kami lebih dulu menggabungkan baris subtitle yang saling terkait menjadi kalimat utuh, lalu mengelompokkannya per adegan. Tiap adegan dikirim ke mesin terjemahan sebagai teks yang mengalir, tanpa penanda waktu atau format, sehingga mesin memahami seluruh percakapan.

Bagian yang lebih sulit adalah mengembalikan terjemahan ke lini masa semula: memecah kalimat yang sudah diterjemahkan dan menempatkannya kembali ke tiap baris subtitle beserta waktunya. Ini sangat rumit untuk bahasa tanpa batas kata yang jelas seperti Tionghoa dan Jepang. Kami mencurahkan banyak upaya di tahap ini agar waktu dan struktur tetap utuh di semua pasangan bahasa.

## Fitur untuk Pekerjaan Subtitle

- **Terjemahan per adegan.** Mesin terjemahan menerima seluruh adegan, bukan baris-baris terpisah. Penggeser memungkinkan kamu mengatur seberapa halus adegan dipecah, menyesuaikan dengan jenis konten yang diterjemahkan.
- **Glosarium paksa.** Nama dan istilah yang kamu tetapkan dipakai konsisten di seluruh terjemahan, bahkan pada mesin terjemahan yang tidak mendukung glosarium.
- **Deteksi nama di perangkat.** Untuk pasangan bahasa yang penulisan namanya berbeda, seperti Inggris ke Jepang, model kecil yang berjalan di browser mengenali nama dan menyiapkan glosarium untuk kamu periksa.
- **Pemulihan waktu dan perbaikan otomatis.** Kalimat yang sudah diterjemahkan diselaraskan kembali dengan subtitle asli, dan kesalahan akibat mesin terjemahan seperti segmen yang hilang atau rusak dideteksi dan diperbaiki otomatis.
- **Alat khusus subtitle.** Baca subtitle langsung dari video MKV, hapus keterangan SDH, pertahankan lirik lagu dalam bahasa aslinya, ekspor subtitle dwibahasa atau berkas ASS dengan gaya.
- **Peninjauan bawaan.** Editor subtitle luring dengan tampilan bandingkan dua sisi menandai terjemahan yang hilang, teks asli yang tertinggal, baris terlalu panjang, dan kecepatan baca yang terlalu tinggi. Lihat [Panduan Editor Subtitle](../subtitle-editor/id.md).
- **Data tersimpan di perangkatmu.** Riwayat terjemahan dan model yang diunduh disimpan di browser, dan antarmukanya tersedia dalam banyak bahasa.

Untuk mengetahui teknologi di balik fitur-fitur ini, lihat [Mesin Terjemahan dan Dukungan Model](../model-access/id.md).

## Dukungan Bahasa dan Alasan Kami Memilih NMT

Alat ini mendukung lebih dari 200 bahasa. Cakupan luas bukan berarti kualitasnya sama di setiap pasangan bahasa, dan sebagian kasus masih perlu disempurnakan. Kami terus memperbaikinya berdasarkan masukan komunitas.

Kami sering ditanya mengapa tidak memakai model bahasa besar (LLM) berbasis AI. Secara umum LLM menerjemahkan lebih baik, tetapi satu berkas subtitle biasanya berisi sekitar 1.500 baris, dan memproses sebanyak itu untuk setiap pengguna terlalu mahal bagi layanan komunitas gratis, sementara peningkatan kualitasnya belum sepadan dengan biayanya.

Karena itu kami memilih terjemahan mesin saraf (NMT) dan menanamkan banyak upaya pada pemrosesan di sekitarnya. Mesin NMT saat ini sudah menyerap banyak kelebihan LLM (AI), responsnya cepat, biayanya rendah, dan jauh lebih luwes dibanding terjemahan mesin zaman dulu. Kelemahannya ada pada cara subtitle biasanya ditangani: layanan terjemahan subtitle mesin tradisional bekerja tanpa konteks, umumnya baris demi baris, sehingga pilihan katanya sering meleset. Kami mengatasinya dengan terjemahan per adegan, ditambah glosarium paksa, deteksi nama, pemulihan waktu, dan perbaikan otomatis. Bagian inilah yang menyita sebagian besar kode proyek, dan berkat itu kami bisa mendorong kualitas NMT setinggi mungkin. Jika biaya LLM turun cukup jauh, kami dengan senang hati mendukungnya, dan kuota API atau sumber daya lain sangat kami sambut. Detailnya ada di [Cara Berkontribusi](../contribute/id.md).

## Privasi dan Transparansi

Alat ini tidak butuh akun, tanpa iklan, dan tidak membuat profil atau melacak pengguna. Kami tidak memakai cookie. Subtitle hanya melewati server kami untuk sampai ke mesin terjemahan dan tidak pernah disimpan.

Kodenya sepenuhnya terbuka, dan situs ini di-deploy langsung lewat GitHub Actions, sehingga siapa pun bisa memverifikasi cara kerjanya. Detailnya ada di [Kebijakan Privasi](../privacy/id.md).

## Batasan dan Ketersediaan Layanan

Proyek ini dirawat oleh sukarelawan di waktu luang. Kami berusaha menjaga layanan tetap stabil, tetapi karena ini kerja nirlaba, kami tidak bisa menjamin layanan selalu tersedia. Pemeliharaan, perubahan dari penyedia di hulu, atau kesibukan para pengelola bisa menyebabkan gangguan sementara. Mohon pengertiannya. Detailnya ada di [Ketentuan Layanan](../terms/id.md).

Satu hal perlu ditegaskan: alat ini tidak bisa menggantikan keahlian penerjemah profesional. Tujuannya adalah membawa terjemahan subtitle yang baik kepada sebanyak mungkin orang, menghasilkan berkas subtitle lengkap dengan tata letak rapi dan cukup akurat dalam hitungan detik. Terjemahan mesin tetap bisa salah, dan typesetting ASS yang rumit mungkin perlu dirapikan manual, jadi periksa dulu hasilnya sebelum dipublikasikan.

## Ikut Terlibat

Penerjemah Subtitle Montage adalah proyek komunitas, dan semua bentuk kontribusi disambut: kode, laporan bug, ide, terjemahan antarmuka, kerja komunitas, kuota API, atau sekadar memperkenalkan alat ini ke orang lain.

- **Kode sumber:** [Repositori GitHub](https://github.com/MontageSubs/subtitle-translator)
- **Komunitas:** [Gabung dengan Komunitas](../community/id.md)
- **Cara membantu:** [Cara Berkontribusi](../contribute/id.md)
- **Aturan komunitas:** [Kode Etik](../code-of-conduct/id.md)
- **Aksesibilitas:** [Pernyataan Aksesibilitas](../accessibility/id.md)
- **Keamanan:** [Panduan Pengungkapan Keamanan](../security/id.md)

---

<div align="center">

Digerakkan oleh cinta ❤️ Komunitas MontageSubs

</div>
