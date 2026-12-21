# Segíts lokalizálni a Montage Feliratfordítót

A Montage Feliratfordító egy nyílt forráskódú projekt, amelyet a közössége tart fenn. Hisszük, hogy a nyelv nem állhat senki útjába, ha feliratos tartalmakat nézne, vagy más kultúrák történeteit fedezné fel. Akár fordító vagy, akár feliratozó, fejlesztő, vagy egyszerűen szereted a nyelvet, itt van helyed. Minden hozzájárulás számít, kicsi és nagy egyaránt, és mindenki számára jobbá teszi az eszközt.

## Hogyan közelítjük meg a fordítást

A jó lokalizáció nem csupán szavak átültetése. Azon múlik, hogy az eszköz természetesnek és könnyen használhatónak érződjön, bármilyen nyelven is használja valaki. Néhány elv, amely a munkánkat vezeti:

* **A jelentést fordítsd, ne szóról szóra.** Mielőtt lefordítasz egy gombot vagy beállítást, szánj rá egy percet, hogy megértsd, mit csinál. Utána fejezd ki ezt a jelentést világosan és természetesen a célnyelven.
* **Az MI eszköz, nem az emberi átnézés helyettesítője.** A gépi fordítás segíthet, de elsiklik a hangnem, az árnyalatok és a szövegkörnyezet felett. Olyan gépi fordítást nem fogadunk el, amelyet ember nem nézett át.
* **Kérdezz, ha valami nem világos.** A feliratozásnak megvan a maga szakszókincse. Ha nem tudod, mit jelent egy funkció vagy beállítás, kérdezz a közösségben vagy a GitHub Discussions fórumán, és közösen megtaláljuk a megfelelő kifejezést.
* **Tartsd egységesen a nyelvkódokat.** Az [ISO 639](https://hu.wikipedia.org/wiki/ISO_639-1_nyelvk%C3%B3dok_list%C3%A1ja) és a [BCP 47](https://hu.wikipedia.org/wiki/IETF_nyelvi_attrib%C3%BAtum) szabványt követjük. Ahol lehet, kétbetűs nyelvkódot használj, például `en` az angolhoz. Regionális változatokhoz BCP 47 címkét használj, például `pt-BR` a brazil portugálhoz.
* **Ismerd a licencet.** Minden hozzájárulás az MIT licenc alatt történik. Mielőtt közreműködnél, kérjük, olvasd el a [Magatartási kódexet](../code-of-conduct/hu.md).

---

## Így segíthetsz

A lokalizáció csak egy a bekapcsolódás módjai közül. Akár a szavakkal, akár a dokumentációval, akár a kóddal dolgozol szívesen, van hely a hozzájárulásra. A [közreműködési oldalon](../contribute/hu.md) további lehetőségeket találsz.

### 1. Felhasználói felület

A felület fordításait a Weblate és a Crowdin kezeli, nem a GitHubon közvetlenül szerkesztett fájlokon keresztül. Javíthatod a meglévő fordításokat, vagy új nyelvet is indíthatsz.

* **Hol közreműködhetsz:** Válaszd az alábbi két platform valamelyikét.
    * [Weblate](https://hosted.weblate.org/projects/subtitle-translator/web-interface/)
    * [Crowdin](https://crowdin.com/project/montage-subtitle-translator)
* **Első lépések:** Új vagy ezeken a platformokon? [Csatlakozz a közösséghez](../community/hu.md), és segítünk elindulni.
* **Új nyelvek:** Új nyelvet bármelyik platformon közvetlenül elkezdhetsz, vagy jelezheted a [GitHub Issues](https://github.com/MontageSubs/subtitle-translator/issues/) vagy a [GitHub Discussions](https://github.com/MontageSubs/subtitle-translator/discussions) oldalán.
* **Munkafolyamat:** Beküldés a platformon → közösségi lektorálás és jóváhagyás → tesztelés a `beta` ágon → kiadás a `main` ágról.

### 2. Dokumentáció

Az útmutatóink és közösségi dokumentumaink [Markdown](https://en.wikipedia.org/wiki/Markdown) formátumban íródnak, és a tároló `docs/` könyvtárában találhatók.

* **Hol közreműködhetsz:** Szerkessz egy dokumentumot a GitHubon, és küldj be egy PR-t.
* **Gyors szerkesztés:** Kattints az oldal tetején vagy a címe mellett az „Az oldal javítása” linkre, és megnyílik a megfelelő fájl a GitHubon.
    * Ha egy dokumentum még nem érhető el a nyelveden, a link az angol változatra visz. Hozz létre egy új fájlt a megfelelő nyelvkóddal, például `pt-BR.md` néven.
* **Párhuzamos munka elkerülése:** Mielőtt belekezdesz, nézd meg a `beta` ág `docs/` könyvtárát, nem dolgozik-e már valaki ugyanazon a dokumentumon.
* **Fájlszerkezet:** Az olyan mappanevek, mint az `about/`, az oldal URL-jének részei, és az útvonal minden nyelven ugyanaz.
* **Munkafolyamat:** PR beküldése → a fő karbantartók átnézése → beolvasztás a `main` ágba a kiadáshoz (egyes dokumentumok előbb a `beta` ágon mennek át további átdolgozáson).

### 3. Weboldal-metaadatok

A weboldal metaadatai az `app/src/metadata/` mappában vannak, nyelvenként külön fájlban (például `en.json`). Segítenek megérteni, miről szól a projekt, mit tud, és hol található a keresett információ, akár az oldalt böngészik, akár közösségi platformokat használnak, akár MI-eszközöktől kérdezik.

A jó metaadat több, mint szó szerinti fordítás. Gondold végig, hogyan írná le természetesen a projektet és a funkcióit a célnyelv beszélője. Igazítsd a nevet, a leírást és a funkcióösszefoglalókat úgy, hogy érthetőek és ismerősek legyenek a helyi felhasználóknak. Használd a megfelelő ISO 639 vagy BCP 47 nyelvkódot. A módosításokat PR-ként kell beküldeni, a `beta` ágon tesztelni, majd a `main` ágba beolvasztani a kiadáshoz.

### 4. Modellkártyák

Az egyes helyi modellek leírása az `app/src/model-catalog/` mappában található. Minden modellnek saját [JSON](https://en.wikipedia.org/wiki/JSON)-fájlja van, a lefordított tartalmat nyelvkódok azonosítják.

Egy modell leírását úgy javíthatod, hogy szerkeszted a JSON-fájlját, és beküldesz egy PR-t. A cél az, hogy minden modell képességei és tulajdonságai világosak és könnyen érthetőek legyenek a felhasználóknak.

### 5. Nyelvspecifikus feliratkezelés

A nyelvspecifikus szabályok az `app/src/lib/subtitle/language/` mappában vannak. Lefedik a feliratozási konvenciókat, a feldolgozási szabályokat és a prioritásokat.

Ha ismered a nyelvedre jellemző feliratozási gyakorlatot vagy közösségi szabványokat, szívesen vesszük a segítséged abban, hogy ezek a szabályok jobban tükrözzék a valós használatot. Ehhez nem kell programozónak lenned. Oszd meg a tudásodat a közösséggel, és a karbantartóink és fejlesztőink segítenek a javaslataidat a gyakorlatba átültetni.

---

## Csatlakozz hozzánk

Olyan emberek közössége vagyunk, akiknek fontosak a feliratok, és szívesen tanulunk egymástól. Akár tapasztalt fordító vagy, akár a feliratozóeszközök iránt érdeklődő fejlesztő, akár csak szereted a jó feliratot, itt szívesen látunk.

Köszönj be, oszd meg az ötleteidet, és segíts, hogy a feliratfordítás mindenkinek könnyebb legyen. A [közreműködési oldalon](../contribute/hu.md) további lehetőségeket találsz a bekapcsolódásra.

* **Közösség:** [Csatlakozz a közösségünkhöz](../community/hu.md)
* **Projekthivatkozások:** [GitHub Discussions](https://github.com/MontageSubs/subtitle-translator/discussions) | [Forráskód](https://github.com/MontageSubs/subtitle-translator)

**Köszönetnyilvánítás**

A közreműködőket megnevezhetjük a [Köszönetnyilvánítás](../acknowledgements/hu.md) oldalon. Hogy szerepelsz-e ott, és milyen néven, teljesen rajtad múlik: ha szeretnéd, hogy megjelenjen a neved, vagy inkább nem, szólj egy karbantartónak vagy a közösségben. Személyes adatot a beleegyezésed nélkül soha nem teszünk közzé.
