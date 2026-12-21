# Ghid de raportare a vulnerabilităților

Traducătorul de subtitrări Montage este un serviciu public, gândit să fie accesibil fără înregistrare sau autentificare, cu confidențialitatea la bază. Pentru că îl poate folosi oricine, resursele de care depinde trebuie protejate, ca să rămână disponibile în mod echitabil pentru toți. Facem asta printr-o protecție proprie împotriva abuzurilor, care aplică verificări pe niveluri, și luăm securitatea în serios.

Apreciem pe oricine își face timp să identifice posibile vulnerabilități și să le raporteze responsabil. Eforturile tale ne ajută să păstrăm serviciul sigur și de încredere pentru întreaga comunitate.

Ghidul explică ce fel de probleme să raportezi, cum să le comunici în privat și la ce să te aștepți după ce ai trimis raportul.

## Ce se consideră problemă de securitate

O problemă de securitate este o vulnerabilitate care ar putea pune în pericol utilizatorii sau serviciul. Ne interesează în mod deosebit slăbiciunile protecției împotriva abuzurilor, pentru că ea apără resursele pe care le împărțim cu toții. Exemple:

- Obținerea accesului neautorizat la sisteme interne.
- Ocolirea sau slăbirea limitelor de rată sau a protecției împotriva abuzurilor, de exemplu ca să folosești mai mult decât partea ta echitabilă din serviciu.
- Provocarea restricționării din greșeală a unor utilizatori legitimi.
- Folosirea unor cereri mici pentru a consuma o parte disproporționată din resursele comune.
- Injectarea de scripturi sau alt conținut rău intenționat într-o pagină, într-o previzualizare de subtitrări sau într-un rezultat de traducere (de exemplu prin cross-site scripting).
- Expunerea unor informații sensibile, cum ar fi chei API sau token-uri de acces.
- Exploatarea unei erori de logică ce ar putea avea consecințe grave pentru securitate.

Nu ești sigur dacă ceva se încadrează? Preferăm să aflăm. Folosește canalul privat de raportare descris mai jos.

## Cum raportezi privat o vulnerabilitate

Te rugăm să nu dezvălui probleme de securitate prin GitHub Issues, GitHub Discussions sau canale de chat publice. Raportarea publică poate expune utilizatorii și serviciul la riscuri înainte să existe o remediere.

În schimb, [intră în comunitatea noastră](../community/ro.md) și scrie un mesaj privat unui întreținător principal sau unui administrator al comunității. Este cea mai rapidă cale să dai de noi. Nu trebuie să dai toate detaliile din prima. Un mesaj scurt, în care ne spui că ai o nelămurire de securitate, ajunge ca să pornim discuția. După ce un întreținător îți confirmă că puteți discuta în privat, poți trimite raportul complet.

Dacă chatul nu e o opțiune pentru tine sau preferi GitHub, poți folosi și [raportarea privată a vulnerabilităților](https://github.com/MontageSubs/subtitle-translator/security/advisories/new). Te rugăm să trimiți și un mesaj scurt în chat, ca să observăm mai repede.

## Ce să incluzi în raport

Ca să ne ajuți să înțelegem și să investigăm problema, include cât mai mult din cele de mai jos:

- **Descrierea problemei:** ce ai găsit și de ce crezi că e un risc de securitate?
- **Pașii de reproducere:** pași clari, împreună cu exemplele relevante. Dacă e nevoie de un fișier de subtitrări sau de o cerere, folosește conținut creat de tine, nu al altcuiva.
- **Versiunea și mediul afectate:** versiunea curentă o găsești dând clic pe numărul versiunii din josul aplicației. Include, dacă poți, și browserul și versiunea lui.
- **Impactul potențial:** ce ar putea face un atacator exploatând problema?
- **Preferința de mențiune:** spune-ne cum ai vrea să fii menționat sau dacă preferi să rămâi anonim.

Nu-ți face griji dacă nu poți da toate detaliile. Orice ne poți spune ne ajută la investigație.

## Ce se întâmplă după raport

Fiind un proiect întreținut de comunitate, nu putem garanta un timp fix de răspuns. Vom face tot posibilul să confirmăm primirea raportului, să investigăm problema și să lucrăm la o remediere cât mai repede.

Când remedierea e gata, o publicăm și te anunțăm. S-ar putea să te contactăm și dacă avem nevoie de informații suplimentare sau de lămuriri pe parcurs.

Între timp, te rugăm să păstrezi vulnerabilitatea și orice detalii care ar putea-o identifica sau reproduce confidențiale până la publicarea remedierii.

## Dezvăluire și mențiune

După ce remedierea e disponibilă, putem publica o scurtă descriere a vulnerabilității și a modului în care a fost rezolvată.

Dacă vrei să fii menționat, vom recunoaște cu plăcere contribuția ta în dezvăluire. O vom face doar cu permisiunea ta și nu publicăm niciodată date personale fără acordul tău. Mențiunea poate lua și forma unui loc pe pagina noastră [Mulțumiri](../acknowledgements/ro.md), tot doar dacă îți dorești.

## Reguli pentru testare

Te rugăm să-ți limitezi testarea la ce e necesar pentru a verifica problema. Îți cerem să eviți orice acțiune care ar putea afecta alți utilizatori sau stabilitatea serviciului.

În special, te rugăm să nu:

- Rulezi scanări automate sau să trimiți volume mari de cereri către serviciu, pentru că ar putea epuiza resursele comune. Dacă testarea protecției împotriva abuzurilor pare să ceară volum, descrie-ne abordarea și întreabă-ne întâi.
- Perturbi serviciul sau să împiedici alți utilizatori să-l folosească.
- Folosești ingineria socială împotriva întreținătorilor sau a altor membri ai comunității.

Dacă nu ești sigur că un anumit test e potrivit, întreabă-ne în privat înainte să continui.

## Versiuni acceptate

Remedierile de securitate se publică pentru cea mai nouă versiune a aplicației web și a serviciului. Nu întreținem activ versiunile mai vechi, așa că asigură-te că folosești ultima versiune și verifică dacă problema mai există înainte să trimiți un raport.

## În afara domeniului

Următoarele probleme nu intră în acest proces de raportare:

- Vulnerabilitățile serviciilor terțe de care depindem, inclusiv furnizorii de găzduire, motoarele de traducere și platformele comunității. Raportează-le direct furnizorilor respectivi.
- Rezultatele unor unelte automate care nu arată o problemă de securitate reproductibilă sau un impact real.
- Atacurile de tip denial-of-service și alte atacuri de volum mare, ca atare. O slăbiciune a protecțiilor noastre pe care o scoate la iveală unul dintre ele rămâne în domeniu.
- Ingineria socială și atacurile fizice.

---

## Mulțumim

Securitatea e o responsabilitate comună și n-am reuși fără oamenii cărora le pasă destul ca să ajute.

Fie că ai găsit o vulnerabilitate, ne-ai ajutat să investigăm o problemă sau pur și simplu ți-ai făcut timp să raportezi ceva ce ți s-a părut ciudat, îți apreciem sincer contribuția.

Mulțumim că ne ajuți să facem din Traducătorul de subtitrări Montage un loc mai sigur și mai bun pentru toți.
