# Adatvédelmi irányelvek

Ezek az adatvédelmi irányelvek a **Montage Feliratfordítóra** vonatkoznak. Nem a MontageSubs közösség átfogó adatvédelmi szabályzata, de ugyanazokat az alapelveket követjük: **beépített adatvédelem, nyitottság és átláthatóság**.

## Az eszköz mögötti adatvédelmi filozófia

Szeretetből dolgozó, nyílt forráskódú feliratközösség vagyunk. Ezt a fordítóeszközt önkéntes közreműködők tartják fenn, akik az idejüket, tudásukat és erőforrásaikat adják hozzá, és azért készült, hogy mindenkinek szolgáljon, aki szereti a feliratokat.

A „beépített adatvédelmet” az eszköz alapfeltételének tekintjük: **nincs fiók, nincs felhasználói profilozás, és a feliratok tartalmát nem őrizzük meg**. A célunk, hogy a magánszférádat a lehető legnagyobb mértékben védjük, miközben jó minőségű fordítást nyújtunk.

## Hogyan kezeljük az adataidat

### 1. Alapállapot: csak azzal foglalkozunk, amit a fordítás megkövetel

Elkötelezettek vagyunk amellett, hogy minden felhasználónak a legmagasabb szintű adatvédelmet nyújtsuk. **Az alább leírt automatikus védelmi mechanizmusok által jelzett rendellenes tevékenység esetét leszámítva semmilyen veled kapcsolatba hozható nyomot nem hagyunk az adatbázisunkban.**

A gyakorlatban ez azt jelenti:

- **Nincs regisztráció vagy bejelentkezés**: a szolgáltatás bejelentkezés és regisztráció nélkül használható. Nem gyűjtjük az e-mail-címedet, a nevedet vagy hasonló adatot.
- **Nincs felhasználói profilozás**: nonprofit szervezet vagyunk, ezért nincs érdekünk abban, hogy profit céljából felhasználói profilokat építsünk vagy viselkedési adatokat elemezzünk.
- **Nincs kereskedelmi hirdetés**: a hirdetések mindenféle formája adatvédelmi kockázatot hordoz. Nem integrálunk semmilyen kereskedelmi hirdetést, így a hirdetéskövetéssel járó kockázatokat már a gyökerénél kiiktatjuk.
- **Nincsenek sütik**: a süti egy apró, tartósan a böngészőben tárolt adat, amelyet gyakran a bejelentkezés fenntartására vagy webhelyek közötti követésre használnak. A fordítószolgáltatásunk nem támaszkodik sütikre, mert a bejelentkezés nélküli használat, a profilozás hiánya és a hirdetésmentesség mellett eleve szükségtelenek.
- **A feliratokat nem őrizzük meg**: a feliratok áthaladnak a szerverünkön, és továbbítjuk őket a külső szolgáltatónak. **Soha nem kerülnek be az adatbázisunkba**, a feldolgozás végén pedig visszakapod őket. Csak azt tudjuk, hány fordítás készült el ma, azt nem, hogy mit fordítottak.
- **A feliratelőzményeid fölött te rendelkezel**: a fordítási előzményeid kizárólag a böngésződ helyi tárolójában vannak (IndexedDB-n és localStorage-on keresztül), nem szinkronizálódnak sem a felhővel, sem a szervereinkkel. Ezeket a bejegyzéseket bármikor törölheted.

**A fenti vállalások mellett csak a legszükségesebb információ halad át a szerverünkön:**

- **A fordításra beküldött feliratok**: nem őrizzük meg őket. A szerverünk továbbítja a külső szolgáltatónak, a feldolgozás végén pedig visszaadja neked.
- **Egy visszaélés elleni azonosító**: ez csak akkor kerül az adatbázisba, ha a rendszer rendellenes tevékenységet észlel, hogy a szolgáltatás elérhető maradjon (lásd alább).

### 2. Automatikus védelem a szolgáltatás elérhetőségéért

Normál használat során az adatbázisunk nem őriz olyan bejegyzést, amely a látogatásaidhoz, az IP-címedhez vagy bármilyen azonosításra alkalmas adatodhoz kapcsolódna.

Csak ha a visszaélés elleni rendszerünk rendellenes tevékenységet észlel, ment a szerver egy, a gyanús forgalomhoz tartozó **visszaélés elleni azonosítót** az adatbázisba. Az azonosítót a legutóbbi rendellenes tevékenység után legfeljebb 40 napig őrizzük, és szükséges sebességkorlátozásra vagy a forgalom automatikus blokkolására használjuk. A megőrzött adat minimalizálása érdekében az azonosítót az IP-címből és egy karaktersorozatból képezzük, az IP-címet pedig nem tároljuk egyszerű szövegként az adatbázisban. Még az adatbázis feltörése esetén is nagyon nehéz volna az azonosítóból visszafejteni az IP-címedet. Az azonosítót soha nem tesszük közzé, és az időszak végén automatikusan törlődik.

