# Brak dostępu do usługi? Przyczyną może być filtr DNS

Zaplecze Tłumacza napisów Montage działa na Cloudflare Workers. Jako punkt wejścia do usługi używamy darmowej domeny drugiego poziomu `sub.qzz.io`, a reguły zapory na tej domenie chronią ją przed nadużyciami. Wybraliśmy darmową domenę, bo chcemy utrzymać koszty na jak najniższym poziomie, żeby ten niekomercyjny projekt mógł działać jak najdłużej.

Niektóre filtry DNS, na przykład listy subskrybowane w AdGuard lub Pi-hole, takie jak „HaGeZi's Badware Hoster Blocklist", traktują `qzz.io` jako domenę ryzykowną. Można to zrozumieć: każdy może tam zarejestrować subdomenę, a niektórzy mogą umieszczać na swoich szkodliwe treści. My niczego takiego nie hostujemy, a nasz kod źródłowy jest otwarty dla każdego, kto chce go sprawdzić.

## Jeśli przekierowano cię tutaj

Najprawdopodobniej trafiasz na tę stronę, bo twój DNS blokuje `sub.qzz.io`, czyli domenę, przez którą cię obsługujemy. Jeśli możesz, dodaj `sub.qzz.io` do listy dozwolonych. Nie musisz odblokowywać całego `qzz.io`: nie korzystamy z cudzych subdomen i nie możemy wypowiadać się o tym, co inni tam hostują.

## Jeśli nie używasz filtra DNS

Blokować może dostawca sieci albo inny element twojego połączenia. [Dołącz do społeczności](../community/pl.md) i opisz, co widzisz. Członkowie społeczności chętnie pomogą ustalić, co się dzieje, a twoje zgłoszenia pomagają nam zrozumieć, jak powszechny jest problem.

Przepraszamy za kłopot i dziękujemy za cierpliwość.
