# Politica de confidențialitate

Această politică de confidențialitate se aplică **Traducătorului de subtitrări Montage**. Nu este politica generală de confidențialitate a comunității MontageSubs, dar urmăm aceleași principii de bază: **confidențialitate din proiectare, deschidere și transparență**.

## Filozofia de confidențialitate a acestui instrument

Suntem o comunitate open-source de subtitrări, care funcționează din dragoste pentru subtitrări. Acest traducător e întreținut de contribuitori ai comunității care își dau voluntar timpul, aptitudinile și resursele și există ca să-i servească pe toți cei care iubesc subtitrările.

Tratăm „confidențialitatea din proiectare” drept premisa principală a acestui instrument: **fără conturi, fără profilarea utilizatorilor, fără păstrarea conținutului subtitrărilor**. Scopul nostru e să-ți protejăm confidențialitatea cât mai mult posibil și, totodată, să oferim o traducere de calitate.

## Cum îți tratăm datele

### 1. Starea implicită: tratăm doar ce cere traducerea

Ne angajăm să oferim fiecărui utilizator cel mai înalt nivel de protecție a confidențialității. **Cu excepția cazurilor în care mecanismele automate de protecție descrise mai jos semnalează activitate anormală, nu lăsăm în baza noastră de date nicio înregistrare asociată cu tine.**

În practică, asta înseamnă:

- **Fără înregistrare sau autentificare**: serviciul nu cere nici cont, nici autentificare. Nu colectăm adresa ta de e-mail, numele sau alte informații asemănătoare.
- **Fără profilarea utilizatorilor**: suntem o organizație non-profit și nu avem niciun motiv să construim profiluri de utilizatori sau să analizăm date de comportament pentru profit.
- **Fără publicitate comercială**: orice formă de publicitate comercială aduce riscuri pentru confidențialitate. Nu integrăm nicio formă de publicitate comercială, eliminând de la sursă riscurile urmăririi prin reclame.
- **Fără cookie-uri**: un cookie e o mică bucată de date persistente, stocată în browser și folosită de obicei pentru a ține minte autentificarea sau pentru a urmări utilizatorii de pe un site pe altul. Serviciul nostru de traducere nu se bazează pe cookie-uri, pentru că angajamentele noastre de acces fără autentificare, fără profilare și fără reclame le fac deja inutile.
- **Subtitrările nu sunt păstrate**: subtitrările tale trec prin serverul nostru și sunt trimise mai departe furnizorului de servicii din amonte. **Nu sunt scrise niciodată în baza noastră de date**; după procesare, ți se întorc. Știm doar câte traduceri s-au încheiat azi, nu ce s-a tradus.
- **Tu controlezi istoricul subtitrărilor**: istoricul traducerilor se stochează exclusiv în stocarea locală a browserului tău (prin IndexedDB și localStorage) și nu se sincronizează în cloud sau pe serverele noastre. Poți șterge aceste înregistrări oricând.

**Conform angajamentelor de mai sus, prin serverul nostru trece doar un minim de informații necesare:**

- **Subtitrările pe care le traduci**: nu le păstrăm. Serverul nostru le trimite furnizorului din amonte și ți le returnează după procesare.
- **Un identificator anti-abuz**: se salvează în baza de date doar când sistemul detectează activitate anormală, ca să ajute la păstrarea serviciului disponibil (vezi mai jos).

### 2. Protecția automată care ține serviciul disponibil

În utilizarea normală, baza noastră de date nu păstrează înregistrări legate de vizitele tale, de adresa ta IP sau de alte informații care te-ar putea identifica.

Doar când sistemul nostru anti-abuz detectează activitate anormală, serverul salvează în baza de date un **identificator anti-abuz** asociat traficului suspect. Identificatorul se păstrează cel mult 40 de zile după ultima activitate anormală și servește la aplicarea limitelor de rată necesare sau la blocarea automată a traficului. Ca să păstrăm cât mai puține date, identificatorul e derivat din adresa IP și dintr-un șir de caractere; baza de date nu stochează adresa IP în clar. Chiar dacă baza de date ar fi compromisă, ar fi foarte greu să se recupereze adresa ta IP din identificator. Identificatorul nu e niciodată făcut public și se șterge automat până la sfârșitul acelei perioade.

