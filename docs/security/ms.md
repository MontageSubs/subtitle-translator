# Panduan Melaporkan Isu Keselamatan

Penterjemah Sari Kata Montage ialah perkhidmatan awam yang direka supaya boleh diakses tanpa pendaftaran atau log masuk, dengan privasi sebagai terasnya. Oleh kerana sesiapa sahaja boleh menggunakannya, sumber yang menjadi sandarannya mesti dilindungi supaya kekal tersedia secara adil untuk semua. Kami melakukannya dengan perlindungan penyalahgunaan sendiri yang menggunakan semakan berperingkat, dan kami mengambil keselamatannya dengan serius.

Kami menghargai sesiapa yang meluangkan masa mengenal pasti potensi kerentanan dan melaporkannya dengan bertanggungjawab. Usaha anda membantu menjaga keselamatan dan kebolehpercayaan perkhidmatan untuk seluruh komuniti.

Panduan ini menerangkan jenis isu yang patut dilaporkan, cara melaporkannya secara peribadi, dan apa yang boleh dijangka selepas laporan dihantar.

## Apa yang Dikira Isu Keselamatan

Isu keselamatan ialah kerentanan yang boleh membahayakan pengguna atau perkhidmatan. Kelemahan pada perlindungan penyalahgunaan amat menarik minat kami, kerana ia melindungi sumber yang dikongsi semua orang. Contohnya:

- Mendapat akses tanpa kebenaran ke sistem dalaman.
- Memintas atau melemahkan had kadar atau perlindungan penyalahgunaan, misalnya untuk menggunakan lebih daripada bahagian yang adil.
- Menyebabkan pengguna sah disekat secara tersilap.
- Menggunakan permintaan kecil untuk menghabiskan sumber bersama secara tidak seimbang.
- Menyuntik skrip atau kandungan berniat jahat ke dalam halaman, pratonton sari kata atau hasil terjemahan (contohnya melalui skrip merentas tapak).
- Mendedahkan maklumat sensitif, seperti kunci API atau token akses.
- Mengeksploitasi kecacatan logik yang boleh membawa akibat keselamatan serius.

Tak pasti sama ada sesuatu layak? Kami lebih rela mendengarnya. Sila gunakan saluran pelaporan peribadi yang diterangkan di bawah.

## Cara Melaporkan Kerentanan Secara Peribadi

Sila jangan dedahkan isu keselamatan melalui GitHub Issues, GitHub Discussions atau saluran sembang awam. Laporan awam boleh mendedahkan pengguna dan perkhidmatan kepada risiko sebelum pembaikan tersedia.

Sebaliknya, [sertai komuniti kami](../community/ms.md) dan hubungi penyelenggara utama atau pentadbir komuniti melalui mesej peribadi. Ini cara terpantas untuk menghubungi kami. Anda tak perlu berkongsi semua butiran serta-merta. Mesej ringkas yang memberitahu anda ada kebimbangan keselamatan sudah cukup untuk memulakan perbualan. Setelah mereka mengesahkan boleh berbincang secara peribadi, anda boleh menghantar laporan penuh.

