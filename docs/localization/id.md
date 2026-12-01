# Bantu Lokalisasi Penerjemah Subtitle Montage

Penerjemah Subtitle Montage adalah proyek sumber terbuka yang dirawat bersama oleh komunitas. Kami percaya bahasa tidak boleh jadi tembok antara orang dan subtitle, atau dengan kisah dari budaya lain. Apa pun perananmu, entah penerjemah, pembuat subtitle, pengembang, atau sekadar pencinta bahasa, selalu ada tempat untukmu di sini. Setiap kontribusi, besar maupun kecil, membuat alat ini lebih baik bagi semua orang.

## Cara Kami Memandang Penerjemahan

Lokalisasi yang baik bukan sekadar menerjemahkan kata per kata. Intinya membuat alat ini terasa alami dan mudah dipakai, apa pun bahasa penggunanya. Beberapa prinsip yang kami pegang:

* **Terjemahkan maknanya, bukan kata-katanya.** Luangkan waktu memahami apa yang sebenarnya dilakukan sebuah tombol atau opsi sebelum menerjemahkannya. Lalu ungkapkan maksud itu dengan jelas dan wajar dalam bahasamu.
* **AI itu alat bantu, bukan pengganti tinjauan manusia.** AI membantu menerjemahkan dengan cepat, tapi mudah meleset soal nada, nuansa, dan konteks. Kami tidak menerima terjemahan murni mesin yang belum dibaca ulang oleh orang.
* **Tanya kalau ragu.** Alat subtitle punya cukup banyak istilah teknis. Kalau belum yakin apa arti sebuah fitur atau opsi, tanyakan di komunitas atau GitHub Discussions, lalu kita cari ungkapan yang pas bersama.
* **Konsisten dengan kode bahasa.** Kami mengikuti standar [ISO 639](https://id.wikipedia.org/wiki/ISO_639) dan [BCP 47](https://en.wikipedia.org/wiki/IETF_language_tag). Jika memungkinkan, gunakan kode bahasa dua huruf, misalnya `en` untuk bahasa Inggris. Untuk varian regional, gunakan tag BCP 47, misalnya `pt-BR` untuk bahasa Portugis Brasil.
* **Kenali lisensinya.** Semua kontribusi berada di bawah Lisensi MIT. Baca [Kode Etik](../code-of-conduct/id.md) sebelum berkontribusi.

---

## Cara Berkontribusi

Lokalisasi hanyalah satu dari banyak cara untuk terlibat. Entah kamu suka bermain kata, menulis dokumentasi, atau mengoding, ada tempat untuk membantu. Lihat [halaman kontribusi](../contribute/id.md) untuk cara-cara lain.

### 1. Antarmuka Pengguna

Terjemahan antarmuka dikelola lewat Weblate dan Crowdin, bukan dengan mengedit berkas langsung di GitHub. Kamu bisa memperbaiki terjemahan yang ada atau menambahkan bahasa baru.

* **Di mana berkontribusi:** pakai salah satu platform di bawah.
    * [Weblate](https://hosted.weblate.org/projects/subtitle-translator/web-interface/)
    * [Crowdin](https://crowdin.com/project/montage-subtitle-translator)
* **Cara memulai:** baru pertama kali memakai platform ini? [Gabung dengan komunitas](../community/id.md) dan kami bantu mulai.
* **Bahasa baru:** kamu bisa mulai langsung di salah satu platform, atau beri tahu kami lewat [GitHub Issues](https://github.com/MontageSubs/subtitle-translator/issues/) atau [GitHub Discussions](https://github.com/MontageSubs/subtitle-translator/discussions).
* **Alur kerja:** kirim di platform → rekan satu tim meninjau dan menyetujui → uji di cabang `beta` → rilis dari cabang `main`.

### 2. Dokumentasi

Panduan dan dokumen komunitas ditulis dalam [Markdown](https://id.wikipedia.org/wiki/Markdown) dan disimpan di folder `docs/` repositori.

* **Di mana berkontribusi:** edit dokumen langsung di GitHub lalu kirim PR.
* **Edit cepat:** klik "Bantu perbaiki halaman ini" di bagian atas halaman atau di samping judul untuk membuka berkas yang sesuai di GitHub.
    * Jika dokumen belum tersedia dalam bahasamu, tautannya mengarah ke versi bahasa Inggris. Buat berkas baru dengan kode bahasa yang sesuai, misalnya `pt-BR.md`.
* **Hindari pekerjaan ganda:** sebelum mulai, lihat folder `docs/` di cabang `beta` untuk memastikan belum ada yang mengerjakan dokumen yang sama.
* **Struktur berkas:** nama folder seperti `about/` adalah bagian dari URL halaman, dan jalurnya sama di semua bahasa.
* **Alur kerja:** kirim PR → pengelola utama meninjau → digabung ke `main` untuk dirilis (sebagian dokumen lewat `beta` lebih dulu untuk penyempurnaan).

### 3. Metadata Situs Web

Metadata situs ada di `app/src/metadata/`, satu berkas per bahasa (seperti `en.json`). Metadata membantu orang memahami apa proyek ini, apa yang bisa dilakukannya, dan ke mana mencari informasi, entah saat menjelajah web, memakai media sosial, atau bertanya ke alat AI.

Metadata yang baik butuh lebih dari terjemahan harfiah. Bayangkan bagaimana pengguna bahasamu secara wajar mendeskripsikan proyek dan fitur-fiturnya. Sesuaikan nama, deskripsi, dan ringkasan fitur agar jelas dan terasa akrab bagi pengguna setempat. Gunakan kode bahasa ISO 639 atau BCP 47 yang tepat. Perubahan dikirim lewat PR, diuji di cabang `beta`, lalu digabung ke cabang `main` untuk dirilis.

### 4. Kartu Pengantar Model

Deskripsi tiap model yang berjalan di perangkat ada di `app/src/model-catalog/`. Setiap model punya berkas [JSON](https://id.wikipedia.org/wiki/JSON) sendiri, dan kode bahasa dipakai untuk menandai konten yang sudah diterjemahkan.

Kamu bisa membantu memperjelas deskripsi sebuah model dengan mengedit berkas JSON-nya lalu mengirim PR. Tujuannya agar kemampuan dan ciri khas tiap model mudah dipahami pengguna.

### 5. Penanganan Subtitle per Bahasa

Aturan khusus tiap bahasa ada di `app/src/lib/subtitle/language/`. Isinya mencakup kaidah penyajian subtitle, aturan pemrosesan, dan urutan prioritas.

Kalau kamu paham cara membuat subtitle atau norma komunitas penonton di bahasamu, kami sangat berharap kamu mau membantu menyempurnakan aturan-aturan ini agar lebih sesuai kenyataan. Kamu tidak perlu bisa memrogram. Cukup bagikan pengetahuanmu ke komunitas, dan para pengelola serta pengembang akan membantu mewujudkannya dalam kode.

---

## Mari Berkarya Bersama

Kami adalah orang-orang yang suka subtitle dan senang belajar satu sama lain. Entah kamu penerjemah berpengalaman, pengembang yang tertarik pada alat subtitle, atau sekadar orang yang suka subtitle yang digarap rapi, kamu disambut di sini.

Mampirlah, sapa kami, bagikan idemu, dan bantu membuat penerjemahan subtitle lebih mudah bagi semua orang. Kamu juga bisa membuka [halaman kontribusi](../contribute/id.md) untuk menemukan cara lain ikut serta.

* **Komunitas:** [Gabung dengan Komunitas](../community/id.md)
* **Tautan proyek:** [GitHub Discussions](https://github.com/MontageSubs/subtitle-translator/discussions) | [Kode sumber](https://github.com/MontageSubs/subtitle-translator)

**Ucapan Terima Kasih**

Para kontributor dapat dicantumkan di halaman [Ucapan Terima Kasih](../acknowledgements/id.md). Mau dicantumkan atau tidak, dan dengan nama apa, sepenuhnya keputusanmu: kalau ingin namamu muncul atau memilih tidak tampil, cukup kabari pengelola atau sampaikan di komunitas. Kami tidak akan pernah mempublikasikan informasi pribadi tanpa persetujuanmu.