Pe scurt, atâta timp cât sistemul anti-abuz nu-ți marchează vizita drept anormală, înregistrările accesului tău nu vor fi stocate în baza noastră de date.

### 3. Jurnalizare tehnică

Serviciul de traducere rulează pe un Cloudflare Worker. Politica lui de jurnalizare este următoarea:

- **Serviciul de traducere**: nu înregistrează implicit jurnale detaliate ale cererilor. Doar când depanăm o eroare de sistem sau răspundem la un abuz rău intenționat care nu poate fi oprit altfel, activăm temporar jurnalizarea de observabilitate. În acea perioadă, jurnalele pot conține metadate tehnice, precum adrese IP și informații despre browser. Pot fi accesate doar de întreținători autorizați, nu sunt dezvăluite în exterior și sunt oprite imediat ce problema e rezolvată.
- **Jurnalele traducerii**: jurnalele generate în timpul traducerii subtitrărilor se stochează doar în browserul tău, le poți vedea doar tu și se păstrează temporar. Dacă trebuie investigată o eroare de traducere, îți putem cere să ne arăți jurnalul relevant. Pentru că poate conține text din subtitrările tale, nu avem acces la el implicit. Îți putem cere să-l vedem doar când te ajutăm să rezolvi o problemă de traducere, iar tu decizi dacă îl împărtășești.

## Cum tratează terții datele tale

Acest instrument rulează pe platformele următoare sau folosește serviciile terțe următoare, fiecare cu propriile jurnale și politici. Aceste platforme și servicii operează în toată lumea, deci datele pot fi transferate în Statele Unite, Regatul Unit, Uniunea Europeană și alte regiuni.

### 1. Platforme de infrastructură