Röviden: amíg a visszaélés elleni rendszer nem jelöli rendellenesnek a látogatásodat, a hozzáférési adataid nem kerülnek az adatbázisunkba.

### 3. Műszaki naplózás

A fordítószolgáltatás Cloudflare Workeren fut. A naplózási elveink a következők:

- **Fordítószolgáltatás**: alapértelmezetten nem rögzít részletes kérésnaplót. Csak rendszerhiba elhárításakor, vagy másképp meg nem előzhető rosszindulatú visszaélésre reagálva kapcsoljuk be átmenetileg a megfigyelési naplózást. Ebben az időszakban a naplók tartalmazhatnak technikai metaadatokat, például IP-címeket és böngészőadatokat. Csak a jogosult karbantartók érik el őket, külső félnek nem adjuk ki őket, és amint a probléma megoldódik, kikapcsoljuk őket.
- **Fordítási naplók**: a feliratfordítás közben keletkező naplók csak a böngésződben tárolódnak, ahol csak te láthatod őket, és ideiglenesen maradnak meg. Ha egy fordítási hibát ki kell vizsgálni, megkérhetünk, hogy oszd meg a vonatkozó naplót. Mivel tartalmazhatja a feliratod szövegét, alapértelmezés szerint mi nem férünk hozzá. Csak akkor kérhetjük el, ha egy fordítási problémában segítünk, és te döntöd el, megosztod-e.

## Hogyan kezelik az adataidat harmadik felek

Az eszköz az alábbi platformokon fut, illetve az alábbi külső szolgáltatásokat használja, mindegyik saját naplókkal és szabályzattal rendelkezik. Ezek a platformok és szolgáltatások világszerte működnek, ezért az adatok az Egyesült Államokba, az Egyesült Királyságba, az Európai Unióba és más régiókba is eljuthatnak.

### 1. Infrastruktúra-platformok

