# Declarație de accesibilitate

Traducătorul de subtitrări Montage există ca tot mai mulți oameni să se poată bucura de filme și seriale într-o limbă pe care o înțeleg. Asta merge doar dacă și instrumentul în sine poate fi folosit de cât mai mulți. Pagina de față descrie ce am făcut pentru accesibilitate, unde mai avem de lucru și cum ne poți spune de o barieră.

## Angajamentul nostru

Vrem ca instrumentul să funcționeze pentru toți, indiferent cu ce navighează și cum interacționează cu pagina. Asta include oamenii care navighează de la tastatură, folosesc un cititor de ecran, au nevoie de text mai mare sau de mișcare redusă, citesc limbi scrise de la dreapta la stânga sau au un dispozitiv și o conexiune modeste.

Aceeași idee modelează tot proiectul: fără înregistrare, fără reclame și fără plată, ca nici banii, nici un cont să nu stea între om și subtitrare. Subtitrările sunt ele însele o tehnologie de accesibilitate. Ajută oamenii care nu aud sunetul, pe cei care nu vorbesc limba originală și pe cei care urmăresc dialogul mai ușor în text.

Tratăm problemele de accesibilitate ca pe erori de reparat, nu ca pe cereri de funcții noi.

## Ce facem

- **Utilizare de la tastatură.** Traducătorul, editorul de subtitrări (**Previzualizare și editare**) și documentația sunt făcute ca să poată fi folosite de la tastatură. Există indicatori de focus, iar ferestrele de dialog țin focusul înăuntru cât sunt deschise, ascund pagina din spate de tehnologiile asistive și readuc focusul acolo unde erai când se închid.
- **Link de sărire.** Un link „Sari la conținutul principal” e prima oprire pe fiecare pagină.
- **Semantică și ARIA.** Paginile folosesc repere și titluri corecte. Controalele personalizate urmează tipare standard: selectoarele de limbă se comportă ca combobox și listbox, grupurile de opțiuni ca grupuri radio, secțiunile ca liste de file cu suport pentru săgeți, Home și End, iar progresul ca bară de progres.
- **Anunțuri.** Schimbările care apar fără reîncărcarea paginii, cum ar fi limba sursă detectată sau schimbarea automată a limbii țintă, sunt anunțate prin regiuni live.
- **Scurtături în editor.** În editorul de subtitrări, Ctrl sau Cmd cu F deschide căutarea, cu H deschide căutarea și înlocuirea, iar cu Z și Y anulează și reface. Lista completă e în [Ghidul editorului de subtitrări](../subtitle-editor/ro.md).
- **Vizualizări cu text complet.** Filele Original, Traducere și Comparație afișează fiecare replică integral, deci un cititor de ecran poate citi un fișier întreg de la cap la coadă.
- **Text simplu, selectabil.** Cea mai mare parte a interfeței e text obișnuit, ușor de selectat, copiat și citit cu voce tare. Documentația și paginile informative sunt prerandate și funcționează și fără JavaScript. Traducătorul în sine are nevoie de JavaScript și spune asta când nu e disponibil.
- **Limbile interfeței.** Interfața e disponibilă în multe limbi, iar lista continuă să crească. Fiecare pagină își setează limba și direcția textului, iar aranjamentul folosește stiluri sensibile la direcție, ca limbile scrise de la dreapta la stânga, precum araba, persana, ebraica și urdu, să se oglindească corect.
- **Mișcare și culoare.** Animațiile sunt reduse când sistemul tău cere mișcare redusă, iar aspectul deschis sau închis urmează setarea sistemului.
- **Erori clare.** Problemele cu un fișier sau cu o traducere sunt explicate pe înțelesul tuturor, lângă ceea ce le-a cauzat, cu o sugestie despre ce să faci mai departe.

## Subtitrările ca accesibilitate

Instrumentul e construit în jurul muncii cu subtitrări, iar câteva opțiuni contează în mod special pentru accesibilitate:

