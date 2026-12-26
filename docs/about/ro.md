# Despre Traducătorul de subtitrări Montage

Traducătorul de subtitrări Montage este un instrument gratuit și open-source, dezvoltat și întreținut de comunitatea MontageSubs. Traduce fișiere de subtitrări SRT, VTT și ASS între peste 200 de limbi și poate extrage subtitrările direct din videoclipuri MKV. Nu cere cont, nu afișează reclame și nu te urmărește.

## Cine suntem

MontageSubs este o comunitate non-profit de pasionați de filme și seriale, subtitrători și dezvoltatori. Ne pasă de detaliile care fac o subtitrare bună: calitatea traducerii, sincronizarea exactă și un typesetting îngrijit.

Comunitatea noastră are și propria echipă de fansub, MontageSubs, care face subtitrările complet manual. E o muncă migăloasă și lentă, iar un singur titlu poate dura săptămâni. Din cauza asta, multe filme și seriale nu primesc niciodată subtitrare, iar spectatorii fie așteaptă, fie se mulțumesc cu o traducere automată șchioapă.

## De ce am făcut un traducător de subtitrări

Ne-am dorit ceva la mijloc: un instrument rapid și simplu, cu care oricine să obțină o traducere ușor de citit și bine structurată, fără configurări complicate și fără abonament.

A început ca un set de scripturi interne care pregăteau traduceri-ciornă pentru propriii noștri subtitrători. Pentru că s-a născut din muncă reală la subtitrări, are funcțiile de care au nevoie cei care fac subtitrări: extragerea subtitrărilor din fișiere video, tratarea subtitrărilor pentru persoane cu deficiențe de auz și verificarea vitezei de citire. Apoi l-am șlefuit și l-am deschis pentru toată lumea.

## Cum funcționează traducerea

Majoritatea instrumentelor trimit subtitrările către motorul de traducere rând cu rând. Contextul se pierde, propozițiile întinse pe mai multe replici sunt traduse pe bucăți, iar rezultatul sunt dialoguri nenaturale, termeni care se schimbă de la o replică la alta și formulări greșite.

Sistemul nostru unește mai întâi replicile înrudite în propoziții întregi și le grupează pe scene. Fiecare scenă ajunge apoi la motor ca text continuu, fără marcaje de timp sau formatare, ca să poată înțelege toată conversația.

Partea mai grea vine după: să readucem traducerea pe axa de timp originală, adică să spargem la loc propozițiile traduse în replicile inițiale, cu timpii lor. E deosebit de complicat pentru limbile fără granițe clare între cuvinte, precum chineza și japoneza. Aici s-a dus o bună parte din efortul nostru de dezvoltare, ca sincronizarea și structura să rămână intacte pentru orice pereche de limbi.

## Funcții pentru munca de subtitrare

- **Traducere pe scene.** Motorul primește scene întregi, nu rânduri izolate. Un glisor controlează cât de fin sunt împărțite scenele, deci îl poți potrivi după tipul de conținut.
- **Glosar impus.** Numele și termenii pe care îi definești sunt folosiți consecvent în toată traducerea, inclusiv cu motoare care nu acceptă glosare.
- **Detectare de nume pe dispozitiv.** Pentru perechile de limbi în care numele se scriu diferit, de exemplu din engleză în japoneză, un model mic rulat în browser găsește numele și îți pregătește un glosar de verificat.
- **Refacerea sincronizării și reparare automată.** Propozițiile traduse sunt realiniate la replicile originale, iar erorile motorului, cum ar fi segmentele lipsă sau deteriorate, sunt găsite și corectate automat.
- **Unelte dedicate subtitrărilor.** Extrage subtitrări direct din videoclipuri MKV, elimină adnotările SDH, păstrează versurile în limba originală și exportă subtitrări bilingve sau fișiere ASS cu stiluri.
- **Verificare integrată.** Un editor offline, cu comparație față în față, semnalează traducerile lipsă, textul rămas din original, replicile prea lungi și viteza de citire prea mare. Vezi [Ghidul editorului de subtitrări](../subtitle-editor/ro.md).
- **Datele rămân la tine.** Istoricul traducerilor și modelele descărcate se păstrează în browserul tău, iar interfața e disponibilă în multe limbi.

