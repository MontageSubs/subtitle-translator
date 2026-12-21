# Feliratszerkesztő útmutató

Amikor a fordítás elkészült, megnyithatod a beépített feliratszerkesztőt, hogy sorról sorra átolvasd az eredményt, kijavítsd, ami nem cseng jól, és megváltoztasd, hol jelenjen meg az egyes sorok a képernyőn. Az oldal betöltése után offline is működik: a szerkesztés a böngésződben történik, és a szerkesztőbe beírt semmi nem kerül el sehová.

Ez az útmutató végigvezet a szerkesztő egyes részein, a billentyűparancsokon, és néhány dolgon, amit a szerkesztő nem tud.

## A szerkesztő megnyitása

Egy kész fájlnál válaszd az **Előnézet és szerkesztés** gombot. A szerkesztő az oldal fölött, egy ablakban nyílik meg. Ha több helyre van szükséged, használd a **Teljes méret** gombot, az ablak megjegyzi a méretét, amíg az oldalon vagy. A **Bezárás** bezárja az ablakot, és ha vannak még nem alkalmazott módosításaid, előbb megerősítést kér.

A szerkesztéseid csak akkor kerülnek bele a letöltésbe, ha az **Alkalmaz** gombot választod. A gomb inaktív marad, amíg nem változott semmi. Alkalmazás után az **Eredeti** és a **Fordítás** lap frissül, a gomb melletti „Szerkesztve” megjegyzés pedig megmutatja, mikor alkalmaztad utoljára.

## A lapok áttekintése

Az ablak tetején a lapok: **Szerkesztő**, **Szószedet**, **Háttér**, **Eredeti**, **Fordítás** és **Összehasonlítás**. A munka nagy része a Szerkesztőben zajlik, a többit alább, külön szakaszokban mutatjuk be.

## A Szerkesztő lap olvasása

Minden feliratsor egy kártya. A kártya tetején látszik a sor száma és az időzítése, például `#12 · 00:01:02,345 → 00:01:04,100`. Alatta az eredeti szöveg áll, amely csak olvasható, majd a fordítás, amelyet szerkeszthetsz. Ha egy sorhoz nincs fordítás, a **Hiányzó fordítás** helyőrző jelenik meg.

A kártyák jelenetekbe vannak csoportosítva, az elválasztókon **1. jelenet**, **2. jelenet** és így tovább felirattal. Ezek ugyanazok a jelenetcsoportok, amelyekkel a fordító együtt tartotta a szövegkörnyezetet, így jól mutatják, hol ér véget egy beszélgetés, és hol kezdődik a következő.

Szerkesztéshez kattints a fordítás szövegére, és gépelj. Beillesztéskor mindig sima szöveg kerül be. Az Enter új sort kezd, az Esc vagy a Ctrl+Enter pedig befejezi a szerkesztést. Ha a Tab billentyűvel jutottál egy kártyához, az Enterrel kezdheted el a szerkesztést.

## Kiemelések és jelölések

Minden kártya kezdő oldalán egy színes sáv fut, és néhány további jel is elárulja, mi történik:

- **Kiemelőszínű sáv:** ezt a sort a fordítás elkészülte óta szerkesztetted.
- **Piros sáv és árnyalat:** a sorhoz hiányzik a fordítás, vagy az eredeti szöveg benne maradhatott.
- **Narancssárga sáv és árnyalat:** a sor túl hosszú, vagy az olvasási tempója túl gyors. Egyes kétnyelvű elrendezéseknél a hosszú sorokra vonatkozó figyelmeztetés halványabb árnyalatot kap.
- **Halvány árnyalat, a találat megjelölve:** a sor megfelel a keresésednek. Az aktuális találat erősebb árnyalatot és kiemelőszínű sávot kap.
- **Szaggatott körvonal:** a sor ki van jelölve egy tömeges módosításhoz.
- **Vékony jelölősáv a lista mellett:** az egész fájl térképe. A jelölők a keresési találatokat és a bekapcsolt hibatípusokat mutatják, és egy jelölőre kattintva a megfelelő sorra ugrasz.

A piros és a narancssárga csak azoknál a hibatípusoknál jelenik meg, amelyeket bekapcsoltál, ahogy a következő rész leírja.

## Hibaellenőrzések

Ha a szerkesztő problémát talál, a lista fölött megjelenik egy gombsor, mindegyik mellett egy számmal: **Hiányzó fordítás**, **Eredeti szöveg maradhatott**, **Túl hosszú sor** és **Olvasási tempó (CPS)**. A CPS karakter per másodpercet jelent, vagyis minél nagyobb a szám, annál kevesebb ideje van a nézőnek olvasni. A küszöbértékek a célnyelvtől függnek.

Egy gombra kattintva kiemelheted az érintett sorokat, a számaik pedig kis címkékként jelennek meg, amelyekre kattintva egyenként odaugorhatsz. Újabb kattintással kikapcsolhatod. A módosításokat gépelés közben újraellenőrizzük, így a sor már a javítás pillanatában kikerül a jelzettek közül. Ha a **Csak találatok** be van kapcsolva, és a keresőmező üres, egy hibatípus bekapcsolása csak az érintett sorokra szűkíti a listát.

