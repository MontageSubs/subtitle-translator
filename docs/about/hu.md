# A Montage Feliratfordítóról

A Montage Feliratfordító egy ingyenes, nyílt forráskódú feliratfordító, amelyet a MontageSubs közösség fejleszt és üzemeltet. SRT, VTT és ASS feliratokat fordít több mint 200 nyelv között, és az MKV videókból magukat a feliratokat is ki tudja nyerni. Nincs regisztráció, nincs reklám, és senki sem követ.

## Kik vagyunk

A MontageSubs egy nonprofit közösség, amelyet film- és sorozatrajongók, feliratkészítők és fejlesztők alkotnak. Fontosak nekünk a feliratozás apró részletei: a fordítás minősége, a pontos időzítés és a gondos tipográfia.

Közösségünknek saját fansubcsapata is van, a MontageSubs, amely teljesen kézzel készíti a feliratait. Ez aprólékos és lassú munka, egyetlen címen akár heteket is el lehet tölteni. Emiatt rengeteg filmhez és sorozathoz soha nem készül felirat, a nézők pedig vagy várnak, vagy beérik egy gyenge gépi fordítással.

## Miért építettük a Feliratfordítót

Valami köztes megoldást szerettünk volna: egy gyors, egyszerű eszközt, amely mindenkinek olvasható, rendezett fordítást ad, bonyolult beállítások és fizetőfal nélkül.

Pár belső szkripttel indult, amelyek fordítási vázlatokat készítettek a saját feliratkészítőinknek. Mivel valódi feliratozói munkából nőtt ki, megvan benne, amire a feliratkészítőknek szükségük van: feliratkinyerés videófájlokból, a hallássérülteknek szóló feliratok kezelése és az olvasási tempó ellenőrzése. Később csiszoltuk, és megnyitottuk mindenki előtt.

## Hogyan működik a fordítás

A legtöbb eszköz a feliratokat soronként küldi a fordítómotornak. Ilyenkor elvész a szövegkörnyezet, a több feliratblokkon átívelő mondatokat darabokban fordítja le, és a végeredmény természetellenes párbeszéd, következetlen szakkifejezések és rosszul megválasztott szavak lesznek.

A mi rendszerünk először összefűzi az összetartozó feliratokat teljes mondatokká, majd jelenetek szerint csoportosítja őket. Minden jelenet időbélyegek és formázás nélkül, összefüggő szövegként megy a motorhoz, hogy az az egész beszélgetést lássa.

A nehezebb rész ezután jön: a fordítást vissza kell illeszteni az eredeti idővonalra, vagyis a lefordított mondatokat szét kell osztani az eredeti feliratblokkok és időbélyegeik között. Ez különösen bonyolult azokban a nyelvekben, ahol nincsenek egyértelmű szóhatárok, például a kínaiban és a japánban. A fejlesztés nagy részét ebbe fektettük, hogy az időzítés és a szerkezet minden nyelvpárnál megmaradjon.

## Funkciók feliratozóknak

- **Jelenetszintű fordítás.** A motor teljes jeleneteket kap, nem különálló sorokat. Egy csúszka állítja, mennyire aprólékosan bontsuk a jeleneteket, így a tartalomhoz igazíthatod.
- **Kötelező szószedet.** A megadott nevek és szakkifejezések az egész fordításban egységesek maradnak, olyan motoroknál is, amelyek nem támogatják a szószedetet.
- **Eszközön futó névfelismerés.** Azoknál a nyelvpároknál, ahol a nevek máshogy íródnak, például angolról japánra, a böngésződben futó kisebb modell felismeri a neveket, és szószedetet készít, amit átnézhetsz.
- **Időzítés-visszaállítás és automatikus javítás.** A lefordított mondatok visszakerülnek az eredeti feliratok mellé, a motor hibáit, például a hiányzó vagy sérült részeket pedig automatikusan észleljük és kijavítjuk.
- **Feliratozói eszközök.** Feliratkinyerés közvetlenül MKV videókból, SDH-jegyzetek eltávolítása, dalszövegek megtartása az eredeti nyelven, valamint kétnyelvű feliratok vagy stílusos ASS-fájlok exportálása.
- **Beépített ellenőrzés.** Egy offline is működő feliratszerkesztő egymás melletti összehasonlítással jelzi a hiányzó fordításokat, a bent maradt eredeti szöveget, a túl hosszú sorokat és a túl gyors olvasási tempót. Lásd a [Feliratszerkesztő útmutatót](../subtitle-editor/hu.md).
- **Az adataid nálad maradnak.** A fordítási előzmények és a letöltött modellek a böngésződben maradnak, a felület pedig sok nyelven elérhető.

