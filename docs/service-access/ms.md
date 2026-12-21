# Tidak dapat menghubungi perkhidmatan? Mungkin penapis DNS anda puncanya

Bahagian belakang Penterjemah Sari Kata Montage berjalan di Cloudflare Workers. Kami menggunakan domain peringkat kedua percuma `sub.qzz.io` sebagai pintu masuk perkhidmatan, dan peraturan tembok api pada domain itu melindunginya daripada penyalahgunaan. Domain percuma dipilih supaya kos serendah mungkin, agar projek bukan untung ini boleh terus hidup selama yang boleh.

Sesetengah penapis DNS, contohnya senarai langganan AdGuard atau Pi-hole seperti “HaGeZi's Badware Hoster Blocklist”, menganggap `qzz.io` domain berisiko. Itu boleh difahami: sesiapa boleh mendaftar subdomain di situ, dan mungkin ada yang mengehos kandungan berbahaya. Kami tidak mengehos apa-apa seumpama itu, dan kod sumber kami terbuka untuk disemak.

## Jika anda dihantar ke sini

Besar kemungkinan DNS anda menyekat `sub.qzz.io`, domain yang kami gunakan untuk melayani anda. Kalau boleh, tambahkan `sub.qzz.io` ke senarai dibenarkan. Tak perlu nyahsekat seluruh `qzz.io`: kami tidak menggunakan subdomain orang lain, dan kami tidak boleh menjamin apa yang mereka hoskan di sana.

## Jika anda tidak menggunakan penapis DNS

Mungkin penyedia rangkaian anda atau bahagian lain dalam sambungan yang menyekatnya. [Sertai komuniti kami](../community/ms.md) dan ceritakan apa yang anda alami. Ahli komuniti sedia membantu mencari puncanya, dan laporan anda turut membantu kami mengetahui seluas mana masalah ini.

Maaf atas kesulitan, dan terima kasih kerana bersabar.