## Keresés

A keresőmező az eredetiben és a fordításban is keres, a kis- és nagybetűk közötti különbséget figyelmen kívül hagyva. A mező mellett egy nyíl megnyitja a **További keresőeszközöket**: a találatok számát (például 3/12), a **Csak találatok** kapcsolót, az **Előző találat** és **Következő találat** gombot, a **Visszavonás** és **Újra** gombot, valamint a **Keresés és csere** funkciót.

Háromféleképpen kereshetsz:

- **Szöveg:** írj be bármilyen szót vagy kifejezést. A találatok a kártyákon belül meg vannak jelölve.
- **Időpont:** írj be egy időbélyeget, például `01:02:03`, `1:02` vagy `90s`, vagy egy tartományt, például `00:10-00:20`. Arra a sorra ugrasz, amelyik abban a pillanatban látszik, vagy a legközelebbire.
- **Sorszám:** írd be, hogy `#42`, és megtalálod a 42. sort.

Ha a **Csak találatok** ki van kapcsolva, minden sor a helyén marad, a találatok ki vannak emelve, és a lista az első találathoz görget. Ha bekapcsolod, a lista csak a találatokat tartalmazó sorokra zsugorodik. Ez a legkönnyebb módja egy ismétlődő minta kezelésének, például az összes hangjegyet tartalmazó sor esetében. A választásod az oldal újratöltéséig megmarad.

Az eredmények között a **Következő találat** és az **Előző találat** gombbal, vagy az alábbi billentyűparancsokkal lépkedhetsz.

## Keresés és csere

Válaszd a **Keresés és csere** gombot, vagy nyomd meg a Ctrl+H-t, és megjelenik egy második sor a **Csere erre** mezővel. A **Csere** az aktuális találatot módosítja, az **Összes cseréje** pedig mindet.

A csere csak a fordításokat érinti, az eredeti szöveget soha, és csak a pontosan beírt szöveget keresi, a kis- és nagybetűket is megkülönböztetve. Minden csere után egy rövid üzenet közli, hány sor módosult, és hányat hagytunk ki, mert a találat az eredetiben van. A teljes csere egyetlen lépésnek számít a visszavonásnál.

## Visszavonás és újra

A **Visszavonás** és az **Újra** a szerkesztéseiden, cseréiden és pozícióváltásaidon lép végig. Amit egy kártyába egyetlen szerkesztési menet alatt beírsz, az egy lépésnek számít. Az előzmények a szerkesztő bezárásáig tartanak, és nem terjednek ki a Háttér és a Szószedet lap változásaira.

## Billentyűparancsok

macOS-en a Ctrl helyett használd a Cmd billentyűt. A parancsok a Szerkesztő lapon működnek, amíg a szerkesztő a legfelső ablak.

| Billentyűparancs | Mit csinál |
| --- | --- |
| Ctrl+F | A keresőmezőre ugrik |
| Ctrl+H | Megnyitja a Keresés és cserét |
| Enter vagy ↓ a keresőmezőben | A következő találatra ugrik |
| Shift+Enter vagy ↑ a keresőmezőben | Az előző találatra ugrik |
| Ctrl+Z | Visszavonás |
| Ctrl+Y vagy Ctrl+Shift+Z | Újra |
| Enter egy fókuszban lévő kártyán | Elkezdi a szerkesztést |
| Enter szerkesztés közben | Új sort szúr be |
| Esc vagy Ctrl+Enter szerkesztés közben | Befejezi a szerkesztést |
| Shift+kattintás egy kártyán | Sortartományt jelöl ki |
| Esc | Bezárja a cseremező sorát, vagy ha az már zárva van, az ablakot |

Amíg a kurzor a keresési vagy a csere mezőben van, a Ctrl+Z és a Ctrl+Y az adott mező szövegére hat, nem a feliratszerkesztéseidre.

## Több sor kijelölése

Kattints egy kártya üres részére, a szövegtől távol, és kijelölöd. Újabb kattintásra a kijelölés megszűnik. Tartsd nyomva a Shiftet, és kattints egy másik kártyára, hogy kijelöld az összes sort a kettő között. A zárolt sorokat kihagyjuk.

A kijelölés azt követi, amit a lista mutat. Ha a **Csak találatok** bekapcsolása mellett keresel, kijelölheted az első és az utolsó találatot, és egy lépésben megkapod az összes egyező sort.

A tömeges kijelölés sok sor pozíciójának egyszerre történő megváltoztatásához való. Erről szól a következő rész.

## A felirat pozíciójának módosítása

Minden kártya fejlécének végén van egy kis pozíciójelző ikon. Kiemelt, ha a sor eltér az alapértelmezett pozíciótól. Kattints rá, és megnyílik a **Felirat pozíciója** ablak egy kilenc elhelyezést tartalmazó ráccsal, a bal felsőtől a jobb alsóig. Válassz egyet, és a sor odamozdul.

