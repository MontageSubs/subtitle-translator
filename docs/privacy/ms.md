# Dasar Privasi

Dasar privasi ini terpakai untuk **Penterjemah Sari Kata Montage**. Ia bukan dasar privasi keseluruhan komuniti MontageSubs, tetapi kami berpegang pada prinsip teras yang sama: **privasi melalui reka bentuk, keterbukaan dan ketelusan**.

## Falsafah Privasi di Sebalik Alat Ini

Kami komuniti sari kata sumber terbuka yang digerakkan oleh rasa cinta. Alat terjemahan ini diselenggara oleh penyumbang komuniti yang menyumbangkan masa, kemahiran dan sumber secara sukarela, dan ia wujud untuk berkhidmat kepada sesiapa sahaja yang menyayangi sari kata.

Kami menganggap “privasi melalui reka bentuk” sebagai premis utama alat ini: **tiada akaun, tiada pemprofilan pengguna, tiada penyimpanan kandungan sari kata**. Matlamat kami ialah melindungi privasi anda sebaik mungkin sambil tetap menyediakan terjemahan bermutu tinggi.

## Bagaimana Kami Mengendalikan Data Anda

### 1. Keadaan Lalai: Kami Hanya Mengendalikan Apa yang Diperlukan untuk Terjemahan

Kami komited menyediakan standard perlindungan privasi tertinggi kepada setiap pengguna. **Kecuali apabila mekanisme perlindungan automatik yang diterangkan di bawah menandakan aktiviti luar biasa, kami tidak akan meninggalkan sebarang rekod berkaitan anda dalam pangkalan data kami.**

Dalam amalan, ini bermakna:

- **Tiada pendaftaran atau log masuk diperlukan**: perkhidmatan ini bebas log masuk dan bebas pendaftaran. Kami tidak mengumpul alamat e-mel, nama atau maklumat seumpamanya.
- **Tiada pemprofilan pengguna**: kami organisasi bukan untung dan tiada sebarang insentif untuk membina profil pengguna atau menganalisis data tingkah laku demi keuntungan.
- **Tiada pengiklanan komersial**: sebarang bentuk pengiklanan komersial membawa risiko privasi. Kami tidak menyepadukan sebarang pengiklanan komersial, lalu menghapuskan risiko privasi daripada penjejakan iklan sejak awal lagi.
- **Tiada kuki**: kuki ialah sekeping kecil data berterusan yang disimpan dalam penyemak imbas anda, lazim digunakan untuk mengekalkan status log masuk atau menjejak merentas laman. Perkhidmatan terjemahan kami tidak bergantung pada kuki, kerana komitmen kami terhadap akses tanpa log masuk, tanpa pemprofilan dan tanpa iklan sudah menjadikannya tidak diperlukan.
- **Sari kata tidak disimpan**: sari kata anda melalui pelayan kami dan dipanjangkan kepada penyedia perkhidmatan huluan. Ia **tidak pernah ditulis ke pangkalan data kami**; setelah pemprosesan selesai, ia dipulangkan kepada anda. Kami hanya tahu berapa banyak terjemahan siap hari ini, bukan apa yang diterjemah.
- **Anda mengawal sejarah sari kata anda**: sejarah terjemahan anda disimpan semata-mata dalam storan setempat penyemak imbas anda (melalui IndexedDB dan localStorage) dan tidak disegerakkan ke awan atau pelayan kami. Anda boleh memadam rekod ini bila-bila masa.

**Di bawah komitmen di atas, hanya sejumlah minimum maklumat yang perlu melalui pelayan kami:**

- **Sari kata yang anda terjemah**: kami tidak menyimpannya. Pelayan kami memanjangkannya kepada penyedia perkhidmatan huluan dan memulangkannya kepada anda setelah pemprosesan selesai.
- **Pengecam anti-penyalahgunaan**: ini disimpan dalam pangkalan data hanya apabila sistem mengesan aktiviti luar biasa, bagi membantu mengekalkan ketersediaan perkhidmatan (lihat di bawah).

### 2. Perlindungan Automatik yang Memastikan Perkhidmatan Ini Tersedia

Semasa penggunaan biasa, pangkalan data kami tidak menyimpan rekod berkaitan lawatan anda, alamat IP anda atau sebarang maklumat lain yang boleh mengenal pasti anda.

Hanya apabila sistem anti-penyalahgunaan kami mengesan aktiviti luar biasa, pelayan akan menyimpan **pengecam anti-penyalahgunaan** yang dikaitkan dengan trafik mencurigakan itu dalam pangkalan data. Pengecam ini disimpan tidak lebih daripada 40 hari selepas aktiviti luar biasa terakhir dan digunakan untuk mengenakan had kadar yang perlu atau menyekat trafik secara automatik. Bagi meminimumkan data yang disimpan, pengecam diterbitkan daripada alamat IP dan satu rentetan; pangkalan data tidak menyimpan alamat IP dalam teks biasa. Walaupun pangkalan data diceroboh, amat sukar untuk memulihkan alamat IP anda daripada pengecam itu. Pengecam tidak pernah didedahkan kepada umum dan dipadam secara automatik menjelang akhir tempoh tersebut.

