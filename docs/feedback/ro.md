# Păreri și sugestii

Ai găsit o eroare sau ai o idee de îmbunătățire? Spune-ne.

<div align="center">

| [Raportează o eroare](https://github.com/MontageSubs/subtitle-translator/issues/) | [Intră în discuție](https://github.com/MontageSubs/subtitle-translator/discussions/) |
| :---: | :---: |

</div>

Secțiunile de mai jos tratează problemele frecvente și ce să incluzi când le raportezi.

---

## Probleme de traducere

Problemele de traducere se împart, de regulă, în două categorii.

**1. Traducerea nu sună bine**

Formulările stângace, cuvintele alese greșit și greșelile de gramatică țin adesea de motorul de traducere și de contextul pe care îl primește. Iată ce poți încerca:

- **Glosar**: stabilește cum să fie traduse anumite nume și termeni, ca să rămână consecvenți în tot fișierul. Am adaptat funcția să meargă cu motoare diferite.
- **Detectează automat termenii**: folosește modelul integrat ca să extragă automat numele și să creeze un glosar pentru limbile acceptate. Așa numele personajelor nu se schimbă pe parcurs. (Notă: între limbile care folosesc alfabetul latin, numele de obicei nu se schimbă, așa că funcția nu e disponibilă pentru astfel de perechi de limbi.)
- **Oferă context**: descrie scena sau subiectul dialogului, ca motorul să aibă un reper (de exemplu: „E o poveste despre dragostea unei mame și o salvare. Rachel face orice ca să-și salveze fiul.”). Câmpul e pentru informații de fundal, nu pentru instrucțiuni către AI. Evită cereri de genul „fă traducerea să sune mai natural”.
- **Interval între scene (traducere pe scene)**: motoarele de traducere pot pierde detalii de la început când procesează texte lungi. Ca să evităm asta, folosim traducerea pe scene, care împarte subtitrările în secțiuni după setarea Interval între scene (30 de secunde implicit). Pentru episoadele cu mai puțin de 500 de replici, scăderea intervalului la 15 secunde merge adesea mai bine. Îl poți seta între 0 și 99.999 de secunde. La 0, fiecare replică e tradusă separat, iar traducerea devine mai puțin coerentă. Dacă intervalul e prea mare, motorul își poate pierde concentrarea, iar asta afectează tot calitatea.
- **Schimbă motorul** și vezi dacă altul se descurcă mai bine cu limba sau stilul respectiv.

**2. Ceva a mers prost la traducere**

Dacă în traducere apare textul original, semnele de punctuație sunt puse greșit sau unele rânduri au rămas netraduse, problema poate veni de la codul nostru.

Înainte de traducere, unim replicile înrudite în propoziții întregi, apoi spargem textul tradus înapoi în segmentele originale. Structurile diferite ale propozițiilor și formatele diferite de subtitrări pot da uneori probleme în această etapă.

Nu stocăm pe servere fișierele de subtitrări sau conținutul tradus, așa că avem nevoie de fișierul original ca să reproducem problema. Când raportezi, include:

- Fișierul de subtitrări original.
- Limba țintă și o captură de ecran cu setările tale.
- Jurnalul traducerii de sub butonul de descărcare.
- Replicile afectate și ce te-ai fi așteptat să vezi.

**Despre jurnalele traducerii:** zona de jurnal conține informații de diagnostic pentru sarcina curentă. Din motive de confidențialitate, jurnalele merg direct de la motorul de traducere în browserul tău și nu pot fi văzute de dezvoltatori. Dacă le incluzi în raport, ne ușurezi mult investigația.

Jurnalele nu se salvează permanent. Se pierd dacă reîncarci pagina sau pornești o sarcină nouă, așa că copiază-le sau salvează-le înainte.

**Când o parte din conținut rămâne netradusă**

Dacă subtitrările originale conțin mai multe limbi, motorului îi poate fi greu să identifice limba de intrare. Drept urmare, poate sări peste o parte din conținut.

De exemplu, când traduci în franceză un dialog care alternează între engleză și spaniolă, chiar și „Detectare automată (online)” poate avea probleme să deosebească cele două limbi. Motorul poate înțelege una și o poate ignora pe cealaltă, lăsând unele rânduri netraduse.

Am încercat mai multe soluții, dar schimbările dese de limbă pot da în continuare bătăi de cap. Poate ajuta micșorarea intervalului dintre scene împreună cu „Detectare automată (online)”. Ține minte însă că un interval prea mic îi îngreunează motorului urmărirea conversației.

**Un sfat util:** motoarele gândite în principal pentru engleză se descurcă adesea greu cu alte limbi, în timp ce motoarele făcute pentru alte limbi înțeleg de obicei engleza. Dacă subtitrările tale conțin și engleză, și o altă limbă (de exemplu spaniolă), încearcă să setezi limba de intrare pe cealaltă limbă (spaniolă). Motorul s-ar putea descurca atunci mai bine cu amândouă.

## Probleme de conectare la serviciu

Unii utilizatori au raportat că nu pot accesa sau folosi serviciul. De obicei, cauza e una din două.

Prima: problemele de rețea. Poți întâlni timeout-uri de conexiune sau serverele noastre pot fi inaccesibile. Am făcut tot ce am putut ca să reducem consumul de date și întârzierile, dar condițiile rețelei din unele regiuni pot încă crea probleme.

A doua: blocantele de reclame și filtrele DNS. Unele dintre ele pot bloca din greșeală subdomeniile serverelor noastre, iar serviciul nu mai funcționează.

Dacă nu te poți conecta la serviciu, vezi [Nu ajungi la serviciu? Poate vina e filtrul DNS](../service-access/ro.md) pentru pașii de rezolvare.

## Interfață și funcții

Dacă ceva nu funcționează cum ar trebui sau un buton nu răspunde, spune-ne.

Previzualizarea subtitrărilor e un mic [editor](../subtitle-editor/ro.md) care rulează în browserul tău și se ocupă în timp real de conversiile între formate și de compatibilitate. Înainte să raportezi o problemă, asigură-te că folosești cea mai nouă versiune: apasă pe numărul versiunii din josul paginii și așteaptă câteva secunde până se verifică actualizările. Problema ar putea fi deja rezolvată într-o versiune mai nouă. Dacă persistă, include în raport numărul versiunii.

## Vulnerabilități de securitate

Dacă descoperi o vulnerabilitate de securitate sau o defecțiune gravă de logică, contactează în privat dezvoltatorii principali, nu o posta pe GitHub Issues sau în canale publice ale comunității. Așa avem timp s-o investigăm și s-o reparăm înainte ca detaliile să devină publice. Vezi [Ghidul de raportare a vulnerabilităților](../security/ro.md).

---

## Unde raportezi

**GitHub Issues**

[GitHub Issues](https://github.com/MontageSubs/subtitle-translator/issues/) e canalul nostru principal pentru rapoarte de erori și urmărirea remedierilor.

**Platformele comunității**

Dacă nu ai cont GitHub, ne poți scrie și în chaturile comunității. Vezi [Intră în comunitatea noastră](../community/ro.md).

**GitHub Discussions**

Folosește [GitHub Discussions](https://github.com/MontageSubs/subtitle-translator/discussions/) ca să-ți împărtășești experiența, să schimbi idei și să propui îmbunătățiri. Rapoartele de erori își au locul în Issues.

Dacă te gândești să participi la viața comunității, citește mai întâi [Codul de conduită](../code-of-conduct/ro.md).

---

## Mulțumim pentru ajutor

Mulțumim că îți faci timp să raportezi probleme și să ne ajuți să îmbunătățim proiectul.

Fiecare eroare reparată și fiecare părere ajută proiectul să meargă înainte. Munca nu cade doar pe umerii întreținătorilor. Utilizatorii care raportează probleme, își împărtășesc experiența și vin cu idei contribuie și ei la un instrument mai bun. Asta face dintr-un proiect open-source o treabă de comunitate.