- **SDH și subtitrări pentru persoane cu deficiențe de auz.** Descrierile sonore și etichetele vorbitorilor sunt utile celor care nu aud sunetul, dar tind să încurce traducerea automată. Opțiunea de a le elimina e activată implicit pentru limbile acceptate. Dacă te bazezi pe aceste descrieri, dezactivează **Elimină subtitrările pentru persoane cu deficiențe de auz (SDH)** înainte să traduci.
- **Rezultat bilingv.** Afișarea împreună a originalului și a traducerii îi ajută pe cei care învață limbi și pe oricine vrea să verifice traducerea față de dialog.
- **Verificări de lizibilitate.** Editorul semnalează replicile prea lungi și vitezele de citire prea mari, cu praguri diferite pe limbi, pentru că subtitrările greu de citit sunt și ele o problemă de acces.
- **Tipografie corectă.** Punctuația, spațierea, împărțirea în rânduri și tratarea textului bidirecțional urmează convențiile fiecărei limbi, ceea ce contează pentru cititorii de scrieri precum araba sau ebraica.

## Medii acceptate

Construim cu HTML, CSS, JavaScript și WAI-ARIA standard și ținem la versiunile actuale ale browserelor principale, pe desktop și pe mobil: Chrome, Edge, Firefox și Safari. Tehnologiile asistive care respectă standardele web ar trebui să funcționeze, inclusiv cititoarele de ecran, dispozitivele cu comutator, controlul vocal și setările de zoom sau de mărime a textului din browser.

Unele funcții opționale, cum ar fi recunoașterea numelor pe dispozitiv, depind de capacitățile browserului. Instrumentul funcționează complet și fără ele.

## Limite cunoscute

Site-ul nu a fost auditat de o terță parte, așa că nu pretindem conformitate cu WCAG. Folosim WCAG 2.2 nivel AA ca reper și lucrăm spre el. Iată zonele în care știm că mai e de lucru:

- **Moduri cu contrast ridicat.** Nu am adăugat încă stiluri dedicate pentru modul forced-colors din Windows sau pentru preferința de contrast, deci aspectul în aceste moduri depinde de browserul tău.
- **Componente terțe.** Pasul de verificare umană e oferit de Cloudflare, iar pagina de discuții încorporează GitHub Discussions prin giscus. Nu controlăm accesibilitatea lor, dar te ajutăm cu plăcere dacă una te blochează. Pagina de stare a serviciului e un site separat, cu limitele lui.
- **Contribuții ale comunității.** Interfața și documentele sunt scrise de contribuitorii comunității și ești binevenit să te alături și să ajuți la îmbunătățirea lor. Vezi [Cum poți contribui](../contribute/ro.md).
- **Traducerea automată.** Rezultatul poate conține greșeli, iar sincronizarea sau stilul subtitrării originale pot să nu se potrivească tuturor playerelor, deci merită o verificare rapidă înainte de folosire. Dacă observi o problemă, ne-ar plăcea să aflăm. [Păreri și sugestii](../feedback/ro.md) explică cum.

## Raportează o barieră

Dacă ceva din instrument e greu sau imposibil de folosit, spune-ne, chiar dacă nu ești sigur că e o problemă de accesibilitate.

- **Raport public:** deschide un [issue pe GitHub](https://github.com/MontageSubs/subtitle-translator/issues) și descrie ce încercai să faci, ce s-a întâmplat și ce browser și ce tehnologie asistivă foloseai.
- **Mesaj privat:** scrie-i unui întreținător prin [Intră în comunitatea noastră](../community/ro.md) dacă preferi să nu postezi public.
- **Pull request-uri:** corecturile sunt foarte binevenite. Vezi [Cum poți contribui](../contribute/ro.md).

Proiectul e ținut de voluntari. Citim fiecare raport și luăm problemele de accesibilitate foarte în serios. Pentru alte erori și idei, vezi [Păreri și sugestii](../feedback/ro.md).