Ringkasnya, selagi sistem anti-penyalahgunaan tidak menandakan lawatan anda sebagai luar biasa, rekod akses anda tidak akan disimpan dalam pangkalan data kami.

### 3. Pengelogan Teknikal

Perkhidmatan terjemahan berjalan pada Cloudflare Worker. Dasar pengelogannya adalah seperti berikut:

- **Perkhidmatan terjemahan**: ia tidak merekod log permintaan terperinci secara lalai. Hanya apabila menyelesaikan ralat sistem atau menangani penyalahgunaan berniat jahat yang tidak dapat dicegah dengan cara lain, kami mengaktifkan pengelogan pemerhatian buat sementara waktu. Dalam tempoh itu, log mungkin mengandungi metadata teknikal seperti alamat IP dan maklumat penyemak imbas. Ia hanya boleh dicapai oleh penyelenggara yang diberi kuasa, tidak didedahkan ke luar, dan dimatikan sebaik sahaja isu selesai.
- **Log terjemahan**: log yang dijana semasa menterjemah sari kata disimpan hanya dalam penyemak imbas anda, hanya anda yang boleh melihatnya, dan disimpan buat sementara. Jika ralat terjemahan perlu disiasat, kami mungkin meminta anda berkongsi log berkenaan. Memandangkan ia mungkin mengandungi teks sari kata anda, kami tidak mempunyai akses kepadanya secara lalai. Kami hanya meminta untuk melihatnya ketika membantu anda menyelesaikan masalah terjemahan, dan anda yang memutuskan sama ada mahu berkongsi.

## Bagaimana Pihak Ketiga Mengendalikan Data Anda

Alat ini berjalan pada platform berikut atau menggunakan perkhidmatan pihak ketiga berikut, yang masing-masing mempunyai log dan dasar tersendiri. Platform dan perkhidmatan ini beroperasi di seluruh dunia, jadi data mungkin dipindahkan ke Amerika Syarikat, United Kingdom, Kesatuan Eropah dan wilayah lain.

### 1. Platform Infrastruktur