Ha több sort szeretnél együtt mozgatni, előbb jelöld ki őket a fent leírtak szerint, majd kattints a pozíció ikonjára bármelyik kijelölt soron. Az ablak címe ekkor a sorok számát is tartalmazza, és a választásod mindegyikre érvényes. Erre leggyakrabban dalok és képernyőn megjelenő szövegek miatt van szükség.

A pozíciók ASS-igazításként, WebVTT cue-beállításként vagy SRT-címkeként kerülnek a fájlba. Hogy egy lejátszó mennyire hűen tartja be őket, az változó, főleg az SRT esetében.

## A „Támogasd a projektet” kredit

Ha a **Támogasd a projektet** be van kapcsolva, az utolsó feliratsor után néhány másodpercre megjelenik egy rövid kredit. A szerkesztőben ez az utolsó kártyaként jelenik meg **Eredeti megtartva** felirattal. Nem szerkeszthető és nem mozgatható, és nem része a fordításnak. Egy beállításból jön létre, nem a feliratodból.

Az eltávolításához zárd be a szerkesztőt, nyisd meg a fordítóban a **Kimenet** részt, bontsd ki a **További beállítások** menüt, és kapcsold ki a **Támogasd a projektet** beállítást. A szerkesztő következő megnyitásakor a kártya eltűnik. Azért van alapból bekapcsolva, mert az emberek így is rátalálnak az eszközre. A [Közreműködés](../contribute/hu.md#support-this-project) oldalon elmagyarázzuk az ötletet, és azt is, miért örülnénk, ha bekapcsolva hagynád.

## Háttér és Szószedet

Ez a két lap ugyanazokat a beállításokat tartalmazza, amelyeket fordítás előtt is megadhatsz. A **Szószedet** a kifejezések listája, mindegyikhez a kívánt fordítással. A **Háttér** egy rövid, karakterszámlálóval ellátott háttérjegyzet, amely segít a motornak megérteni a történetet. Az **Importálás az előzményekből** egy korábbi feladat jegyzetét másolja át. Egyes motorok nem támogatják a hátteret, ilyenkor a lap zárolt.

Az **Alkalmaz** gombbal mentheted őket. A fájl következő fordításakor lépnek életbe, a most látható sorokat nem módosítják.

## Eredeti, Fordítás és Összehasonlítás

Az **Eredeti** a forrás feliratfájlt mutatja szövegként, a **Fordítás** pedig a lefordított fájlt pontosan úgy, ahogy le fog töltődni. Mindkettőn van **Letöltés** gomb. A Fordítás lap csak az **Alkalmaz** gomb megnyomása után változik.

Az **Összehasonlítás** a két fájlt egymás mellett, soronként igazítva mutatja, alul a nyelvek nevével. A vízszintes görgetés a két oldalon össze van kapcsolva. Csak olvasható, ezért a valódi fájl végső ellenőrzésére a legalkalmasabb.

## Korlátok

- Az eredeti szöveg nem szerkeszthető. Csak a fordítások szerkeszthetők.
- A kreditsor zárolt, ahogy fentebb leírtuk.
- **Szétválasztva** elrendezésnél a pozícióválasztó rács csak a fordításhoz kínál elhelyezéseket, vagyis a saját sorát és a középső sort. A másik nyelv által elfoglalt terület rögzített, ezért annak pozícióját nem módosíthatod. A szétválasztás csak kétnyelvű kimenetnél érvényes, SRT esetén pedig az **Egy blokkban** elrendezésre vált vissza.
- A visszavonási előzmények a szerkesztő bezárásakor elvesznek, és a Háttér és a Szószedet módosításai nincsenek benne.
- Az időpont vagy sorszám szerinti keresés kijelöli a sorokat, de a szöveget nem emeli ki.

## Jobbról balra író nyelvek

A jobbról balra író felületi nyelveken az egész szerkesztő tükröződik. A lapok, a keresőeszközök, az egyes kártyák sávja és a pozíció ikonja mind oldalt cserél, a visszavonás és az újra ikonok pedig irányt váltanak. Ezért beszél ez az útmutató a dolgok elejéről és végéről, nem pedig bal és jobb oldalról. Az egyes kártyákban a feliratszöveg a saját nyelvének irányát követi.

## Problémák bejelentése

A szerkesztőablak alján lévő **Használati útmutató** link ide visz. Ha a szerkesztőben valami nem úgy működik, ahogy itt le van írva, szívesen hallunk róla, a [Visszajelzés és javaslatok](../feedback/hu.md) oldalon pedig leírjuk, hogyan küldhetsz bejelentést.

Sokat segít, ha megadod a sor számát (például `#12`), azt, hogy mit csináltál közvetlenül előtte, és az oldal alján látható verziószámot. A szerkesztő kezelhetőségéről és billentyűzetes használatáról lásd az [Akadálymentességi nyilatkozatot](../accessibility/hu.md).
