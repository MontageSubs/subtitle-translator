# Bantu Setempatkan Penterjemah Sari Kata Montage

Penterjemah Sari Kata Montage ialah projek sumber terbuka yang diselenggara komunitinya. Kami percaya bahasa tidak sepatutnya menghalang sesiapa daripada menikmati kandungan bersari kata atau menemui cerita daripada budaya lain. Anda penterjemah, penyari kata, pembangun, atau sekadar orang yang sayangkan bahasa, ada tempat untuk anda di sini. Setiap sumbangan, besar atau kecil, menjadikan alat ini lebih baik untuk semua.

## Pendekatan Kami terhadap Terjemahan

Penyetempatan yang baik lebih daripada sekadar menterjemah perkataan. Ia tentang menjadikan alat ini terasa semula jadi dan mudah digunakan, apa pun bahasa penggunanya. Beberapa prinsip yang memandu kerja kami:

* **Terjemah maksud, bukan perkataan demi perkataan.** Fahami dahulu fungsi sesuatu butang atau pilihan sebelum menterjemahnya. Kemudian ungkapkan maksud itu dengan jelas dan semula jadi dalam bahasa sasaran.
* **Gunakan AI sebagai alat, bukan pengganti semakan manusia.** AI boleh membantu menterjemah, tetapi ia boleh terlepas nada, nuansa dan konteks. Kami tidak menerima terjemahan mesin semata-mata yang belum disemak oleh manusia.
* **Tanya kalau tak jelas.** Alat sari kata penuh dengan istilah khusus. Jika tidak pasti maksud sesuatu ciri atau pilihan, tanyalah dalam komuniti atau di GitHub Discussions. Kita boleh cari padanan kata bersama-sama.
* **Kekalkan konsistensi kod bahasa.** Kami mengikut piawaian [ISO 639](https://en.wikipedia.org/wiki/ISO_639) dan [BCP 47](https://en.wikipedia.org/wiki/IETF_language_tag). Gunakan kod dua huruf jika boleh, seperti `ms` untuk bahasa Melayu. Bagi varian wilayah, gunakan tag BCP 47, seperti `pt-BR` untuk bahasa Portugis Brazil.
* **Ketahui lesennya.** Semua sumbangan dibuat di bawah Lesen MIT. Sila baca [Kod Etika](../code-of-conduct/ms.md) kami sebelum menyumbang.

---

## Cara Menyumbang

Penyetempatan hanyalah satu daripada cara untuk terlibat. Sama ada anda gemar bermain dengan kata-kata, dokumentasi atau kod, ada ruang untuk anda. Lawati [halaman sumbangan](../contribute/ms.md) kami untuk melihat cara lain membantu.

### 1. Antara Muka Pengguna

Terjemahan antara muka diurus melalui Weblate dan Crowdin, bukan dengan menyunting fail terus di GitHub. Anda boleh memperbaik terjemahan sedia ada atau menambah bahasa baharu.

* **Di mana:** Gunakan mana-mana platform di bawah.
    * [Weblate](https://hosted.weblate.org/projects/subtitle-translator/web-interface/)
    * [Crowdin](https://crowdin.com/project/montage-subtitle-translator)
* **Untuk bermula:** Baru dengan platform ini? [Sertai komuniti](../community/ms.md) dan kami akan bantu anda bermula.
* **Bahasa baharu:** Anda boleh memulakan bahasa baharu terus di mana-mana platform, atau beritahu kami melalui [GitHub Issues](https://github.com/MontageSubs/subtitle-translator/issues/) atau [GitHub Discussions](https://github.com/MontageSubs/subtitle-translator/discussions).
* **Aliran kerja:** Hantar di platform → semakan dan kelulusan rakan sekerja → ujian pada cabang `beta` → keluaran daripada cabang `main`.

### 2. Dokumentasi

Panduan dan dokumen komuniti kami ditulis dalam [Markdown](https://en.wikipedia.org/wiki/Markdown) dan disimpan dalam direktori `docs/` repositori.

* **Di mana:** Sunting dokumen di GitHub dan hantar PR.
* **Suntingan pantas:** Klik “Tambah baik halaman ini” di atas halaman atau di sebelah tajuknya untuk membuka fail berkenaan di GitHub.
    * Jika dokumen belum ada dalam bahasa anda, pautan itu membawa anda ke versi Inggeris. Cipta fail baharu dengan kod bahasa yang sepadan, seperti `ms.md`.
* **Elak kerja berganda:** Sebelum bermula, semak direktori `docs/` pada cabang `beta` untuk melihat sama ada ada orang lain sedang mengerjakan dokumen yang sama.
* **Struktur fail:** Nama folder seperti `about/` menjadi sebahagian daripada URL halaman, dan laluannya sama bagi semua bahasa.
* **Aliran kerja:** Hantar PR → semakan oleh penyelenggara utama → gabung ke `main` untuk dikeluarkan (sesetengah dokumen melalui `beta` dahulu untuk semakan lanjut).

### 3. Metadata Laman Web

Metadata laman web terletak dalam `app/src/metadata/`, dengan fail berasingan bagi setiap bahasa (seperti `ms.json`). Ia membantu orang memahami tentang apa projek ini, apa yang boleh dibuatnya dan di mana mencari maklumat yang diperlukan, sama ada ketika melayari laman web, menggunakan media sosial atau bertanya kepada alat AI.

Metadata yang baik memerlukan lebih daripada terjemahan harfiah. Fikirkan bagaimana penutur bahasa sasaran secara semula jadi menerangkan projek dan cirinya. Sesuaikan nama, penerangan dan ringkasan ciri supaya jelas dan biasa bagi pengguna tempatan. Gunakan kod bahasa ISO 639 atau BCP 47 yang sesuai. Perubahan dihantar sebagai PR, diuji pada cabang `beta`, kemudian digabungkan ke cabang `main` untuk dikeluarkan.

### 4. Kad Model

Penerangan bagi setiap model setempat terdapat dalam `app/src/model-catalog/`. Setiap model ada fail [JSON](https://en.wikipedia.org/wiki/JSON) tersendiri, dengan kod bahasa digunakan untuk mengenal pasti kandungan terjemahan.

Anda boleh membantu memperbaik penerangan sesuatu model dengan menyunting fail JSON-nya dan menghantar PR. Tujuannya mudah: supaya keupayaan dan ciri setiap model jelas dan mudah difahami pengguna.

### 5. Pengendalian Sari Kata Khusus Bahasa

Peraturan khusus bahasa terletak dalam `app/src/lib/subtitle/language/`. Ia merangkumi konvensyen sari kata, peraturan pemprosesan dan keutamaan.

Jika anda arif tentang amalan penyarikataan atau piawaian komuniti dalam bahasa anda, kami alu-alukan bantuan anda memperhalus peraturan ini agar lebih menggambarkan penggunaan sebenar. Anda tak perlu jadi pengaturcara. Kongsikan ilmu anda dengan komuniti, dan penyelenggara serta pembangun kami boleh membantu merealisasikan cadangan anda.

---

## Jom Sertai Kami

Kami komuniti orang yang mengambil berat tentang sari kata dan seronok belajar antara satu sama lain. Sama ada anda penterjemah berpengalaman, pembangun yang berminat dengan alat sari kata, atau sekadar orang yang menghargai sari kata yang baik, anda dialu-alukan di sini.

Datanglah menyapa, kongsi idea dan bantu menjadikan terjemahan sari kata lebih mudah untuk semua. Anda juga boleh melawat [halaman sumbangan](../contribute/ms.md) kami untuk mencari lebih banyak cara terlibat.

* **Komuniti:** [Sertai komuniti kami](../community/ms.md)
* **Pautan projek:** [GitHub Discussions](https://github.com/MontageSubs/subtitle-translator/discussions) | [Kod sumber](https://github.com/MontageSubs/subtitle-translator)

**Penghargaan**

Penyumbang boleh dikreditkan di halaman [Penghargaan](../acknowledgements/ms.md) kami. Sama ada mahu disenaraikan, dan atas nama apa, sepenuhnya terpulang kepada anda: jika mahu muncul di sana, atau lebih suka tidak, beritahu penyelenggara atau maklumkan dalam komuniti. Kami tidak sekali-kali menyiarkan maklumat peribadi tanpa kebenaran anda.
