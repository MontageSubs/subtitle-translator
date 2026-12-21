# Nem éred el a szolgáltatást? Lehet, hogy a DNS-szűrőd az oka

A Montage Feliratfordító háttérrendszere a Cloudflare Workers platformon fut. A szolgáltatás belépési pontjaként az ingyenes másodszintű `sub.qzz.io` domaint használjuk, és az ezen a domainen beállított tűzfalszabályok védik a visszaélések ellen. Azért választottunk ingyenes domaint, mert a költségeket a lehető legalacsonyabban szeretnénk tartani, hogy ez a nonprofit projekt minél tovább működhessen.

Egyes DNS-szűrők, például azok a listák, amelyekre AdGuard- vagy Pi-hole-felhasználók iratkoznak fel, mint a „HaGeZi's Badware Hoster Blocklist”, a `qzz.io`-t veszélyes domainnek tekintik. Ez érthető: ott bárki regisztrálhat aldomaint, és előfordulhat, hogy valaki káros tartalmat tárol az övén. Mi ilyet nem üzemeltetünk, és a forráskódunk bárki számára megtekinthető.

## Ha ide irányítottak

Valószínűleg azért jutottál erre az oldalra, mert a DNS-ed blokkolja a `sub.qzz.io`-t, azt a domaint, amelyen keresztül kiszolgálunk. Ha lehet, add hozzá a `sub.qzz.io`-t az engedélyezőlistádhoz. Nem kell az egész `qzz.io`-t feloldanod: nem használunk mások aldomainjeit, és arról sem tudunk nyilatkozni, hogy mások mit üzemeltetnek ott.

## Ha nem használsz DNS-szűrőt

Lehet, hogy az internetszolgáltatód vagy a kapcsolatod valamely más pontja blokkolja a hozzáférést. Kérjük, [csatlakozz a közösségünkhöz](../community/hu.md), és mondd el, mit látsz. A közösség tagjai szívesen kiderítik, mi történik, a jelzéseidből pedig mi is megtudjuk, mennyire elterjedt a probléma.

Elnézést a kellemetlenségért, és köszönjük a türelmedet.