- **GitHub**: găzduiește pagina web și publică codul. [Politica de confidențialitate](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement)
- **Cloudflare**: rulează releul de traducere; oferă detectarea abuzurilor și limitarea ratei, servicii CDN pentru unele părți ale instrumentului, găzduire pentru unele fișiere statice, informații despre starea serviciului și verificarea umană; și stochează într-o bază de date identificatori anti-abuz doar pentru accesările anormale. Acești identificatori nu sunt partajați cu nicio altă platformă. [Politica de confidențialitate](https://www.cloudflare.com/privacypolicy/)
- **Turso**: stochează doar numărul de traduceri și tipurile de erori, fără informații personale.

### 2. Furnizori de servicii de traducere

Folosim o arhitectură de tip releu: conținutul subtitrărilor tale e procesat în browserul tău și pe serverul nostru înainte să fie trimis mai departe furnizorilor. Aceștia primesc cereri de la serverul nostru, nu adresa ta IP. Trimitem textul de tradus, glosarul tău, notele de context și alte informații conexe către furnizorii de mai jos. Putem transmite și tipul browserului tău (User-Agent), ca să ajutăm la păstrarea disponibilității serviciului.

- **Servicii acceptate și politicile lor de confidențialitate**: [Google](https://policies.google.com/privacy?hl=ro), [DeepL](https://www.deepl.com/privacy), [Microsoft](https://www.microsoft.com/ro-ro/privacy/privacystatement).
- **Avertisment important privind riscurile**: odată ce conținutul subtitrărilor ajunge la un furnizor, modul în care e tratat e guvernat de politica proprie a furnizorului. Unii furnizori pot folosi datele trimise pentru a-și îmbunătăți sau antrena modelele. **Te rugăm să nu trimiți subtitrări care conțin informații personale sensibile, secrete comerciale sau materiale foarte private**, pentru că după trimitere acele date scapă de sub controlul nostru.

### 3. Forumul de discuții încorporat

Folosim [giscus](https://giscus.app/) pentru forumul de discuții din instrument. Potrivit propriei prezentări, giscus e un proiect open-source care nu urmărește utilizatorii și nu afișează reclame, e gratuit și nu cere bază de date. Conținutul discuțiilor se stochează în GitHub Discussions și intră sub politica de confidențialitate a GitHub. Site-ul giscus.app e găzduit pe Vercel, deci Vercel poate fi și el unul dintre furnizorii terți implicați când folosești forumul de discuții. Vezi [Politica de confidențialitate Vercel](https://vercel.com/legal/privacy-policy).

### 4. Modele locale rulate în browser

Ca să îmbunătățim calitatea traducerii, folosim câteva modele open-source care rulează local, în browserul tău. Procesarea modelelor se petrece în browser și nu trimite date către vreun server. Ca să păstrăm calitatea și stabilitatea serviciului, să avem la îndemână versiuni testate și compatibile și să reducem riscul urmăririi de către terți, găzduim modelele pe propriul nostru server de fișiere statice, care rulează pe Cloudflare.

Dacă serverul nostru de fișiere statice nu e disponibil, browserul tău se poate conecta direct la furnizorii din amonte ca să descarce sau să actualizeze modelele. În prezent, aceștia includ [Hugging Face](https://huggingface.co/privacy) și GitHub. Vezi politicile lor de confidențialitate pentru detalii.

## Drepturile tale și respectarea legii

- **Dreptul de acces și de ștergere**: pentru că nu creăm conturi de utilizator, nu există profil personal. Dacă crezi că accesul tău a fost marcat din greșeală ca anormal și s-a generat un „identificator anti-abuz”, ne poți da adresa ta IP prin canalele de contact de mai jos, iar noi îl vom șterge imediat.
- **Controlul asupra datelor locale**: poți șterge oricând înregistrările de traducere stocate local, prin setările browserului sau prin pagina de istoric din instrument.
- **Protecția minorilor**: acest serviciu nu se adresează copiilor sub 13 ani sau pragului de vârstă mai ridicat cerut de legea locală aplicabilă. Dacă un părinte sau un tutore descoperă că un copil a trimis informații personale, te rugăm să ne contactezi cât mai repede prin canalele de mai jos.
- **Despre semnalele de urmărire**: pentru că aplicăm tuturor utilizatorilor, în permanență, cel mai înalt standard de confidențialitate, semnalele „Do Not Track” (DNT) și Global Privacy Control (GPC) nu schimbă comportamentul serviciului, deoarece oricum nu te urmărim.

## Transparență

Încrederea trebuie să poată fi verificată, nu doar promisă. În spiritul angajamentului nostru de transparență, [codul sursă](https://github.com/MontageSubs/subtitle-translator) al acestui instrument e complet deschis și se publică direct prin GitHub Actions. Poți parcurge codul ca să verifici cum e gândită confidențialitatea și să te asiguri că promisiunile noastre sunt reale.

## Contact

- **Raportează o problemă**: vezi [Păreri și sugestii](../feedback/ro.md) pentru cum și unde să raportezi.
- **Contact pentru confidențialitate**: pentru întrebări generale, deschide un issue pe GitHub; pentru chestiuni care implică informații sensibile, cum ar fi adresa ta IP, scrie în privat unui întreținător prin chaturile de pe pagina [Intră în comunitatea noastră](../community/ro.md). Făcând asta, ești de acord să folosim acele informații pentru a-ți procesa solicitarea, de exemplu ștergerea identificatorului corespunzător.


**De ce nu există o adresă de e-mail publică?**  
Fiind un mic proiect open-source ținut de voluntari, preferăm comunicarea directă în platformele comunității. Așa evităm spamul, iar problemele ajung eficient la contribuitorul potrivit. Dacă vom avea în viitor o adresă de e-mail a organizației, această secțiune va fi actualizată.

---

**Data intrării în vigoare:** 20 noiembrie 2026

**Istoricul versiunilor:** [Vezi istoricul modificărilor](https://github.com/MontageSubs/subtitle-translator/commits/main/docs/privacy/en.md)

**Versiunea de referință:** Versiunile autentice ale acestei politici sunt textele în engleză și în chineză. Traducerile în orice altă limbă sunt oferite doar cu titlu informativ.
