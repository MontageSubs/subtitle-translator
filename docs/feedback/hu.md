# Visszajelzés és javaslatok

Hibát találtál, vagy van egy ötleted, mit lehetne jobbá tenni? Írd meg nekünk.

<div align="center">

| [Hiba bejelentése](https://github.com/MontageSubs/subtitle-translator/issues/) | [Csatlakozás a beszélgetéshez](https://github.com/MontageSubs/subtitle-translator/discussions/) |
| :---: | :---: |

</div>

Az alábbiakban a leggyakoribb problémákat és azt gyűjtöttük össze, mit érdemes megadni a bejelentésben.

---

## Fordítási problémák

A fordítási gondok általában két csoportba esnek.

**1. A fordítás nem hangzik jól**

Suta megfogalmazás, pontatlan szóválasztás, nyelvtani hiba: ezek sokszor a fordítómotoron és a kapott szövegkörnyezeten múlnak. Néhány dolog, amit kipróbálhatsz:

- **Szószedet**: Add meg, hogyan fordítsuk az egyes neveket és kifejezéseket, így végig egységesek maradnak a fájlban. A funkciót úgy alakítottuk át, hogy a különböző fordítómotorokkal is működjön.
- **Nevek felismerése**: A beépített modell a támogatott nyelveken automatikusan kigyűjti a neveket, és szószedetet készít belőlük, így a szereplők nevei következetesek maradnak az egész fájlban. (Megjegyzés: a latin betűs nyelvek között a nevek általában nem változnak, ezért ezeknél a nyelvpároknál a funkció nem érhető el.)
- **Háttér megadása**: Írd le röviden a jelenetet vagy a párbeszéd témáját, hogy a fordítómotor legyen mibe kapaszkodnia (pl.: „Ez egy történet az anyai szeretetről és egy mentésről. Rachel mindent megtesz, hogy kimentse a fiát.”). Ez a mező háttérinformációnak való, nem utasításnak az MI-nek. Ne kérd benne, hogy „legyen természetesebb a fordítás”.
- **Jelenetek közötti szünet (jelenetalapú fordítás)**: Hosszú szövegnél a fordítómotor hajlamos elveszíteni a korábbi részleteket. Ezért jelenetalapú fordítást használunk: a feliratot a Jelenetek közötti szünet beállítás alapján szakaszokra bontjuk (alapértelmezés szerint 30 másodperc). Az 500 párbeszédsornál kevesebbet tartalmazó epizódoknál gyakran jobban működik a 15 másodperc. A szünet 0 és 99 999 másodperc között állítható. A 0 azt jelenti, hogy minden sort külön fordítunk, ami összefüggéstelenebb eredményt adhat. Ha viszont túl nagy a szünet, a motor elveszítheti a fonalat, és ez is ront a fordítás minőségén.
- **Válts motort**, és nézd meg, hogy egy másik jobban boldogul-e az adott nyelvvel vagy stílussal.

**2. Valami félresiklott a fordításban**

Ha az eredeti szöveg átkerült a fordításba, rossz helyre került egy írásjel, vagy néhány sor lefordítatlan maradt, akkor a hiba lehet a mi kódunkban is.

A kapcsolódó feliratsorokat fordítás előtt teljes mondatokká fűzzük össze, majd a lefordított szöveget visszaosztjuk az eredeti feliratblokkokba. A különböző mondatszerkezetek és feliratformátumok néha elrontják ezt a folyamatot.

A feliratfájlokat és a lefordított tartalmat nem tároljuk a szervereinken, ezért a hiba reprodukálásához szükségünk lesz az eredeti feliratfájlra. Bejelentéskor kérjük, mellékeld:

- Az eredeti feliratfájlt.
- A célnyelvet és egy képernyőképet a felület beállításairól.
- A letöltés gomb alatti fordítási naplót.
- Az érintett feliratsorokat, és hogy mit vártál helyettük.

**A fordítási naplókról**: A naplóterület az aktuális fordítási feladat diagnosztikai adatait tartalmazza. Adatvédelmi okokból a naplók közvetlenül a fordítómotorról kerülnek a böngésződbe, a fejlesztők nem látják őket. Ha a naplót is csatolod a bejelentéshez, sokkal könnyebben kivizsgáljuk a hibát.

A naplókat nem mentjük tartósan. Az oldal frissítésekor vagy új feladat indításakor elvesznek, ezért előtte másold ki vagy mentsd el őket.

**Ha egyes részek lefordítatlanok maradnak**

Ha az eredeti felirat több nyelvet is tartalmaz, a fordítómotornak gondot okozhat a bemeneti nyelv azonosítása, és emiatt kihagyhat részeket.

Tegyük fel például, hogy angol és spanyol között váltogató párbeszédet fordítasz franciára. Még a „Felismerés online” is nehezen választja szét a két nyelvet. A motor az egyiket érti, a másikat átugorja, és néhány sor lefordítatlan marad.

Többféleképpen is próbáltunk ezen segíteni, de a gyakori nyelvváltás még így is gondot okozhat. Segíthet, ha egyszerre csökkented a Jelenetek közötti szünetet, és a „Felismerés online” módot használod. Ne feledd azonban, hogy ha túl alacsonyra állítod a szünetet, a motornak nehezebb követnie a beszélgetést.

**Hasznos tipp**: Az elsősorban angolra készült motorok más nyelveken gyakran gyengélkednek, a más nyelvekre szánt motorok viszont általában értenek angolul. Ha a feliratod angolt és egy másik nyelvet is tartalmaz (pl. angolt és spanyolt), állítsd a bemeneti nyelvet a másikra (pl. spanyolra). Így a motor mindkét nyelvet jobban kezelheti.

## Kapcsolódási problémák

Néhány felhasználó azt jelezte, hogy nem éri el a szolgáltatást, vagy nem tudja használni. Ezek a gondok általában két dologra vezethetők vissza.

Az egyik a hálózat. Előfordulhat, hogy időtúllépést kapsz, vagy nem éred el a szervereinket. Mindent megtettünk az adatforgalom és a késleltetés csökkentéséért, de egyes térségekben a hálózati viszonyok még így is gondot okozhatnak.

A másik a reklámblokkolók és a DNS-szűrők. Némelyikük tévesen blokkolja a háttérszervereink által használt aldomaineket, és emiatt a szolgáltatás nem tud működni.

Ha nem tudsz csatlakozni a szolgáltatáshoz, a hibaelhárítási lépéseket a [Nem éred el a szolgáltatást? Lehet, hogy a DNS-szűrőd az oka](../service-access/hu.md) oldalon találod.

## Felület és működés

Ha valami nem úgy működik, ahogy várnád, vagy egy gomb nem reagál, szólj nekünk.

Az előnézet egy kis [szerkesztő](../subtitle-editor/hu.md), amely a böngésződben fut, és valós időben kezeli a feliratformátumok közötti átalakítást és a kompatibilitást. Mielőtt hibát jelentenél, győződj meg róla, hogy a legfrissebb verziót használod: kattints az oldal alján a verziószámra, és várj pár másodpercet a frissítések keresésére. Lehet, hogy a gondot egy újabb verzióban már kijavítottuk. Ha továbbra is fennáll, a bejelentésben add meg a verziószámot is.

## Biztonsági rések

Ha biztonsági rést vagy súlyos logikai hibát találsz, ne a GitHub Issues-ban vagy nyilvános közösségi csatornákon közöld, hanem privátban keresd a fő fejlesztőket. Így lesz időnk kivizsgálni és kijavítani a hibát, mielőtt a részletek nyilvánosságra kerülnek. A részleteket a [Biztonsági rések bejelentési útmutatójában](../security/hu.md) találod.

---

## Hol jelentsd be

**GitHub Issues**

A hibabejelentések és a javítások követésének fő csatornája a [GitHub Issues](https://github.com/MontageSubs/subtitle-translator/issues/).

**Közösségi platformok**

Ha nincs GitHub-fiókod, a közösségi csevegőkön is elérsz minket. Lásd: [Csatlakozz a közösségünkhöz](../community/hu.md).

**GitHub Discussions**

A [GitHub Discussions](https://github.com/MontageSubs/subtitle-translator/discussions/) a tapasztalatok megosztására, ötletek cseréjére és fejlesztési javaslatokra való. A hibabejelentések az Issues-ba tartoznak.

Ha be szeretnél kapcsolódni a közösség életébe, szánj egy percet a [Magatartási kódex](../code-of-conduct/hu.md) elolvasására.

---

## Köszönjük a segítséget

Köszönjük, hogy időt szánsz a hibák jelentésére, és segítesz jobbá tenni a projektet.

Minden kijavított hiba és minden visszajelzés viszi előre a projektet. A munka nem csak a karbantartókra hárul: aki hibát jelent, megosztja a tapasztalatait, vagy ötletekkel áll elő, mind hozzájárul ahhoz, hogy ez az eszköz jobb legyen. Ettől lesz egy nyílt forráskódú projekt igazi közös ügy.