A funkciók mögötti technológiáról a [Fordítómotorok és modelltámogatás](../model-access/hu.md) oldalon olvashatsz.

## Nyelvtámogatás, és miért NMT-t használunk

Az eszköz több mint 200 nyelvet támogat. A széles lefedettség nem jelent azonos minőséget minden nyelvpárnál, és néhol még van mit javítani. A közösségi visszajelzések alapján folyamatosan csiszoljuk az eredményt.

Gyakran megkérdezik tőlünk, miért nem használunk nagy nyelvi modellt (LLM-et), vagyis „MI-t”. Az LLM-ek általában jobban fordítanak, de egy átlagos feliratfájl nagyjából 1500 sor, és ennyit minden felhasználónak feldolgozni túl drága lenne egy ingyenes közösségi szolgáltatásnak, a minőségi javulás pedig nem igazolja a költséget.

Ezért a neurális gépi fordítást (NMT) választottuk, és sokat fektettünk a körülötte zajló feldolgozásba. A mai NMT-motorok átvettek az LLM-ek (MI) sok előnyéből: gyors válasz, alacsony költség, és a régi gépi fordításhoz képest jóval kevesebb merevség. A gyengeségük abban van, ahogyan a feliratokat általában kezelik: a hagyományos feliratfordító szolgáltatások szövegkörnyezet nélkül, többnyire soronként dolgoznak, és a megfogalmazás gyakran elcsúszik a jelentéstől. Erre a jelenetszintű fordítás a válaszunk, kiegészítve a kötelező szószedettel, a névfelismeréssel, az időzítés-visszaállítással és az automatikus javítással. A projekt kódjának nagy része ez a munka, és ennek köszönhetően tudjuk az NMT-ből kihozni a maximumot. Ha az LLM-ek költsége eléggé lecsökken, szívesen támogatni fogjuk őket, és örülünk az API-kreditek vagy más erőforrások felajánlásának. A részleteket a [Közreműködés](../contribute/hu.md) oldalon találod.

## Adatvédelem és átláthatóság

Az eszközhöz nem kell fiók, nincs benne reklám, és nem készít profilt a felhasználókról, nem követi őket. Nem használunk sütiket. A feliratok csak azért haladnak át a szerverünkön, hogy elérjék a fordítómotort, és soha nem kerülnek tárolásra.

A forráskód teljesen nyílt, az oldal pedig közvetlenül a GitHub Actionsből települ, így bárki ellenőrizheti, hogyan működik. A részletek az [Adatvédelmi irányelvekben](../privacy/hu.md) vannak.

## Korlátok és a szolgáltatás elérhetősége

A projektet önkéntesek tartják fenn a szabadidejükben. Igyekszünk stabilan működtetni, de nonprofit kezdeményezésként nem tudunk megszakítás nélküli elérhetőséget garantálni. Karbantartás, a külső szolgáltatók változásai vagy a fenntartók korlátozott ideje miatt átmeneti kiesések lehetnek, és köszönjük a megértésedet. A részletek a [Felhasználási feltételekben](../terms/hu.md) vannak.

Azt is őszintén ki kell mondani, hogy az eszköz nem helyettesíti egy hivatásos fordító szakértelmét. A célja az, hogy a jó feliratfordítás minél több emberhez eljusson: pár másodperc alatt egy teljes, rendezett és meglehetősen pontos feliratfájl. A gépi fordításban továbbra is lehetnek hibák, a bonyolult ASS-tipográfia pedig kézi igazítást kívánhat, ezért közzététel előtt nézd át az eredményt.

## Vegyél részt te is

A Montage Feliratfordító közösségi projekt, és minden hozzájárulásnak örülünk: kódnak, hibajelentésnek, ötletnek, a felület fordításának, közösségi segítségnek, API-krediteknek, vagy akár annyinak is, hogy másoknak ajánlod az eszközt.

- **Forráskód:** [GitHub-tároló](https://github.com/MontageSubs/subtitle-translator)
- **Közösség:** [Csatlakozz a közösségünkhöz](../community/hu.md)
- **Hogyan segíthetsz:** [Közreműködés](../contribute/hu.md)
- **A közösség szabályai:** [Magatartási kódex](../code-of-conduct/hu.md)
- **Akadálymentesség:** [Akadálymentességi nyilatkozat](../accessibility/hu.md)
- **Biztonság:** [Biztonsági rések bejelentési útmutatója](../security/hu.md)

---

<div align="center">

Powered by Love ❤️ MontageSubs Community

</div>
