# Masukan & Saran

Menemukan bug atau punya ide supaya alat ini makin baik? Kabari kami.

<div align="center">

| [Laporkan Bug](https://github.com/MontageSubs/subtitle-translator/issues/) | [Ikut Berdiskusi](https://github.com/MontageSubs/subtitle-translator/discussions/) |
| :---: | :---: |

</div>

Bagian di bawah ini membahas situasi yang sering terjadi dan apa yang sebaiknya dilampirkan saat melapor.

---

## Masalah Terjemahan

Masalah terjemahan umumnya masuk ke dua kelompok.

**1. Terjemahan terbaca kurang pas**

Kalimat kaku, pilihan kata kurang tepat, atau tata bahasa keliru biasanya bergantung pada mesin terjemahan dan konteks yang diterimanya. Beberapa hal yang bisa dicoba:

- **Glosarium**: tetapkan lebih dulu terjemahan nama dan istilah supaya konsisten di seluruh berkas. Fitur ini sudah kami sesuaikan agar bisa dipakai di berbagai mesin terjemahan.
- **Deteksi istilah otomatis**: untuk bahasa yang didukung, model bawaan mengekstrak nama karakter dan menyusun glosarium untukmu, sehingga nama tetap konsisten. (Catatan: antarbahasa beraksara Latin, nama biasanya tidak berubah, jadi fitur ini tidak tersedia untuk pasangan bahasa tersebut.)
- **Konteks cerita**: ceritakan adegan atau topik percakapan sebagai latar bagi mesin terjemahan (misalnya: "Ini kisah tentang cinta seorang ibu dan penyelamatan. Rachel melakukan segalanya untuk menyelamatkan putranya."). Kolom ini untuk informasi latar, bukan untuk memerintah AI. Jangan menulis instruksi seperti "terjemahkan lebih natural".
- **Jeda antaradegan (terjemahan per adegan)**: mesin terjemahan bisa melupakan detail sebelumnya saat menerima teks panjang. Untuk mengatasinya, kami menerjemahkan per adegan, membagi subtitle menjadi segmen berdasarkan nilai Jeda antaradegan (bawaan 30 detik). Untuk episode dengan dialog di bawah 500 baris, menurunkannya ke 15 detik sering memberi hasil lebih baik. Kamu bisa mengaturnya dari 0 sampai 99.999 detik. Pada 0, tiap baris subtitle diterjemahkan sendiri-sendiri sehingga terjemahan mudah terasa terputus-putus. Sebaliknya, jika jedanya terlalu besar, mesin terjemahan bisa kehilangan fokus dan kualitasnya turun.
- **Ganti mesin terjemahan**: siapa tahu mesin lain lebih cocok untuk bahasa atau gaya tersebut.

**2. Terjemahan bermasalah**

Kalau teks asli terbawa ke terjemahan, tanda baca salah tempat, atau ada baris yang terlewat tanpa terjemahan, kemungkinan masalahnya ada di kode kami.

Sebelum diterjemahkan, kami menggabungkan baris subtitle yang saling terkait menjadi kalimat utuh, lalu memecah hasil terjemahannya kembali ke segmen subtitle semula. Struktur kalimat dan format subtitle yang beragam kadang membuat tahap ini bermasalah.

Kami tidak menyimpan berkas subtitle maupun isi terjemahan di server, jadi untuk mereproduksi masalahnya kami perlu berkas subtitle aslinya. Saat melapor, tolong lampirkan:

- Berkas subtitle asli.
- Bahasa tujuan dan tangkapan layar pengaturan di layar.
- Log terjemahan di bawah tombol unduh.
- Baris yang bermasalah dan hasil yang kamu harapkan.

**Soal log terjemahan:** area log berisi informasi diagnostik dari proses terjemahan saat ini. Demi privasi, log dikirim langsung dari mesin terjemahan ke browser kamu dan tidak terlihat oleh tim pengembang. Melampirkannya sangat membantu kami melacak masalah.

Log tidak disimpan permanen. Memuat ulang halaman atau memulai terjemahan baru akan menghapusnya, jadi salin atau simpan dulu sebelum itu.

**Ketika sebagian konten tidak diterjemahkan**

Jika subtitle asli bercampur beberapa bahasa, mesin terjemahan bisa kesulitan menentukan bahasa masukan lalu melewatkan sebagian konten.

Misalnya saat menerjemahkan ke bahasa Prancis dialog yang bolak-balik antara bahasa Inggris dan Spanyol, bahkan "Deteksi otomatis (online)" bisa gagal membedakan keduanya. Mesin memahami satu bahasa tetapi melewatkan bahasa lainnya, sehingga ada baris yang tidak diterjemahkan.

Kami sudah mencoba berbagai cara, tetapi saat bahasa terus berganti masih ada kendala. Memperkecil Jeda antaradegan sekaligus memakai "Deteksi otomatis (online)" mungkin membantu. Hanya saja, jeda yang terlalu pendek membuat mesin sulit mengikuti alur percakapan.

**Tips:** mesin terjemahan yang dirancang terutama untuk bahasa Inggris sering kurang andal untuk bahasa lain, sedangkan mesin untuk bahasa lain biasanya bisa memahami bahasa Inggris. Jika subtitle-mu memuat bahasa Inggris dan bahasa lain (misalnya Inggris dan Spanyol), coba atur bahasa masukan ke bahasa lainnya itu (misalnya Spanyol). Mesin mungkin bisa menangani keduanya dengan lebih baik.

## Masalah Koneksi Layanan

Sebagian pengguna melaporkan tidak bisa membuka atau memakai layanan. Penyebabnya biasanya salah satu dari dua hal.

Pertama, jaringan. Kamu mungkin mengalami koneksi kehabisan waktu atau tidak bisa menjangkau server kami. Kami sudah berusaha menekan jumlah data dan latensi koneksi, tetapi kondisi jaringan di beberapa tempat tetap bisa jadi kendala.

Kedua, pemblokir iklan dan filter DNS. Sebagian alat ini keliru memblokir subdomain yang dipakai server di balik layar kami, sehingga layanan tidak bisa berjalan.

Kalau tidak bisa terhubung, lihat langkah penanganannya di [Tidak Bisa Mengakses Layanan? Mungkin Filter DNS-mu](../service-access/id.md).

## Tampilan dan Fungsi

Kalau ada yang tidak berjalan seperti seharusnya atau tombol tidak merespons, beri tahu kami.

Pratinjau subtitle sebenarnya adalah [editor](../subtitle-editor/id.md) kecil yang berjalan di browser, menangani konversi format dan kompatibilitas subtitle secara real-time. Sebelum melapor, pastikan kamu memakai versi terbaru: klik nomor versi di bagian bawah halaman dan tunggu beberapa detik untuk memeriksa pembaruan. Bisa jadi masalahnya sudah diperbaiki di versi baru. Kalau masih terjadi, sertakan nomor versi dalam laporanmu.

## Kerentanan Keamanan

Jika kamu menemukan kerentanan keamanan atau cacat logika yang serius, hubungi pengembang utama secara pribadi. Jangan posting di GitHub Issues atau kanal komunitas publik, supaya kami punya waktu menyelidiki dan memperbaikinya sebelum detailnya tersebar. Cara lengkapnya ada di [Panduan Pengungkapan Keamanan](../security/id.md).

---

## Melapor ke Mana?

**GitHub Issues**

[GitHub Issues](https://github.com/MontageSubs/subtitle-translator/issues/) adalah kanal utama untuk laporan bug dan pelacakan perbaikannya.

**Platform Komunitas**

Kalau belum punya akun GitHub, kamu tetap bisa menghubungi kami lewat grup obrolan komunitas. Lihat [Gabung dengan Komunitas](../community/id.md).

**GitHub Discussions**

Gunakan [GitHub Discussions](https://github.com/MontageSubs/subtitle-translator/discussions/) untuk berbagi pengalaman, bertukar ide, dan mengusulkan perbaikan. Laporan bug sebaiknya masuk ke Issues.

Kalau berencana aktif di komunitas, luangkan waktu sebentar untuk membaca [Kode Etik](../code-of-conduct/id.md) ya.

---

## Terima Kasih Sudah Membantu

Terima kasih sudah meluangkan waktu melaporkan masalah dan membantu memperbaiki proyek ini.

Setiap bug yang beres dan setiap saran membawa proyek ini selangkah lebih maju. Pekerjaan ini bukan beban para pengelola saja. Pengguna yang melaporkan masalah, berbagi pengalaman, dan menyumbang ide sama-sama ikut membentuk alat ini. Itulah yang membuat proyek sumber terbuka menjadi karya seluruh komunitas.