Jika sembang tidak sesuai bagi anda, atau anda lebih suka GitHub, anda juga boleh menggunakan [pelaporan kerentanan peribadi](https://github.com/MontageSubs/subtitle-translator/security/advisories/new). Sila hantar juga mesej ringkas dalam sembang supaya kami perasan lebih cepat.

## Apa yang Perlu Disertakan dalam Laporan

Untuk membantu kami memahami dan menyiasat isu ini, sertakan sebanyak yang boleh daripada yang berikut:

- **Penerangan isu:** Apa yang anda temui, dan kenapa anda percaya ia berisiko dari segi keselamatan?
- **Langkah mengulangi:** Sertakan langkah yang jelas berserta contoh yang berkaitan. Jika fail sari kata atau permintaan diperlukan, gunakan kandungan yang anda cipta sendiri, bukan kepunyaan orang lain.
- **Versi dan persekitaran terjejas:** Versi semasa boleh dilihat dengan mengklik nombor versi di bahagian bawah aplikasi. Jika boleh, sertakan juga penyemak imbas dan versinya.
- **Potensi impak:** Apa yang boleh dilakukan penyerang dengan mengeksploitasi isu ini?
- **Pilihan kredit:** Beritahu kami bagaimana anda mahu dikreditkan, atau jika anda lebih suka kekal tanpa nama.

Jangan risau jika tak dapat memberi setiap butiran. Apa sahaja yang boleh dikongsi akan membantu siasatan kami.

## Apa yang Berlaku Selepas Anda Melapor

Sebagai projek yang diselenggara komuniti, kami tidak dapat menjamin tempoh respons yang tetap. Kami akan cuba sedaya upaya mengakui penerimaan laporan anda, menyiasat isu itu dan berusaha membaikinya secepat mungkin.

Apabila pembaikan siap, kami akan mengeluarkannya dan memaklumkan anda. Kami mungkin juga menghubungi anda jika perlukan maklumat atau penjelasan lanjut.

Sementara itu, sila rahsiakan kerentanan itu dan sebarang butiran yang boleh mengenal pasti atau mengulanginya sehingga pembaikan dikeluarkan.

## Pendedahan dan Kredit

Setelah pembaikan tersedia, kami mungkin menyiarkan penerangan ringkas tentang kerentanan itu dan cara ia ditangani.

Jika anda mahu dikreditkan, kami dengan senang hati mengiktiraf sumbangan anda dalam pendedahan tersebut. Kami hanya akan berbuat demikian dengan kebenaran anda, dan kami tidak sekali-kali menyiarkan maklumat peribadi anda tanpa persetujuan. Kredit juga boleh berupa tempat di halaman [Penghargaan](../acknowledgements/ms.md) kami, sekali lagi hanya jika anda mahu.

## Garis Panduan Pengujian

Sila hadkan pengujian anda kepada apa yang perlu untuk mengesahkan isu. Kami minta anda mengelak tindakan yang boleh menjejaskan pengguna lain atau kestabilan perkhidmatan.

Khususnya, sila jangan:

- Menjalankan imbasan automatik atau menghantar permintaan dalam jumlah besar ke perkhidmatan, kerana ini boleh menghabiskan sumber bersama. Jika pengujian perlindungan penyalahgunaan nampaknya memerlukan jumlah besar, terangkan pendekatan anda dan tanya kami dahulu.
- Mengganggu perkhidmatan atau menghalang pengguna lain daripada menggunakannya.
- Menggunakan kejuruteraan sosial terhadap penyelenggara atau ahli komuniti lain.

Jika anda tidak pasti sama ada sesuatu ujian wajar, sila tanya kami secara peribadi sebelum meneruskan.

## Versi yang Disokong

Pembaikan keselamatan dikeluarkan untuk versi terkini aplikasi web dan perkhidmatan. Kami tidak menyelenggara versi lama secara aktif, jadi pastikan anda menggunakan versi terkini dan semak sama ada isu masih wujud sebelum menghantar laporan.

## Di Luar Skop

Isu berikut berada di luar skop proses pendedahan ini:

- Kerentanan pada perkhidmatan pihak ketiga yang kami bergantung kepadanya, termasuk penyedia pengehosan, enjin terjemahan dan platform komuniti. Sila laporkan isu ini terus kepada penyedia berkenaan.
- Dapatan alat automatik yang tidak menunjukkan isu keselamatan yang boleh diulang atau impak bermakna.
- Serangan penafian perkhidmatan dan serangan volum tinggi yang lain sebagai serangan semata-mata. Kelemahan pada perlindungan kami yang didedahkan oleh serangan sedemikian tetap dalam skop.
- Kejuruteraan sosial dan serangan fizikal.

---

## Terima Kasih

Keselamatan ialah tanggungjawab bersama, dan kami tidak dapat melakukannya tanpa mereka yang cukup prihatin untuk membantu.

Sama ada anda menemui kerentanan, membantu kami menyiasat sesuatu isu, atau sekadar meluangkan masa melaporkan sesuatu yang nampak tidak kena, kami benar-benar menghargai sumbangan anda.

Terima kasih kerana membantu menjadikan Penterjemah Sari Kata Montage tempat yang lebih selamat dan lebih baik untuk semua.