- **GitHub**: ez tárolja a weboldalt és telepíti a kódot. [Adatvédelmi irányelvek](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement)
- **Cloudflare**: ez futtatja a fordítási közvetítőt; biztosítja a visszaélések észlelését és a sebességkorlátozást, az eszköz egyes részeihez a CDN-szolgáltatást, némi statikus erőforrás-tárhelyet, az állapotinformációkat és az emberi ellenőrzést; a rendellenes hozzáférések visszaélés elleni azonosítóit pedig csak egy adatbázisban tárolja. Ezeket az azonosítókat semmilyen más platformmal nem osztjuk meg. [Adatvédelmi irányelvek](https://www.cloudflare.com/privacypolicy/)
- **Turso**: csak a fordítások és a hibatípusok számát tárolja, személyes adat nélkül.

### 2. Fordítószolgáltatók

Közvetítő (relay) architektúrát használunk: a feliratod tartalmát a böngésződben és a szerverünkön dolgozzuk fel, mielőtt továbbítjuk a szolgáltatóknak. Ők a mi szerverünktől kapják a kéréseket, nem az IP-címedet. Az alábbi szolgáltatóknak továbbítjuk a lefordítandó szöveget, a szószedetet, a háttérjegyzeteket és más kapcsolódó információkat. A böngésződ típusát (User-Agent) is továbbíthatjuk, hogy a szolgáltatás elérhetőségét biztosítsuk.

- **Támogatott szolgáltatások és adatvédelmi irányelveik**: [Google](https://policies.google.com/privacy?hl=hu), [DeepL](https://www.deepl.com/privacy), [Microsoft](https://www.microsoft.com/hu-hu/privacy/privacystatement).
- **Fontos kockázati tudnivaló**: ha a feliratot átadtuk egy szolgáltatónak, a kezelését a szolgáltató saját szabályzata határozza meg. Egyes szolgáltatók a beküldött adatokat a modelljeik fejlesztésére vagy tanítására használhatják. **Kérjük, ne küldj be érzékeny személyes adatot, üzleti titkot vagy erősen privát anyagot tartalmazó feliratot**, mert a beküldés után az adatok kikerülnek az irányításunk alól.

### 3. Beágyazott beszélgetőfórum

Az eszközben a beszélgetőfórumhoz a [giscus](https://giscus.app/) szolgáltatást használjuk. A weboldala szerint a giscus nyílt forráskódú projekt, amely nem követi a felhasználókat, nem jelenít meg hirdetéseket, ingyenes, és nem igényel adatbázist. A beszélgetések tartalma a GitHub Discussions-ben tárolódik, és a GitHub adatvédelmi szabályzata vonatkozik rá. A giscus.app oldalt a Vercel üzemelteti, ezért a Vercel is az egyik érintett külső szolgáltató lehet, amikor a beszélgetőfórumot használod. Lásd a [Vercel adatvédelmi irányelveit](https://vercel.com/legal/privacy-policy).

### 4. Böngészőben futó helyi modellek

A fordítási minőség javítására néhány nyílt forráskódú modellt használunk, amelyek helyben, a böngésződben futnak. A modellek feldolgozása a böngésződben történik, és semmilyen adatot nem küld szerverre. A szolgáltatás minőségének és stabilitásának megőrzéséhez, a tesztelt, kompatibilis verziók elérhetőségéhez és a külső követés kockázatának csökkentéséhez a modelleket a saját statikus erőforrás-szerverünkön tároljuk, amely a Cloudflare-en fut.

Ha a statikus erőforrás-szerverünk nem elérhető, a böngésződ közvetlenül a külső szolgáltatókhoz kapcsolódhat a modellek letöltéséhez vagy frissítéséhez. Jelenleg ilyen a [Hugging Face](https://huggingface.co/privacy) és a GitHub. A részletekért olvasd el az adatvédelmi irányelveiket.

## Jogaid és a jogszabályoknak való megfelelés

- **Hozzáférési és törlési jog**: mivel nem hozunk létre felhasználói fiókokat, személyes profil sem létezik. Ha úgy gondolod, hogy a hozzáférésedet tévesen jelölték rendellenesnek, és emiatt „visszaélés elleni azonosító” keletkezett, az alábbi elérhetőségeken megadhatod az IP-címedet, és azonnal töröljük.
- **A helyi adatok feletti rendelkezés**: a helyben tárolt fordítási bejegyzéseket bármikor törölheted a böngésződ beállításaiban vagy az eszköz Előzmények oldalán.
- **Kiskorúak védelme**: a szolgáltatás nem 13 év alatti gyermekeknek szól, és azoknak sem, akik nem érik el az adott helyi jog által előírt magasabb korhatárt. Ha egy szülő vagy gondviselő azt fedezi fel, hogy a gyermeke személyes adatot küldött be, kérjük, haladéktalanul keressen minket az alábbi csatornákon.
- **A követési jelzések**: mivel minden felhasználóra mindig a legmagasabb adatvédelmi szintet alkalmazzuk, a „Do Not Track” (DNT) és a Global Privacy Control (GPC) jelzések nem változtatnak a szolgáltatás működésén, hiszen eleve nem követünk.

## Átláthatóság

A bizalomnak ellenőrizhetőnek kell lennie, nem csupán ígéretnek. Az átláthatósági vállalásunkhoz híven az eszköz [forráskódja](https://github.com/MontageSubs/subtitle-translator) teljesen nyitott, és közvetlenül a GitHub Actions segítségével települ. Átnézheted a kódot, hogy ellenőrizd az adatvédelmi megoldásainkat, és megbizonyosodj a vállalásaink valódiságáról.

## Kapcsolat

- **Hiba bejelentése**: a bejelentés módját és helyét a [Visszajelzés és javaslatok](../feedback/hu.md) oldalon találod.
- **Adatvédelmi kapcsolattartás**: általános kérdésekhez nyiss egy GitHub-hibajegyet. Érzékeny információt, például az IP-címedet érintő ügyben privát üzenetben keress meg egy karbantartót a [Csatlakozz a közösségünkhöz](../community/hu.md) oldalon lévő csevegéseken keresztül. Ezzel hozzájárulsz ahhoz, hogy az információt a kérésed feldolgozására használjuk, például a megfelelő azonosító törlésére.


**Miért nincs nyilvános e-mail-cím?**  
Önkéntesek által fenntartott kis nyílt forráskódú projektként a közösségi platformjainkon belüli közvetlen kommunikációt részesítjük előnyben. Így elkerüljük a spamet, a problémák pedig hatékonyan a megfelelő közreműködőhöz jutnak. Ha a jövőben létrehozunk egy szervezeti e-mail-címet, ezt a részt frissítjük.

---

**Hatálybalépés dátuma:** 2026. november 20.

**Verziótörténet:** [A módosítások története](https://github.com/MontageSubs/subtitle-translator/commits/main/docs/privacy/en.md)

**Irányadó változat:** Az irányelvek mérvadó változata az angol és a kínai szöveg. Bármely más nyelvű fordítás csak tájékoztató jellegű.
