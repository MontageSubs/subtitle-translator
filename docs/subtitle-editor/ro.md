# Ghidul editorului de subtitrări

După ce se termină traducerea, poți deschide editorul de subtitrări integrat ca să citești rezultatul replică cu replică, să repari ce sună nepotrivit și să ajustezi locul în care apare fiecare replică pe ecran. După ce pagina s-a încărcat, funcționează offline: editarea se face în browserul tău, iar ce scrii în editor nu e trimis nicăieri.

Ghidul trece prin fiecare parte a editorului, inclusiv scurtăturile de tastatură și câteva lucruri pe care nu le face.

## Deschiderea editorului

Alege **Previzualizare și editare** pe un fișier terminat. Editorul se deschide într-o fereastră peste pagină. Folosește **Maximizează** dacă vrei mai mult loc; fereastra își ține minte dimensiunea cât durează vizita ta. **Închide** o închide, iar dacă ai modificări neaplicate, ți se cere întâi confirmarea.

Modificările ajung în fișierul descărcat doar după ce alegi **Aplică modificările**. Butonul rămâne inactiv până se schimbă ceva. După aplicare, filele **Original** și **Traducere** se reîmprospătează, iar nota „Editat” de lângă buton arată când ai aplicat ultima oară.

## Filele pe scurt

Filele din partea de sus a ferestrei sunt **Editor**, **Glosar**, **Context**, **Original**, **Traducere** și **Comparație**. În Editor se face cea mai mare parte a muncii. Celelalte sunt tratate în secțiunile lor, mai jos.

## Cum citești fila Editor

Fiecare replică de subtitrare e o carte. Sus, pe fiecare carte, vezi numărul replicii și timpii ei, de exemplu `#12 · 00:01:02,345 → 00:01:04,100`. Dedesubt e textul original, care se poate doar citi, și traducerea, pe care o poți edita. O replică fără traducere arată textul **Traducere lipsă**.

Cărțile sunt grupate pe scene, cu separatoare numite **Scena 1**, **Scena 2** și tot așa. Sunt aceleași grupuri de scene pe care le-a folosit traducătorul ca să păstreze contextul, deci te ajută să vezi unde se termină o conversație și unde începe următoarea.

Ca să editezi, dă clic pe textul traducerii și scrie. Lipirea inserează întotdeauna text simplu. Apasă Enter pentru rând nou și Esc sau Ctrl+Enter ca să termini. Dacă ajungi la o carte cu tasta Tab, apasă Enter ca să începi editarea.

## Evidențieri și marcaje

O bandă colorată merge pe marginea de început a fiecărei cărți, iar alte câteva semnale îți spun ce se întâmplă:

- **Bandă în culoarea de accent:** ai editat replica după ce a fost produsă traducerea.
- **Bandă și nuanță roșie:** replica nu are traducere sau în ea poate să fi rămas textul original.
- **Bandă și nuanță portocalie:** replica e prea lungă sau viteza ei de citire e prea mare. În unele aranjamente bilingve, avertismentele de replică lungă au o nuanță mai palidă.
- **Nuanță palidă cu textul găsit marcat:** replica se potrivește căutării. Rezultatul curent are o nuanță mai puternică și o bandă de accent.
- **Contur punctat:** replica e selectată pentru o modificare în grup.
- **Bară subțire de marcaje lângă listă:** o hartă a întregului fișier. Marcajele arată rezultatele căutării și tipurile de probleme pe care le-ai activat, iar un clic pe un marcaj sare la replica respectivă.

Roșul și portocaliul apar doar pentru tipurile de probleme activate, așa cum e descris mai jos.

## Verificarea problemelor

Când editorul găsește probleme, deasupra listei apare un rând de butoane, fiecare cu un contor: **Traducere lipsă**, **Poate a rămas text din original**, **Replică prea lungă** și **Viteză de citire (CPS)**. CPS înseamnă caractere pe secundă, deci un număr mai mare lasă spectatorului mai puțin timp de citit. Pragurile depind de limba țintă.

Dă clic pe un buton ca să evidențiezi replicile respective și să le vezi numerele ca mici etichete pe care poți da clic pentru a sări la fiecare. Dă clic încă o dată ca să-l oprești. Modificările sunt reverificate pe măsură ce scrii, așa că o replică nu mai e marcată de îndată ce o repari. Dacă **Doar rezultatele** e activ și caseta de căutare e goală, activarea unui tip de problemă restrânge lista doar la replicile respective.