- **GitHub**: mengehos halaman web dan menggunakan kod. [Dasar Privasi](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement)
- **Cloudflare**: menjalankan geganti terjemahan; menyediakan pengesanan anti-penyalahgunaan dan had kadar, perkhidmatan CDN untuk sebahagian alat, pengehosan sesetengah aset statik, maklumat status, dan pengesahan manusia; serta menyimpan pengecam anti-penyalahgunaan untuk akses luar biasa sahaja dalam pangkalan data. Pengecam ini tidak dikongsi dengan mana-mana platform lain. [Dasar Privasi](https://www.cloudflare.com/privacypolicy/)
- **Turso**: menyimpan hanya kiraan terjemahan dan jenis ralat, tanpa sebarang maklumat peribadi.

### 2. Penyedia Perkhidmatan Terjemahan

Kami menggunakan seni bina geganti: kandungan sari kata anda diproses dalam penyemak imbas anda dan pada pelayan kami sebelum dipanjangkan kepada penyedia perkhidmatan. Mereka menerima permintaan daripada pelayan kami, bukan alamat IP anda. Kami memanjangkan teks yang hendak diterjemah, glosari anda, nota konteks dan maklumat berkaitan lain kepada penyedia berikut. Kami juga mungkin memanjangkan jenis penyemak imbas anda (User-Agent) untuk membantu memastikan ketersediaan perkhidmatan.

- **Perkhidmatan yang disokong dan dasar privasi mereka**: [Google](https://policies.google.com/privacy?hl=ms), [DeepL](https://www.deepl.com/privacy), [Microsoft](https://www.microsoft.com/en-us/privacy/privacystatement).
- **Notis risiko penting**: sebaik sahaja kandungan sari kata diserahkan kepada penyedia, cara ia dikendalikan ditentukan oleh dasar penyedia itu sendiri. Sesetengah penyedia mungkin menggunakan data yang dihantar untuk memperbaik atau melatih model mereka. **Sila jangan hantar kandungan sari kata yang mengandungi maklumat peribadi sensitif, rahsia dagang atau bahan yang sangat peribadi**, kerana sebaik sahaja dihantar, data itu di luar kawalan kami.

### 3. Forum Perbincangan Terbenam

Kami menggunakan [giscus](https://giscus.app/) untuk forum perbincangan dalam alat ini. Menurut laman webnya, giscus menyatakan ia projek sumber terbuka yang tidak menjejak pengguna atau memaparkan iklan, percuma digunakan dan tidak memerlukan pangkalan data. Kandungan perbincangan disimpan dalam GitHub Discussions dan tertakluk kepada dasar privasi GitHub. Laman giscus.app dihos pada Vercel, jadi Vercel mungkin juga menjadi salah satu penyedia perkhidmatan pihak ketiga yang terlibat apabila anda menggunakan forum perbincangan. Lihat [Dasar Privasi Vercel](https://vercel.com/legal/privacy-policy).

### 4. Model Setempat Berasaskan Penyemak Imbas

Untuk membantu meningkatkan mutu terjemahan, kami menggunakan beberapa model sumber terbuka yang berjalan secara setempat dalam penyemak imbas anda. Pemprosesan model berlaku dalam penyemak imbas anda dan tidak menghantar data ke mana-mana pelayan. Bagi membantu mengekalkan mutu dan kestabilan perkhidmatan, menyediakan versi yang telah diuji dan serasi, serta mengurangkan risiko penjejakan pihak ketiga, kami mengehos model pada pelayan aset statik kami sendiri, yang berjalan di Cloudflare.

Jika pelayan aset statik kami tidak tersedia, penyemak imbas anda mungkin bersambung terus kepada penyedia huluan untuk memuat turun atau mengemas kini model. Setakat ini ini termasuk [Hugging Face](https://huggingface.co/privacy) dan GitHub. Sila lihat dasar privasi masing-masing untuk butiran.

## Hak Anda dan Pematuhan Undang-undang

- **Hak akses dan pemadaman**: memandangkan kami tidak mencipta akaun pengguna, tiada profil peribadi wujud. Jika anda percaya akses anda ditandakan luar biasa secara silap dan satu “pengecam anti-penyalahgunaan” telah dijana, anda boleh memberikan alamat IP anda melalui saluran perhubungan di bawah, dan kami akan memadamnya serta-merta.
- **Kawalan ke atas data setempat**: anda boleh memadam rekod terjemahan yang disimpan secara setempat bila-bila masa melalui tetapan penyemak imbas anda atau halaman sejarah dalam alat ini.
- **Perlindungan kanak-kanak**: perkhidmatan ini tidak ditujukan kepada kanak-kanak di bawah umur 13 tahun, atau had umur lebih tinggi yang dikehendaki undang-undang tempatan yang terpakai. Jika ibu bapa atau penjaga mendapati seorang kanak-kanak telah menghantar maklumat peribadi, sila hubungi kami segera melalui saluran di bawah.
- **Mengenai isyarat penjejakan**: oleh kerana kami mengenakan standard privasi tertinggi kepada semua pengguna pada setiap masa, isyarat “Do Not Track” (DNT) dan Global Privacy Control (GPC) tidak mengubah cara perkhidmatan berfungsi, kerana kami memang tidak menjejak anda.

## Ketelusan

Kepercayaan harus boleh disahkan, bukan sekadar dijanjikan. Selaras dengan komitmen kami terhadap ketelusan, [kod sumber](https://github.com/MontageSubs/subtitle-translator) alat ini terbuka sepenuhnya dan digunakan terus melalui GitHub Actions. Anda boleh menyemak kod untuk mengesahkan reka bentuk privasi kami dan memastikan komitmen kami benar-benar tulen.

## Hubungi Kami

- **Laporkan masalah**: Lihat [Maklum Balas & Cadangan](../feedback/ms.md) untuk cara dan tempat melapor.
- **Hubungan privasi**: untuk soalan umum, sila failkan isu GitHub; untuk perkara yang melibatkan maklumat sensitif seperti alamat IP anda, sila mesej penyelenggara secara peribadi melalui sembang pada halaman [Sertai komuniti kami](../community/ms.md). Dengan berbuat demikian, anda bersetuju kami menggunakan maklumat itu untuk memproses permintaan anda, seperti memadam pengecam yang berkaitan.


**Kenapa tiada alamat e-mel awam?**  
Sebagai projek sumber terbuka kecil yang diselenggara sukarelawan, kami lebih suka berkomunikasi terus dalam platform komuniti kami. Ini mengelakkan spam di samping membolehkan isu disalurkan dengan cekap kepada penyumbang yang tepat. Jika kami menubuhkan alamat e-mel organisasi pada masa depan, bahagian ini akan dikemas kini.

---

**Tarikh berkuat kuasa:** 20 November 2026

**Sejarah versi:** [Lihat sejarah semakan](https://github.com/MontageSubs/subtitle-translator/commits/main/docs/privacy/en.md)

**Versi yang mengikat:** Teks yang sahih bagi dasar ini ialah teks bahasa Inggeris dan Cina. Terjemahan ke dalam sebarang bahasa lain disediakan untuk rujukan sahaja.
