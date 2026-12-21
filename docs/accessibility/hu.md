# Akadálymentességi nyilatkozat

A Montage Feliratfordító azért készült, hogy minél többen élvezhessenek filmeket és sorozatokat az általuk értett nyelven. Ez csak akkor működik, ha maga az eszköz is minél többek számára használható. Ez az oldal azt írja le, mit tettünk az akadálymentességért, min kell még dolgoznunk, és hová fordulj, ha akadályba ütköztél.

## Vállalásunk

Azt szeretnénk, hogy az eszköz mindenkinek működjön, bárhogyan böngészik és bármilyen módon kezeli az oldalt. Ide tartoznak azok is, akik billentyűzettel navigálnak, képernyőolvasót használnak, nagyobb szövegre vagy kevesebb mozgásra van szükségük, jobbról balra író nyelveket olvasnak, vagy szerényebb eszközön és gyengébb kapcsolaton dolgoznak.

Ugyanez az elv formálja a projekt többi részét is: nincs regisztráció, reklám és fizetés, hogy se pénz, se fiók ne álljon az ember és a felirat közé. A feliratok önmagukban is akadálymentesítő eszközök. Segítenek azoknak, akik nem hallják a hangot, azoknak, akik nem beszélik az eredeti nyelvet, és azoknak is, akik szövegben jobban követik a párbeszédet.

Az akadálymentességi problémákat javítandó hibának tekintjük, nem fejlesztési kérésnek.

## Mit teszünk

- **Billentyűzetes kezelés.** A fordító, a feliratszerkesztő (**Előnézet és szerkesztés**) és a dokumentáció úgy készült, hogy végig kezelhető legyen billentyűzettel. Van fókuszjelző, a párbeszédablakok nyitott állapotban magukon belül tartják a fókuszt, elrejtik a mögöttük lévő oldalt a kisegítő technológiák elől, bezáráskor pedig visszaadják a fókuszt oda, ahol voltál.
- **Ugrás a tartalomhoz.** Minden oldalon az első állomás az „Ugrás a fő tartalomra” link.
- **Szemantika és ARIA.** Az oldalak megfelelő tájékozódási pontokat és címsorokat használnak. Az egyedi vezérlők a bevett mintákat követik: a nyelvválasztók kombinált mezőként és listaként viselkednek, a beállításcsoportok rádiógombcsoportként, a szakaszok lapfüleket tartalmazó listaként nyíl-, Home- és End-billentyű-támogatással, az előrehaladás pedig folyamatjelzőként.
- **Értesítések.** Az oldalfrissítés nélkül bekövetkező változásokat, például a felismert eredeti nyelvet vagy a célnyelv automatikus átváltását, élő régiók (live region) jelentik be a kisegítő technológiáknak.
- **Szerkesztői billentyűparancsok.** A feliratszerkesztőben a Ctrl vagy Cmd + F megnyitja a keresést, a Ctrl vagy Cmd + H a keresést és cserét, a Ctrl vagy Cmd + Z és Y pedig visszavonja, illetve újra végrehajtja a módosítást. A teljes listát a [Feliratszerkesztő útmutatóban](../subtitle-editor/hu.md) találod.
- **Teljes szöveges nézetek.** Az Eredeti, a Fordítás és az Összehasonlítás lap minden sort teljes egészében megjelenít, így a képernyőolvasó az egész fájlt elejétől végéig fel tudja olvasni.
- **Egyszerű, kijelölhető szöveg.** A felület nagy része hagyományos szöveg, amely könnyen kijelölhető, másolható és felolvastatható. A dokumentációs és tájékoztató oldalak előre legenerált oldalak, és JavaScript nélkül is működnek. Maga a fordítóhoz JavaScript kell, és ha az nem érhető el, ezt jelzi is.
- **Felületi nyelvek.** A felület sok nyelven elérhető, és a lista folyamatosan bővül. Minden oldal megadja a nyelvét és az írásirányát, az elrendezés pedig irányérzékeny stílusokat használ, így a jobbról balra író nyelvek, például az arab, a perzsa, a héber és az urdu helyesen tükröződnek.
- **Mozgás és színek.** Ha a rendszered csökkentett mozgást kér, az animációk visszafogottabbak lesznek, a világos vagy sötét megjelenés pedig a rendszerbeállításodat követi.
- **Érthető hibaüzenetek.** A fájllal vagy a fordítással kapcsolatos problémákat közérthetően, a hibát okozó elem mellett magyarázzuk el, javaslattal arra, mit tegyél legközelebb.

## A feliratok mint akadálymentesítés