Despre tehnologia din spatele acestor funcții, citește [Motoare de traducere și suport pentru modele](../model-access/ro.md).

## Limbi acceptate și de ce folosim NMT

Instrumentul acceptă peste 200 de limbi. Acoperirea largă nu înseamnă calitate egală pentru fiecare pereche de limbi, iar unele cazuri mai au nevoie de îmbunătățiri. Continuăm să le ajustăm pe baza părerilor comunității.

Ne întreabă des de ce nu folosim un model lingvistic mare (LLM), adică „AI”. În general, LLM-urile traduc mai bine, dar un fișier obișnuit de subtitrări are în jur de 1.500 de rânduri, iar procesarea unui asemenea volum pentru fiecare utilizator ar costa prea mult pentru un serviciu comunitar gratuit, pentru un câștig de calitate care nu justifică cheltuiala.

De aceea am ales traducerea automată neurală (NMT) și am investit mult în procesarea din jurul ei. Motoarele NMT de azi au preluat multe dintre punctele forte ale LLM-urilor (AI): răspund rapid, costă puțin și sunt mult mai puțin rigide decât traducerea automată de altădată. Slăbiciunea stă în felul în care sunt tratate de obicei subtitrările: serviciile clasice lucrează fără context, adesea rând cu rând, iar cuvintele nimeresc des pe lângă sens. Noi răspundem cu traducere pe scene, sprijinită de glosarul impus, detectarea numelor, refacerea sincronizării și repararea automată. Munca asta alcătuiește cea mai mare parte din codul proiectului și ne lasă să scoatem din NMT tot ce poate da. Dacă LLM-urile devin destul de ieftine, le vom susține cu plăcere, iar ofertele de credite API sau alte resurse sunt binevenite. Vezi [Cum poți contribui](../contribute/ro.md).

## Confidențialitate și transparență

Instrumentul nu cere cont, nu afișează reclame și nu creează profiluri și nu urmărește utilizatorii. Nu folosim cookie-uri. Subtitrările trec prin serverul nostru doar ca să ajungă la motorul de traducere și nu sunt stocate niciodată.

Codul sursă e complet deschis, iar site-ul se publică direct prin GitHub Actions, așa că oricine poate verifica cum funcționează. Detalii găsești în [Politica de confidențialitate](../privacy/ro.md).

## Limite și disponibilitatea serviciului

Proiectul e întreținut de voluntari, în timpul lor liber. Facem tot posibilul ca serviciul să fie stabil, dar, fiind un efort non-profit, nu putem garanta că funcționează fără întreruperi. Mentenanța, schimbările la furnizorii din amonte sau lipsa de timp a întreținătorilor pot provoca opriri temporare, iar pentru înțelegere îți mulțumim. Detaliile sunt în [Termenii de utilizare](../terms/ro.md).

Să fim sinceri și în privința asta: instrumentul nu poate înlocui meșteșugul unui traducător profesionist. Rostul lui e să pună o traducere bună de subtitrări la îndemâna cât mai multor oameni, cu un fișier complet, bine structurat și destul de exact în câteva secunde. Traducerea automată mai poate greși, iar un typesetting ASS complex poate cere retușuri manuale, așa că verifică rezultatul înainte să-l publici.

## Alătură-te

Traducătorul de subtitrări Montage e un proiect de comunitate și orice fel de contribuție e binevenită: cod, rapoarte de erori, idei, traduceri ale interfeței, muncă în comunitate, credite API sau pur și simplu un cuvânt bun despre instrument.

- **Cod sursă:** [Repository-ul GitHub](https://github.com/MontageSubs/subtitle-translator)
- **Comunitate:** [Intră în comunitatea noastră](../community/ro.md)
- **Cum poți ajuta:** [Cum poți contribui](../contribute/ro.md)
- **Regulile comunității:** [Cod de conduită](../code-of-conduct/ro.md)
- **Accesibilitate:** [Declarație de accesibilitate](../accessibility/ro.md)
- **Securitate:** [Ghid de raportare a vulnerabilităților](../security/ro.md)

---

<div align="center">

Powered by Love ❤️ MontageSubs Community

</div>