## Căutarea

Caseta de căutare caută și în original, și în traducere, fără să țină cont de majuscule. Lângă ea, o săgeată deschide **Mai multe unelte de căutare**: numărul de rezultate (de exemplu 3/12), **Doar rezultatele**, **Rezultatul anterior** și **Rezultatul următor**, **Anulează** și **Refă**, plus **Caută și înlocuiește**.

Poți căuta în trei feluri:

- **Text:** scrie orice cuvânt sau expresie. Rezultatele sunt marcate în interiorul cărților.
- **Timp:** scrie un marcaj de timp precum `01:02:03`, `1:02` sau `90s`, sau un interval precum `00:10-00:20`. Ajungi la replica afișată în acel moment sau la cea mai apropiată.
- **Număr de replică:** scrie `#42` ca să găsești replica 42.

Cu **Doar rezultatele** oprit, toate replicile rămân pe loc, rezultatele sunt evidențiate, iar lista derulează la primul rezultat. Activează-l și lista se reduce doar la replicile care se potrivesc. E cel mai simplu mod de a te ocupa de un tipar, de exemplu toate replicile cu o notă muzicală. Alegerea se ține minte până reîncarci pagina.

Folosește **Rezultatul următor** și **Rezultatul anterior**, sau scurtăturile de mai jos, ca să treci prin rezultate.

## Caută și înlocuiește

Alege **Caută și înlocuiește** sau apasă Ctrl+H ca să apară un al doilea rând, cu câmpul **Înlocuiește cu**. **Înlocuiește** schimbă rezultatul curent, iar **Înlocuiește tot** le schimbă pe toate.

Înlocuirea atinge doar traducerile, niciodată textul original, și are nevoie de textul exact pe care l-ai scris, inclusiv majusculele. După fiecare rulare, un scurt mesaj îți spune câte replici s-au schimbat și câte au fost sărite pentru că rezultatul se află în original. O înlocuire întreagă contează ca un singur pas la anulare.

## Anulare și refacere

**Anulează** și **Refă** parcurg editările, înlocuirile și schimbările de poziție. Tot ce scrii într-o singură carte, într-o singură sesiune de editare, contează ca un pas. Istoricul rezistă până închizi editorul și nu cuprinde modificările din filele Context și Glosar.

## Scurtături de tastatură

Pe macOS, folosește Cmd în loc de Ctrl. Scurtăturile merg în fila Editor, cât timp editorul e fereastra din față.

| Scurtătură | Ce face |
| --- | --- |
| Ctrl+F | Mută cursorul în caseta de căutare |
| Ctrl+H | Deschide Caută și înlocuiește |
| Enter sau ↓ în caseta de căutare | Treci la rezultatul următor |
| Shift+Enter sau ↑ în caseta de căutare | Treci la rezultatul anterior |
| Ctrl+Z | Anulează |
| Ctrl+Y sau Ctrl+Shift+Z | Refă |
| Enter pe o carte în focus | Începe editarea |
| Enter în timpul editării | Inserează rând nou |
| Esc sau Ctrl+Enter în timpul editării | Termină editarea |
| Shift+clic pe o carte | Selectează un interval de replici |
| Esc | Închide rândul de înlocuire sau, dacă e deja închis, fereastra |

Cât timp cursorul e în câmpul de căutare sau de înlocuire, Ctrl+Z și Ctrl+Y acționează asupra textului din acel câmp, nu asupra editărilor din subtitrare.

## Selectarea mai multor replici

Dă clic pe o zonă goală a unei cărți, departe de text, ca s-o selectezi. Încă un clic o deselectează. Ține apăsat Shift și dă clic pe altă carte ca să selectezi toate replicile dintre ele. Replicile blocate sunt sărite.

Selecția urmează ce arată lista. Dacă cauți cu **Doar rezultatele** activ, poți selecta primul și ultimul rezultat și le ai pe toate dintr-o mișcare.

Selecția în grup folosește la schimbarea poziției mai multor replici deodată. Vezi secțiunea următoare.

## Schimbarea poziției subtitrării

Fiecare carte are o mică pictogramă de poziție, pe partea de sfârșit a antetului. E evidențiată când replica diferă de poziția implicită. Dă clic și se deschide o fereastră numită **Poziția subtitrării**, cu o grilă de nouă poziții, de la stânga-sus la dreapta-jos. Alege una și replica se mută.

