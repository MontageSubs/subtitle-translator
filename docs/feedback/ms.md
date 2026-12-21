# Maklum Balas & Cadangan

Jumpa pepijat atau ada idea penambahbaikan? Beritahu kami.

<div align="center">

| [Laporkan Pepijat](https://github.com/MontageSubs/subtitle-translator/issues/) | [Sertai Perbincangan](https://github.com/MontageSubs/subtitle-translator/discussions/) |
| :---: | :---: |

</div>

Bahagian di bawah merangkumi masalah lazim dan apa yang patut disertakan dalam laporan.

---

## Masalah Terjemahan

Masalah terjemahan umumnya terbahagi kepada dua jenis.

**1. Terjemahannya tak sedap dibaca**

Ayat janggal, pilihan kata yang tersasar dan kesalahan tatabahasa selalunya bergantung pada enjin terjemahan dan konteks yang diterimanya. Cuba yang berikut:

- **Glosari**: Tetapkan cara nama dan istilah tertentu diterjemah supaya konsisten di seluruh fail. Ciri ini sudah kami sesuaikan untuk pelbagai enjin.
- **Kesan istilah**: Gunakan model terbina dalam untuk mengekstrak nama secara automatik dan membina glosari bagi bahasa yang disokong, supaya nama watak tidak bertukar-tukar. (Nota: Antara bahasa yang berhuruf Rumi, nama lazimnya tidak berubah, jadi ciri ini tidak tersedia untuk pasangan bahasa begitu.)
- **Beri konteks**: Ceritakan babak atau pokok dialog supaya enjin ada latar belakang (contohnya, “Ini kisah kasih sayang seorang ibu dan satu misi menyelamat. Rachel sanggup buat apa saja demi anaknya.”). Ruangan ini untuk maklumat latar, bukan arahan kepada AI. Elakkan permintaan seperti “terjemah dengan lebih natural”.
- **Sela babak (terjemahan peringkat babak)**: Enjin boleh terlupa butiran awal apabila memproses teks panjang. Sebab itu kami membahagikan sari kata kepada beberapa bahagian mengikut tetapan Sela babak (lalai 30 saat). Bagi episod yang kurang 500 baris dialog, sela 15 saat selalunya lebih elok. Nilainya boleh ditetapkan dari 0 hingga 99,999 saat. Pada 0, setiap baris diterjemah sendirian dan hasilnya kurang bersambung. Kalau sela terlalu besar, enjin pula mungkin hilang fokus dan mutu turut terjejas.
- **Tukar enjin** dan lihat sama ada enjin lain lebih serasi dengan bahasa atau gaya tersebut.

**2. Ada yang tak kena pada hasil terjemahan**

Jika teks asal muncul dalam terjemahan, tanda baca tersalah letak atau ada baris yang tidak diterjemah, puncanya mungkin pada kod kami.

Sebelum menterjemah, kami cantumkan baris yang berkaitan menjadi ayat lengkap, kemudian memecahkan semula hasilnya mengikut segmen asal. Perbezaan struktur ayat dan format sari kata kadangkala menimbulkan masalah dalam proses ini.

Kami tidak menyimpan fail sari kata atau hasil terjemahan di pelayan, jadi fail asal diperlukan untuk mengulangi masalah itu. Dalam laporan, sertakan:

- Fail sari kata asal.
- Bahasa sasaran dan tangkapan skrin tetapan anda.
- Log terjemahan di bawah butang muat turun.
- Baris yang bermasalah dan apa yang anda jangka patut keluar.

**Tentang log terjemahan:** Ruang log mengandungi maklumat diagnostik bagi tugasan semasa. Demi privasi, log dihantar terus daripada enjin terjemahan ke penyemak imbas anda dan tidak dapat dilihat oleh pembangun. Kalau disertakan dalam laporan, siasatan kami jadi jauh lebih mudah.

Log tidak disimpan secara kekal. Ia hilang jika halaman dimuat semula atau tugasan baharu dimulakan, jadi salin atau simpan dahulu.

**Apabila sebahagian kandungan tidak diterjemah**

Jika sari kata asal mengandungi beberapa bahasa, enjin mungkin sukar mengenal pasti bahasa input lalu melangkau sebahagian kandungan.

Contohnya, apabila dialog yang bertukar-tukar antara bahasa Inggeris dan Sepanyol diterjemah ke bahasa Perancis, “Kesan automatik (dalam talian)” pun mungkin gagal membezakannya. Enjin faham satu bahasa tetapi terlepas yang satu lagi, maka ada baris tertinggal.

Kami sudah cuba beberapa cara, namun pertukaran bahasa yang kerap masih boleh bermasalah. Mengecilkan Sela babak sambil menggunakan “Kesan automatik (dalam talian)” mungkin membantu. Cuma ingat, sela yang terlalu kecil menyukarkan enjin mengikuti perbualan.

**Satu petua berguna:** Enjin yang direka terutamanya untuk bahasa Inggeris selalunya lemah dengan bahasa lain, sedangkan enjin untuk bahasa lain biasanya faham bahasa Inggeris. Kalau sari kata anda bercampur bahasa Inggeris dan satu bahasa lain (contohnya Sepanyol), cuba tetapkan bahasa input kepada bahasa lain itu. Enjin mungkin dapat mengendalikan kedua-duanya dengan lebih baik.

## Masalah Sambungan

Ada pengguna melaporkan tidak dapat membuka atau menggunakan perkhidmatan. Puncanya biasanya salah satu daripada dua.

Pertama, masalah rangkaian. Sambungan mungkin tamat masa atau pelayan kami tidak dapat dicapai. Kami sudah sedaya upaya menjimatkan data dan mengurangkan kelewatan, tetapi keadaan rangkaian di sesetengah kawasan masih boleh mengganggu.

Kedua, penyekat iklan dan penapis DNS. Sesetengahnya tersilap menyekat subdomain pelayan kami hingga perkhidmatan tidak berfungsi.

Jika tidak dapat bersambung, lihat [Tidak dapat menghubungi perkhidmatan? Mungkin penapis DNS anda puncanya](../service-access/ms.md).

## Antara Muka & Fungsi

Kalau ada yang tidak berjalan seperti sepatutnya atau butang tidak memberi respons, beritahu kami.

Pratonton sari kata ialah sebuah [editor](../subtitle-editor/ms.md) kecil dalam penyemak imbas anda yang mengurus penukaran format dan keserasian secara serta-merta. Sebelum melapor, pastikan anda menggunakan versi terkini: klik nombor versi di bahagian bawah halaman dan tunggu beberapa saat untuk semakan kemas kini. Mungkin ia sudah dibaiki. Jika masih berlaku, sertakan nombor versi dalam laporan.

## Kerentanan Keselamatan

Jika anda menemui kerentanan keselamatan atau kecacatan logik yang serius, hubungi pembangun utama secara peribadi, jangan siarkan di GitHub Issues atau saluran awam. Dengan itu kami sempat menyiasat dan membaikinya sebelum butirannya tersebar. Lihat [Panduan Melaporkan Isu Keselamatan](../security/ms.md).

---

## Di Mana Nak Lapor

**GitHub Issues**

[GitHub Issues](https://github.com/MontageSubs/subtitle-translator/issues/) ialah saluran utama untuk laporan pepijat dan menjejak pembaikan.

**Platform Komuniti**

Tiada akaun GitHub? Hubungi kami melalui sembang komuniti. Lihat [Sertai komuniti kami](../community/ms.md).

**GitHub Discussions**

Gunakan [GitHub Discussions](https://github.com/MontageSubs/subtitle-translator/discussions/) untuk berkongsi pengalaman, bertukar idea dan mencadangkan penambahbaikan. Laporan pepijat tempatnya di Issues.

Kalau bercadang menyertai komuniti, luangkan masa membaca [Kod Etika](../code-of-conduct/ms.md).

---

## Terima Kasih atas Bantuan Anda

Terima kasih kerana sudi melaporkan masalah dan membantu kami menambah baik projek ini.

Setiap pepijat yang dibaiki dan setiap maklum balas menggerakkan projek ke hadapan. Beban ini bukan dipikul penyelenggara seorang. Pengguna yang melapor, berkongsi pengalaman dan memberi idea turut berjasa menjadikan alat ini lebih baik. Itulah yang menjadikan projek sumber terbuka usaha bersama.
