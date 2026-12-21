# Biztonsági rések bejelentési útmutatója

A Montage Feliratfordító nyilvános szolgáltatás, amelyet regisztráció és bejelentkezés nélkül is el lehet érni, és amelynek középpontjában az adatvédelem áll. Mivel bárki használhatja, a működéséhez szükséges erőforrásokat meg kell védeni, hogy mindenkinek méltányosan jussanak. Ezt saját, szintenként ellenőrzéseket alkalmazó visszaélés-védelemmel oldjuk meg, és a biztonságát komolyan vesszük.

Hálásak vagyunk mindenkinek, aki időt szán a lehetséges sebezhetőségek feltárására, és felelősen jelenti őket. Az erőfeszítésednek köszönhetően a szolgáltatás az egész közösség számára biztonságos és megbízható maradhat.

Ez az útmutató elmagyarázza, milyen problémákat érdemes jelenteni, hogyan tehető ez meg privátban, és mire számíthatsz a bejelentés után.

## Mi számít biztonsági problémának

Biztonsági probléma minden olyan sebezhetőség, amely veszélybe sodorhatja a felhasználókat vagy a szolgáltatást. Kiemelten érdekelnek a visszaélés-védelem gyengeségei, mert az védi a mindenki által közösen használt erőforrásokat. Példák:

- Jogosulatlan hozzáférés belső rendszerekhez.
- A sebességkorlátozás vagy a visszaélés-védelem megkerülése vagy gyengítése, például azért, hogy valaki a tisztességes résznél többet használjon a szolgáltatásból.
- Jogos felhasználók tévedésből való korlátozása.
- Apró kérésekkel aránytalanul sok közös erőforrás felélése.
- Szkriptek vagy más rosszindulatú tartalom beszúrása egy oldalba, egy felirat-előnézetbe vagy egy fordítási eredménybe (például webhelyek közötti szkriptelésen, XSS-en keresztül).
- Érzékeny információ, például API-kulcsok vagy hozzáférési tokenek kiszivárgása.
- Olyan logikai hiba kihasználása, amelynek súlyos biztonsági következményei lehetnek.

Nem vagy biztos benne, hogy valami idetartozik? Inkább halljunk róla. Használd az alább leírt privát bejelentési csatornát.

## Hogyan jelents sebezhetőséget privátban

Kérjük, a biztonsági problémákat ne a GitHub Issues-ban, a GitHub Discussions-ben vagy nyilvános csevegőcsatornákon közöld. A nyilvános bejelentés még a javítás előtt veszélynek teheti ki a felhasználókat és a szolgáltatást.

Helyette [csatlakozz a közösségünkhöz](../community/hu.md), és privát üzenetben keress meg egy fő karbantartót vagy közösségi adminisztrátort. Ez a leggyorsabb módja annak, hogy elérj minket. Nem kell rögtön minden részletet megosztanod: elég egy rövid üzenet, hogy biztonsági aggályod van, és már el is indulhat a beszélgetés. Amint megerősítették, hogy privátban megbeszélhetitek, elküldheted a teljes bejelentést.