Ca să muți mai multe replici deodată, selectează-le mai întâi, cum s-a descris mai sus, apoi dă clic pe pictograma de poziție de la oricare dintre cele selectate. Titlul ferestrei va conține numărul de replici, iar alegerea se aplică tuturor. Cântecele și textele de pe ecran sunt motivele obișnuite pentru asta.

Pozițiile se scriu în fișier ca aliniere ASS, ca setări de cue WebVTT sau ca taguri SRT. Cât de fidel le respectă playerul diferă, mai ales la SRT.

## Mențiunea „Susține proiectul”

Dacă **Susține proiectul** e activ, după ultima replică se adaugă o scurtă mențiune, afișată câteva secunde. În editor apare ca ultima carte, etichetată **Originalul păstrat**. Nu poate fi editată sau mutată și nu face parte din traducere. E generată dintr-o setare, nu din subtitrările tale.

Ca s-o elimini, închide editorul, deschide **Rezultat** în traducător, extinde **Mai multe opțiuni** și oprește **Susține proiectul**. Data viitoare când deschizi editorul, cartea nu va mai fi acolo. E activă implicit pentru că e unul dintre felurile în care oamenii dau de instrument. [Cum poți contribui](../contribute/ro.md#support-this-project) explică ideea și de ce am fi recunoscători dacă ai lăsa-o activă.

## Context și Glosar

Aceste două file conțin aceleași setări pe care le poți face înainte de traducere. **Glosar** e o listă de termeni, cu traducerea dorită pentru fiecare. **Context** e o scurtă notă de fundal, cu contor de caractere, care ajută motorul să înțeleagă povestea. **Importă din istoric** copiază nota dintr-o lucrare anterioară. Unele motoare nu acceptă context, iar atunci fila e blocată.

Alege **Aplică modificările** ca să le salvezi. Intră în vigoare la următoarea traducere a acestui fișier și nu schimbă replicile pe care le vezi acum.

## Original, Traducere și Comparație

**Original** arată fișierul sursă de subtitrări ca text, iar **Traducere** arată fișierul tradus exact așa cum va fi descărcat. Ambele au un buton **Descarcă**. Fila Traducere se schimbă doar după ce alegi **Aplică modificările**.

**Comparație** pune cele două fișiere unul lângă altul, aliniate replică cu replică, cu numele limbilor jos. Derularea orizontală e legată între cele două părți. E doar pentru citit, deci e potrivită pentru o ultimă verificare a fișierului real.

## Limite

- Textul original nu poate fi editat. Se pot edita doar traducerile.
- Replica cu mențiunea e blocată, cum s-a explicat mai sus.
- Cu aranjamentul **Sus și jos**, grila de poziții oferă doar locuri pentru traducere, adică rândul ei propriu și cel din mijloc. Zona ocupată de cealaltă limbă e fixă, deci poziția ei nu poate fi schimbată. În plus, acest aranjament se aplică doar rezultatelor bilingve, iar SRT revine la **Una sub alta**.
- Istoricul de anulare se pierde la închiderea editorului, iar modificările din Context și Glosar nu sunt în el.
- Căutarea după timp sau după număr de replică selectează replici, dar nu evidențiază text.

## Limbi scrise de la dreapta la stânga

În limbile de interfață scrise de la dreapta la stânga, tot editorul se oglindește. Filele, uneltele de căutare, banda de pe carte și pictograma de poziție își schimbă părțile, iar pictogramele de anulare și refacere își inversează direcția. De aceea ghidul vorbește despre începutul și sfârșitul lucrurilor, nu despre stânga și dreapta. Textul subtitrărilor din fiecare carte urmează direcția propriei limbi.

## Dacă ceva nu merge

Linkul **Cum se folosește** din josul ferestrei editorului te aduce la această pagină. Dacă ceva din editor nu se comportă așa cum e descris aici, vrem să aflăm, iar [Păreri și sugestii](../feedback/ro.md) explică cum trimiți un raport.

Ne ajută dacă incluzi numărul replicii (de exemplu `#12`), ce ai făcut chiar înainte și numărul versiunii afișat în josul paginii. Pentru partea de accesibilitate și de tastatură a editorului, vezi [Declarația de accesibilitate](../accessibility/ro.md).
