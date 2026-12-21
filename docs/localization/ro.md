# Ajută la localizarea Traducătorului de subtitrări Montage

Traducătorul de subtitrări Montage este un proiect open-source întreținut de comunitatea lui. Credem că limba nu ar trebui să stea în calea bucuriei de a urmări un film subtitrat sau a descoperirii poveștilor din alte culturi. Fie că ești traducător, subtitrător, dezvoltator sau pur și simplu cineva căruia îi pasă de limbă, aici ai loc. Fiecare contribuție, mare sau mică, face instrumentul mai bun pentru toți.

## Cum privim traducerea

O localizare bună înseamnă mai mult decât traducerea cuvintelor. Înseamnă ca instrumentul să pară firesc și ușor de folosit, indiferent ce limbă vorbește omul. Iată câteva principii care ne ghidează:

* **Tradu sensul, nu cuvânt cu cuvânt.** Înțelege mai întâi ce face un buton sau o opțiune, apoi spune asta clar și firesc în limba țintă.
* **Folosește AI-ul ca unealtă, nu ca înlocuitor al revizuirii umane.** AI-ul poate ajuta la traducere, dar poate scăpa tonul, nuanțele și contextul. Nu acceptăm traduceri făcute doar de mașină și nerevizuite de un om.
* **Întreabă când ceva nu e clar.** Uneltele de subtitrare vin cu terminologie de specialitate. Dacă nu ești sigur ce înseamnă o funcție sau o opțiune, întreabă în comunitate sau pe GitHub Discussions. Găsim formularea împreună.
* **Păstrează codurile de limbă consecvente.** Urmăm standardele [ISO 639](https://ro.wikipedia.org/wiki/Lista_codurilor_ISO_639-1) și [BCP 47](https://en.wikipedia.org/wiki/IETF_language_tag). Folosește un cod de două litere unde se poate, cum ar fi `ro` pentru română. Pentru variante regionale, folosește un tag BCP 47, cum ar fi `pt-BR` pentru portugheza braziliană.
* **Cunoaște licența.** Toate contribuțiile se fac sub licența MIT. Citește [Codul de conduită](../code-of-conduct/ro.md) înainte să contribui.

---

## Cum poți contribui

Localizarea e doar un fel de a te implica. Fie că-ți place să lucrezi cu cuvinte, cu documentație sau cu cod, e loc de contribuții. Vizitează [pagina de contribuții](../contribute/ro.md) ca să vezi alte feluri de a ajuta.

### 1. Interfața cu utilizatorul

Traducerile interfeței se gestionează prin Weblate și Crowdin, nu prin editarea directă a fișierelor pe GitHub. Poți îmbunătăți traducerile existente sau adăuga o limbă nouă.

* **Unde contribui:** folosește oricare dintre platformele de mai jos.
    * [Weblate](https://hosted.weblate.org/projects/subtitle-translator/web-interface/)
    * [Crowdin](https://crowdin.com/project/montage-subtitle-translator)
* **Cum începi:** ești nou pe aceste platforme? [Intră în comunitate](../community/ro.md) și te ajutăm să începi.
* **Limbi noi:** poți porni o limbă nouă direct pe oricare dintre platforme sau ne poți anunța prin [GitHub Issues](https://github.com/MontageSubs/subtitle-translator/issues/) ori [GitHub Discussions](https://github.com/MontageSubs/subtitle-translator/discussions).
* **Fluxul de lucru:** trimiți pe platformă → revizuire și aprobare de către alții → testare pe ramura `beta` → lansare din ramura `main`.

### 2. Documentație

Ghidurile și documentele comunității sunt scrise în [Markdown](https://en.wikipedia.org/wiki/Markdown) și stocate în directorul `docs/` al repository-ului.

* **Unde contribui:** editează un document pe GitHub și trimite un PR.
* **Editare rapidă:** dă clic pe „Îmbunătățește pagina” în susul paginii sau lângă titlu, ca să deschizi fișierul corespunzător pe GitHub.
    * Dacă un document nu există încă în limba ta, linkul te duce la versiunea în engleză. Creează un fișier nou cu codul de limbă potrivit, cum ar fi `ro.md`.
* **Ca să nu lucrezi de două ori:** înainte să începi, uită-te în directorul `docs/` de pe ramura `beta` și vezi dacă nu lucrează deja altcineva la același document.
* **Structura fișierelor:** numele folderelor, precum `about/`, fac parte din URL-ul paginii, iar calea e aceeași pentru toate limbile.
* **Fluxul de lucru:** trimiți un PR → revizuire de către întreținătorii principali → îmbinare în `main` pentru lansare (unele documente trec mai întâi prin `beta` pentru alte retușuri).

### 3. Metadatele site-ului

Metadatele site-ului stau în `app/src/metadata/`, cu un fișier separat pentru fiecare limbă (de exemplu `ro.json`). Ele îi ajută pe oameni să înțeleagă despre ce e proiectul, ce poate face și unde găsesc informațiile de care au nevoie, fie că răsfoiesc site-ul, folosesc rețelele sociale sau întreabă unelte AI.

Metadatele bune cer mai mult decât o traducere literală. Gândește-te cum ar descrie în mod firesc proiectul și funcțiile lui vorbitorii limbii țintă. Adaptează numele, descrierea și rezumatele funcțiilor, ca să fie clare și familiare pentru utilizatorii locali. Folosește codul de limbă ISO 639 sau BCP 47 potrivit. Schimbările se trimit ca PR, se testează pe ramura `beta` și apoi se îmbină în ramura `main` pentru lansare.

### 4. Fișele modelelor

Descrierile modelelor locale se află în `app/src/model-catalog/`. Fiecare model are propriul fișier [JSON](https://en.wikipedia.org/wiki/JSON), iar codurile de limbă identifică textele traduse.

Poți ajuta la îmbunătățirea descrierii unui model editându-i fișierul JSON și trimițând un PR. Scopul e simplu: capacitățile și caracteristicile fiecărui model să fie clare și ușor de înțeles pentru utilizatori.

### 5. Tratarea subtitrărilor specifică limbii

Regulile specifice limbilor stau în `app/src/lib/subtitle/language/`. Ele cuprind convențiile de subtitrare, regulile de procesare și priorități.

Dacă ești familiarizat cu practicile de subtitrare sau cu standardele comunității în limba ta, ne-ar prinde bine ajutorul tău la rafinarea acestor reguli, ca să reflecte mai bine practica reală. Nu trebuie să fii programator ca să contribui. Împărtășește-ți cunoștințele cu comunitatea, iar întreținătorii și dezvoltatorii noștri te pot ajuta să pui în practică sugestiile.

---

## Alătură-te nouă

Suntem o comunitate de oameni cărora le pasă de subtitrări și care învață cu plăcere unii de la alții. Fie că ești un traducător cu experiență, un dezvoltator interesat de uneltele pentru subtitrări sau pur și simplu cineva care apreciază subtitrările bune, ești binevenit aici.

Treci să dai binețe, împărtășește idei și ajută la ușurarea traducerii subtitrărilor pentru toți. Poți vizita și [pagina de contribuții](../contribute/ro.md) ca să găsești mai multe feluri de a te implica.

* **Comunitate:** [Intră în comunitatea noastră](../community/ro.md)
* **Linkuri ale proiectului:** [GitHub Discussions](https://github.com/MontageSubs/subtitle-translator/discussions) | [Cod sursă](https://github.com/MontageSubs/subtitle-translator)

**Mulțumiri**

Contribuitorii pot fi menționați pe pagina noastră [Mulțumiri](../acknowledgements/ro.md). Dacă apari acolo și sub ce nume depinde exclusiv de tine: dacă vrei să apari, sau preferi să nu, spune-i unui întreținător sau scrie-ne în comunitate. Nu publicăm niciodată date personale fără acordul tău.