Ha a csevegés nem megoldás, vagy inkább a GitHubot választanád, használhatod a [privát sebezhetőség-bejelentési funkciót](https://github.com/MontageSubs/subtitle-translator/security/advisories/new) is. Kérünk, ilyenkor a csevegésben is hagyj egy rövid üzenetet, hogy hamarabb észrevegyük.

## Mit tartalmazzon a bejelentés

Hogy megérthessük és kivizsgálhassuk a problémát, kérjük, amennyit csak tudsz, add meg az alábbiakból:

- **A probléma leírása:** Mit találtál, és miért gondolod, hogy biztonsági kockázatot jelent?
- **A reprodukálás lépései:** Írj világos lépéseket, és ha van, releváns példákat. Ha feliratfájlra vagy kérésre van szükség, kérjük, a saját magad készítette tartalmat használd, ne másét.
- **Érintett verzió és környezet:** A jelenlegi verziót az alkalmazás alján lévő verziószámra kattintva találod meg. Ha lehet, add meg a böngésződet és annak verzióját is.
- **Lehetséges hatás:** Mit tehetne egy támadó a probléma kihasználásával?
- **Hogyan említsünk meg:** Írd meg, hogyan szeretnéd, hogy megemlítsünk, vagy ha inkább névtelen maradnál.

Ne aggódj, ha nem tudsz minden részletet megadni. Bármi, amit meg tudsz osztani, segít a vizsgálatban.

## Mi történik a bejelentés után

Közösség által fenntartott projektként nem vállalhatunk rögzített válaszidőt. Igyekszünk visszaigazolni a bejelentésedet, kivizsgálni a problémát, és minél előbb javításon dolgozni.

Amint elkészül a javítás, kiadjuk, és értesítünk. Előfordulhat, hogy közben további információt vagy pontosítást kérünk tőled.

Addig kérjük, tartsd titokban a sebezhetőséget és minden olyan részletet, amely alapján azonosítani vagy reprodukálni lehetne, egészen a javítás kiadásáig.

## Nyilvánosságra hozatal és elismerés

Ha elérhető a javítás, közzétehetünk egy rövid leírást a sebezhetőségről és arról, hogyan oldottuk meg.

Ha szeretnéd, hogy megnevezzünk, szívesen megemlítjük a hozzájárulásodat a közzétételben. Ezt csak az engedélyeddel tesszük, és a személyes adataidat a beleegyezésed nélkül soha nem tesszük közzé. Az elismerés a [Köszönetnyilvánítás](../acknowledgements/hu.md) oldalon is megjelenhet, ismét csak akkor, ha te is szeretnéd.

## Tesztelési irányelvek

Kérjük, a tesztelést arra korlátozd, ami a probléma igazolásához szükséges. Kerüld azokat a lépéseket, amelyek más felhasználókat vagy a szolgáltatás stabilitását érinthetik.

Kérjük, különösen ezeket kerüld:

- Automatizált vizsgálatok futtatását és nagy mennyiségű kérés küldését, mert ez kimerítheti a közös erőforrásokat. Ha a visszaélés-védelem teszteléséhez nagy mennyiség tűnik szükségesnek, írd le előbb a tervedet, és kérdezz meg minket.
- A szolgáltatás megzavarását és mások használatának akadályozását.
- Social engineering alkalmazását a karbantartókkal vagy a közösség más tagjaival szemben.

Ha nem vagy biztos benne, hogy egy adott teszt helyénvaló-e, kérdezz meg minket privátban, mielőtt belevágsz.

## Támogatott verziók

A biztonsági javításokat a webalkalmazás és a szolgáltatás legfrissebb verziójához adjuk ki. A régebbi verziókat nem tartjuk karban, ezért a bejelentés előtt győződj meg róla, hogy a legújabb verziót használod, és ellenőrizd, hogy a probléma még fennáll-e.

## Hatókörön kívül

A következők nem tartoznak ebbe a bejelentési folyamatba:

- Az általunk használt külső szolgáltatások sebezhetőségei, ideértve a tárhelyszolgáltatókat, a fordítómotorokat és a közösségi platformokat. Ezeket közvetlenül az érintett szolgáltatóknak jelentsd.
- Automatizált eszközök olyan találatai, amelyek nem mutatnak reprodukálható biztonsági problémát vagy érdemi hatást.
- Szolgáltatásmegtagadásos és más nagy forgalmú támadások önmagukban. Ha egy ilyen támadás a védelmünk egy gyengeségét tárja fel, az viszont hatókörön belül marad.
- Social engineering és fizikai támadások.

---

## Köszönjük

A biztonság közös felelősség, és nem boldogulnánk azok nélkül, akiknek fontos, hogy segítsenek.

Akár sebezhetőséget találtál, akár egy probléma kivizsgálásában segítettél, akár csak időt szántál arra, hogy jelezd, ha valami gyanúsnak tűnt, őszintén hálásak vagyunk a hozzájárulásodért.

Köszönjük, hogy segítesz abban, hogy a Montage Feliratfordító mindenki számára biztonságosabb és jobb hely legyen.