Az eszköz a feliratozás köré épül, és néhány beállítás kifejezetten az akadálymentesség szempontjából fontos:

- **SDH és hallássérülteknek szóló feliratok.** A hangleírások és a beszélők megnevezése hasznos annak, aki nem hallja a hangot, a gépi fordítást viszont gyakran megzavarja. Az eltávolításukra szolgáló beállítás a támogatott nyelveknél alapból be van kapcsolva. Ha szükséged van ezekre a leírásokra, fordítás előtt kapcsold ki az **SDH / hallássérülteknek szóló felirat eltávolítása** beállítást.
- **Kétnyelvű felirat.** Az eredeti és a fordított szöveg együttes megjelenítése segíti a nyelvtanulókat, és mindenkit, aki össze szeretné vetni a fordítást a párbeszéddel.
- **Olvashatósági ellenőrzés.** A feliratszerkesztő jelzi a túl hosszú sorokat és a túl gyors olvasási tempót, nyelvenként eltérő küszöbértékekkel, mert a nehezen olvasható felirat is akadály.
- **Helyes tipográfia.** Az írásjelek, a szóközök, a sortörés és a kétirányú szöveg kezelése az adott nyelv szabályait követi, ami az arab vagy héber írást olvasóknak különösen fontos.

## Támogatott környezetek

Szabványos HTML-lel, CSS-sel, JavaScripttel és WAI-ARIA-val dolgozunk, és a főbb böngészők aktuális verzióit célozzuk asztali gépen és mobilon: Chrome, Edge, Firefox és Safari. A webes szabványokat követő kisegítő technológiáknak működniük kell, ideértve a képernyőolvasókat, a kapcsolóeszközöket, a hangvezérlést, valamint a böngésző nagyítási és szövegméret-beállításait.

Néhány opcionális funkció, például az eszközön futó névfelismerés, a böngésző képességeitől függ. Az eszköz ezek nélkül is teljes értékűen működik.

## Ismert korlátok

Az oldalt nem auditálta külső fél, ezért nem állítjuk, hogy megfelel a WCAG-nak. Hivatkozási alapként a WCAG 2.2 AA szintjét használjuk, és ennek elérésén dolgozunk. Ezeken a területeken tudjuk, hogy még van tennivaló:

- **Nagy kontrasztú módok.** A Windows kényszerített színmódjához (forced colors) és a kontrasztbeállításhoz még nem készítettünk külön stílust, így ezekben a módokban a megjelenés a böngészőtől függ.
- **Külső komponensek.** Az emberi ellenőrzést a Cloudflare biztosítja, a beszélgetések oldala pedig a giscus segítségével építi be a GitHub Discussions felületét. Ezek akadálymentességét nem mi irányítjuk, de szívesen segítünk, ha valamelyik megakadályoz a használatban. A szolgáltatás állapotoldala külön webhely, a saját korlátaival.
- **Közösségi hozzájárulások.** A felületet és a dokumentumokat közösségi közreműködők írják, és szívesen látunk, ha te is besegítesz a javításukba. Lásd: [Közreműködés](../contribute/hu.md).
- **Gépi fordítás.** A kimenetben lehetnek hibák, az eredeti felirat időzítése vagy stílusa pedig nem biztos, hogy minden lejátszóhoz jó, ezért érdemes használat előtt gyorsan átnézni. Ha problémát látsz, szívesen meghallgatjuk. A [Visszajelzés és javaslatok](../feedback/hu.md) oldalon leírjuk, hogyan.

## Akadály bejelentése

Ha az eszköz valamelyik része nehezen vagy egyáltalán nem használható, szólj nekünk, akkor is, ha nem vagy biztos benne, hogy ez akadálymentességi probléma.

- **Nyilvános bejelentés:** nyiss egy [GitHub-hibajegyet](https://github.com/MontageSubs/subtitle-translator/issues), és írd le, mit akartál csinálni, mi történt, és milyen böngészőt és kisegítő technológiát használtál.
- **Privát üzenet:** ha nem szeretnél nyilvánosan írni, a [Csatlakozz a közösségünkhöz](../community/hu.md) oldalról elérhetsz egy karbantartót.
- **Pull requestek:** a javításokat nagyon szívesen vesszük. Lásd: [Közreműködés](../contribute/hu.md).

A projektet önkéntesek működtetik. Minden bejelentést elolvasunk, és az akadálymentességi problémákat különösen komolyan vesszük. Egyéb hibákkal és ötletekkel kapcsolatban lásd a [Visszajelzés és javaslatok](../feedback/hu.md) oldalt.
