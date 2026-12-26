# Tentang Penterjemah Sari Kata Montage

Penterjemah Sari Kata Montage ialah alat terjemahan sari kata yang percuma dan bersumber terbuka, dibangunkan serta diselenggara oleh komuniti MontageSubs. Ia menterjemah fail SRT, VTT dan ASS antara lebih 200 bahasa, malah boleh membaca sari kata terus daripada video MKV. Tak perlu daftar, tiada iklan, tiada penjejakan.

## Siapa Kami

MontageSubs ialah komuniti bukan untung yang dianggotai peminat filem dan drama, penyari kata serta pembangun. Kami cerewet tentang perkara kecil yang menjadikan sari kata sedap ditonton: mutu terjemahan, timing yang tepat dan typesetting yang kemas.

Komuniti kami turut mempunyai kumpulan fansub sendiri, MontageSubs, yang menghasilkan sari kata secara manual sepenuhnya. Kerjanya teliti dan memakan masa, satu tajuk sahaja boleh mengambil beberapa minggu. Sebab itu banyak filem dan siri tidak pernah mendapat fansub, dan penonton terpaksa sama ada menunggu atau menelan terjemahan mesin yang tunggang-langgang.

## Kenapa Kami Bina Penterjemah Ini

Kami mahu sediakan jalan tengah: alat yang pantas dan ringkas supaya sesiapa sahaja boleh dapat terjemahan yang selesa dibaca dan tersusun, tanpa persediaan yang rumit atau bayaran.

Ia bermula sebagai beberapa skrip dalaman untuk menyiapkan draf terjemahan bagi penyari kata kami sendiri. Oleh sebab lahir daripada kerja sari kata yang sebenar, ia ada ciri yang memang diperlukan pembuat sari kata, seperti membaca sari kata daripada fail video, mengurus kapsyen untuk golongan kurang pendengaran dan menyemak kelajuan membaca. Kemudian kami kemaskan dan buka kepada umum.

## Bagaimana Terjemahannya Berfungsi

Kebanyakan alat menghantar sari kata kepada enjin terjemahan satu baris demi satu baris. Konteks pun hilang, ayat yang merentasi beberapa baris diterjemah secara terpotong-potong, lalu jadilah dialog yang janggal, istilah yang tidak konsisten dan frasa yang salah.

Sistem kami terlebih dahulu mencantumkan baris yang berkaitan menjadi ayat lengkap dan mengumpulkannya mengikut babak. Setiap babak kemudian dihantar kepada enjin sebagai teks bersambung, tanpa cap masa atau format, supaya enjin dapat memahami keseluruhan perbualan.

Bahagian yang lebih mencabar ialah memulangkan terjemahan kepada garis masa asal, iaitu memecahkan semula ayat terjemahan ke dalam baris asal berserta cap masanya. Ia sangat rumit bagi bahasa tanpa sempadan perkataan yang jelas, seperti bahasa Cina dan Jepun. Banyak usaha pembangunan kami tertumpu di sini supaya timing dan struktur kekal utuh untuk setiap pasangan bahasa.

## Ciri untuk Kerja Sari Kata

- **Terjemahan peringkat babak.** Enjin menerima satu babak penuh, bukan baris yang terasing. Peluncur mengawal sehalus mana babak dibahagikan, jadi boleh dilaraskan mengikut jenis kandungan anda.
- **Glosari yang dikuatkuasakan.** Nama dan istilah yang anda tetapkan dipakai secara konsisten di seluruh terjemahan, termasuk dengan enjin yang tidak menyokong glosari.
- **Pengesanan nama pada peranti.** Bagi pasangan bahasa yang menulis nama secara berbeza, contohnya bahasa Inggeris ke Jepun, model kecil dalam penyemak imbas anda akan mengenal pasti nama dan menyediakan glosari untuk anda semak.
- **Pemulihan timing dan pembaikan automatik.** Ayat terjemahan dijajarkan semula dengan baris asal, dan ralat daripada enjin seperti segmen yang hilang atau rosak dikesan serta dibetulkan secara automatik.
- **Alat khusus sari kata.** Baca sari kata terus daripada video MKV, buang anotasi SDH, kekalkan lirik lagu dalam bahasa asal, dan eksport sari kata dwibahasa atau fail ASS berserta gayanya.
- **Semakan terbina dalam.** Editor sari kata luar talian dengan paparan sebelah-menyebelah menandakan terjemahan yang tertinggal, teks asal yang masih ada, baris terlalu panjang dan bacaan terlalu laju. Lihat [Panduan Editor Sari Kata](../subtitle-editor/ms.md).
- **Data kekal bersama anda.** Sejarah terjemahan dan model yang dimuat turun disimpan dalam penyemak imbas anda, dan antara muka tersedia dalam banyak bahasa.

Untuk mengetahui teknologi di sebalik ciri-ciri ini, baca [Enjin Terjemahan dan Sokongan Model](../model-access/ms.md).

## Sokongan Bahasa dan Kenapa Kami Guna NMT

Alat ini menyokong lebih 200 bahasa. Liputan yang luas tidak bermakna mutunya sama bagi setiap pasangan bahasa, dan masih ada yang perlu diperbaiki. Kami terus menambah baiknya berdasarkan maklum balas komuniti.

Kami sering ditanya kenapa tidak guna model bahasa besar (LLM) atau “AI”. Secara umum LLM memang menterjemah dengan lebih baik, tetapi satu fail sari kata lazimnya ada sekitar 1,500 baris. Memproses sebanyak itu untuk setiap pengguna terlalu mahal bagi perkhidmatan komuniti yang percuma, sedangkan peningkatan mutunya tidak berbaloi dengan kosnya.

Jadi kami memilih terjemahan mesin neural (NMT) dan melabur banyak pada pemprosesan di sekelilingnya. Enjin NMT masa kini sudah menyerap banyak kelebihan LLM (AI): respons pantas, kos rendah dan jauh kurang kaku berbanding terjemahan mesin lama. Kelemahannya terletak pada cara sari kata biasanya diurus: perkhidmatan terjemahan sari kata tradisional bekerja tanpa konteks, selalunya baris demi baris, hingga pilihan katanya kerap tersasar. Kami mengatasinya dengan terjemahan peringkat babak, disokong glosari, pengesanan nama, pemulihan timing dan pembaikan automatik. Kerja inilah yang membentuk sebahagian besar kod projek, dan dengannya kami dapat memerah mutu NMT sehabis boleh. Kalau kos LLM turun dengan cukup banyak, kami gembira untuk menyokongnya, dan tawaran kredit API atau sumber lain sangat dialu-alukan. Lihat [Cara Menyumbang](../contribute/ms.md).

## Privasi dan Ketelusan

Tiada akaun, tiada iklan, tiada pemprofilan atau penjejakan. Kami tidak menggunakan kuki. Sari kata hanya melalui pelayan kami untuk sampai ke enjin terjemahan, dan tidak pernah disimpan.

Kod sumbernya terbuka sepenuhnya dan laman ini digunakan terus melalui GitHub Actions, jadi sesiapa pun boleh mengesahkan cara ia berfungsi. Butirannya ada dalam [Dasar Privasi](../privacy/ms.md).

## Had dan Ketersediaan Perkhidmatan

Projek ini diselenggara oleh sukarelawan pada masa lapang. Kami berusaha memastikan perkhidmatan stabil, tetapi sebagai usaha bukan untung, kami tidak dapat menjamin ia sentiasa tersedia. Penyelenggaraan, perubahan di pihak penyedia huluan atau kekangan masa penyelenggara boleh menyebabkan gangguan sementara. Terima kasih kerana memahami. Selengkapnya dalam [Syarat Perkhidmatan](../terms/ms.md).

Perlu juga kami berterus terang: alat ini tidak boleh menggantikan seni seorang penterjemah profesional. Tujuannya ialah membawa terjemahan sari kata yang baik kepada seramai mungkin orang, dengan menghasilkan fail yang lengkap, tersusun dan agak tepat dalam beberapa saat. Terjemahan mesin masih boleh tersilap, dan typesetting ASS yang kompleks mungkin perlu dilaraskan sendiri, jadi semaklah hasilnya sebelum diterbitkan.

## Jom Terlibat

Penterjemah Sari Kata Montage ialah projek komuniti, dan setiap bentuk sumbangan dialu-alukan: kod, laporan pepijat, idea, terjemahan antara muka, kerja komuniti, kredit API, atau sekadar berkongsi alat ini dengan orang lain.

- **Kod sumber:** [Repositori GitHub](https://github.com/MontageSubs/subtitle-translator)
- **Komuniti:** [Sertai komuniti kami](../community/ms.md)
- **Cara membantu:** [Cara Menyumbang](../contribute/ms.md)
- **Peraturan komuniti:** [Kod Etika](../code-of-conduct/ms.md)
- **Kebolehcapaian:** [Penyata Kebolehcapaian](../accessibility/ms.md)
- **Keselamatan:** [Panduan Melaporkan Isu Keselamatan](../security/ms.md)

---

<div align="center">

Powered by Love ❤️ MontageSubs Community

</div>
