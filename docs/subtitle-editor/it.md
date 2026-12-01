# Guida all'editor di sottotitoli

Quando una traduzione è completa, puoi aprire l'editor di sottotitoli integrato per leggere il risultato riga per riga, correggere ciò che suona male e regolare dove ogni riga compare sullo schermo. Una volta caricata la pagina funziona anche offline: la modifica avviene nel tuo browser, e ciò che scrivi nell'editor non viene inviato da nessuna parte.

Questa guida passa in rassegna ogni parte dell'editor, comprese le scorciatoie da tastiera e alcune cose che non fa.

## Aprire l'editor

Scegli **Anteprima e modifica** su un file completato. L'editor si apre in una finestra sopra la pagina. Usa **Ingrandisci** se ti serve più spazio; la finestra ricorda le sue dimensioni per tutta la visita. **Chiudi** la chiude e, se hai modifiche non applicate, ti viene prima chiesta una conferma.

Le tue modifiche entrano nel file scaricato solo quando scegli **Applica le modifiche**. Il pulsante resta disattivato finché qualcosa non cambia. Dopo l'applicazione, le schede **Originale** e **Traduzione** si aggiornano, e la nota "Modificato" accanto al pulsante indica quando hai applicato l'ultima volta.

## Le schede in breve

Le schede in alto nella finestra sono **Editor**, **Glossario**, **Contesto**, **Originale**, **Traduzione** e **Confronto**. L'Editor è dove si svolge la maggior parte del lavoro. Le altre sono trattate nelle rispettive sezioni più sotto.

## Leggere la scheda Editor

Ogni riga di sottotitoli è una scheda. La parte superiore di ciascuna mostra il numero di riga e i tempi, per esempio `#12 · 00:01:02,345 → 00:01:04,100`. Sotto ci sono il testo originale, in sola lettura, e la traduzione, che puoi modificare. Una riga senza traduzione mostra il segnaposto **Traduzione mancante**.

Le schede sono raggruppate in scene, con separatori etichettati **Scena 1**, **Scena 2** e così via. Sono gli stessi gruppi di scene che il traduttore usa per tenere insieme il contesto, quindi sono una buona guida per capire dove finisce una conversazione e ne inizia un'altra.

Per modificare, clicca sul testo della traduzione e scrivi. Incollare inserisce sempre testo semplice. Premi Invio per andare a capo e Esc o Ctrl+Invio per terminare. Se raggiungi una scheda con il tasto Tab, premi Invio per iniziare a modificarla.

## Evidenziazioni e indicatori

Una striscia colorata corre lungo il bordo iniziale di ogni scheda, e qualche altro segnale ti dice cosa succede:

- **Striscia di colore d'accento:** hai modificato questa riga da quando è stata generata la traduzione.
- **Striscia rossa e tinta rossa:** alla riga manca la traduzione, oppure potrebbe esserci rimasto del testo originale.
- **Striscia arancione e tinta arancione:** la riga è troppo lunga o la velocità di lettura è troppo alta. In alcuni layout bilingue gli avvisi di riga lunga usano una tinta più tenue.
- **Tinta tenue con il testo corrispondente evidenziato:** la riga corrisponde alla tua ricerca. Il risultato corrente ha una tinta più forte e una striscia d'accento.
- **Contorno tratteggiato:** la riga è selezionata per una modifica in blocco.
- **Sottile barra di indicatori accanto all'elenco:** una mappa dell'intero file. Gli indicatori mostrano i risultati della ricerca e i tipi di problemi che hai attivato, e cliccandone uno si salta a quella riga.

Rosso e arancione compaiono solo per i tipi di problema che attivi, come descritto subito sotto.

## Controlli dei problemi

Quando l'editor trova dei problemi, sopra l'elenco compare una fila di pulsanti, ciascuno con un conteggio: **Traduzione mancante**, **Potrebbe esserci rimasto del testo originale**, **Riga troppo lunga** e **Velocità di lettura (CPS)**. CPS significa caratteri al secondo, quindi un numero più alto lascia meno tempo di lettura al pubblico. Le soglie dipendono dalla lingua di destinazione.

Clicca un pulsante per evidenziare quelle righe e mostrarne i numeri come piccoli chip che puoi cliccare per saltare a ciascuna. Clicca di nuovo per disattivarlo. Le modifiche vengono ricontrollate mentre scrivi, quindi una riga smette di essere segnalata appena la correggi. Se **Mostra solo i risultati** è attivo e la casella di ricerca è vuota, attivare un tipo di problema restringe l'elenco a quelle sole righe.

## Ricerca

La casella di ricerca cerca sia nel testo originale sia nella traduzione, senza distinguere maiuscole e minuscole. Accanto, una freccia apre **Altri strumenti di ricerca**: il numero di risultati (come 3/12), **Mostra solo i risultati**, **Risultato precedente** e **Risultato successivo**, **Annulla** e **Ripeti**, e **Trova e sostituisci**.

Puoi cercare in tre modi:

- **Testo:** scrivi una parola o una frase qualsiasi. I risultati vengono evidenziati nelle schede.
- **Tempo:** scrivi un tempo come `01:02:03`, `1:02` o `90s`, oppure un intervallo come `00:10-00:20`. Arrivi alla riga visibile in quel momento, o alla più vicina.
- **Numero di riga:** scrivi `#42` per trovare la riga 42.

Con **Mostra solo i risultati** disattivato, ogni riga resta al suo posto, i risultati sono evidenziati e l'elenco scorre fino al primo. Attivandolo, l'elenco si riduce alle sole righe corrispondenti. È il modo più semplice per trattare uno schema, per esempio ogni riga con una nota musicale. La scelta viene ricordata fino al ricaricamento della pagina.

Usa **Risultato successivo** e **Risultato precedente**, o le scorciatoie qui sotto, per scorrere i risultati.

## Trova e sostituisci

Scegli **Trova e sostituisci** o premi Ctrl+H per mostrare una seconda riga con il campo **Sostituisci con**. **Sostituisci** cambia il risultato corrente e **Sostituisci tutto** cambia ogni risultato.

La sostituzione tocca solo le traduzioni, mai il testo originale, e richiede esattamente il testo che hai digitato, maiuscole e minuscole comprese. Dopo ogni esecuzione, un breve messaggio indica quante righe sono cambiate e quante sono state saltate perché il risultato si trovava nel testo originale. Una sostituzione completa vale come un unico passaggio per l'annullamento.

## Annulla e ripeti

**Annulla** e **Ripeti** ripercorrono le tue modifiche, sostituzioni e cambi di posizione. Tutto ciò che scrivi in una scheda durante una sessione di modifica vale come un unico passaggio. La cronologia dura finché non chiudi l'editor e non comprende le modifiche nelle schede Contesto e Glossario.

## Scorciatoie da tastiera

Su macOS usa Cmd al posto di Ctrl. Le scorciatoie funzionano nella scheda Editor mentre l'editor è la finestra in primo piano.

| Scorciatoia | Cosa fa |
| --- | --- |
| Ctrl+F | Porta il focus sulla casella di ricerca |
| Ctrl+H | Apre Trova e sostituisci |
| Invio o ↓ nella casella di ricerca | Va al risultato successivo |
| Maiusc+Invio o ↑ nella casella di ricerca | Va al risultato precedente |
| Ctrl+Z | Annulla |
| Ctrl+Y o Ctrl+Maiusc+Z | Ripete |
| Invio su una scheda con il focus | Inizia a modificare |
| Invio durante la modifica | Inserisce un a capo |
| Esc o Ctrl+Invio durante la modifica | Termina la modifica |
| Maiusc+clic su una scheda | Seleziona un intervallo di righe |
| Esc | Chiude la riga di sostituzione, oppure chiude la finestra se la riga è già chiusa |

Quando il cursore è nella casella di ricerca o di sostituzione, Ctrl+Z e Ctrl+Y agiscono sul testo di quel campo, non sulle modifiche ai sottotitoli.

## Selezionare più righe

Clicca su una parte vuota di una scheda, lontano dal testo, per selezionarla. Clicca di nuovo per deselezionarla. Tieni premuto Maiusc e clicca su un'altra scheda per selezionare ogni riga tra le due. Le righe bloccate vengono saltate.

La selezione segue ciò che l'elenco mostra. Se cerchi con **Mostra solo i risultati** attivo, puoi selezionare il primo e l'ultimo risultato per prendere in un colpo solo tutte le righe corrispondenti.

La selezione in blocco serve a cambiare la posizione di molte righe insieme. Vedi la sezione successiva.

## Cambiare la posizione dei sottotitoli

Ogni scheda ha una piccola icona di posizione alla fine dell'intestazione. È evidenziata quando la riga è diversa dalla posizione predefinita. Cliccala e si apre una finestra intitolata **Posizione dei sottotitoli** con una griglia di nove posizioni, da in alto a sinistra a in basso a destra. Scegline una e la riga si sposta.

Per spostare più righe insieme, selezionale prima come descritto sopra, poi clicca l'icona di posizione di una qualsiasi riga selezionata. La finestra avrà allora come titolo il numero di righe, e la tua scelta si applicherà a tutte. Canzoni e testi a schermo sono motivi frequenti per farlo.

Le posizioni vengono scritte nel file come allineamento ASS, impostazioni cue WebVTT o tag SRT. Quanto un player le rispetti varia, soprattutto con SRT.

## La riga di credito "Fai conoscere il progetto"

Se **Fai conoscere il progetto** è attivo, una breve riga di credito viene aggiunta dopo l'ultima riga di sottotitoli e mostrata per qualche secondo. Nell'editor compare come ultima scheda, etichettata **Originale conservato**. Non si può modificare né spostare e non fa parte della traduzione. Viene generata da un'impostazione, non dai tuoi sottotitoli.

Per toglierla, chiudi l'editor, apri **Risultato** nel traduttore, espandi **Altre opzioni** e disattiva **Fai conoscere il progetto**. La prossima volta che apri l'editor, la scheda non ci sarà più. È attiva di default perché è uno dei modi in cui le persone scoprono lo strumento. [Come contribuire](../contribute/it.md#support-this-project) spiega l'idea e perché ci farebbe molto piacere se la lasciassi attiva.

## Contesto e Glossario

Queste due schede contengono le stesse impostazioni che puoi definire prima di tradurre. Il **Glossario** è un elenco di termini con la traduzione che vuoi per ciascuno. Il **Contesto** è una breve nota di sfondo, con un contatore di caratteri, che aiuta il motore a capire la storia. **Prendi dalla cronologia** copia le note da un lavoro precedente. Alcuni motori non supportano il contesto e in quel caso la scheda è bloccata.

Scegli **Applica le modifiche** per salvarle. Avranno effetto alla prossima traduzione di questo file e non cambiano le righe che stai vedendo adesso.

## Originale, Traduzione e Confronto

**Originale** mostra il file di sottotitoli di partenza come testo, e **Traduzione** mostra il file tradotto esattamente come verrà scaricato. Entrambe hanno un pulsante **Scarica**. La scheda Traduzione cambia solo dopo aver scelto **Applica le modifiche**.

**Confronto** affianca i due file, allineati riga per riga, con i nomi delle lingue in basso. Lo scorrimento orizzontale è collegato tra i due lati. È in sola lettura, quindi è ideale per un ultimo controllo sul file vero.

## Limiti

- Il testo originale non si può modificare. Si possono modificare solo le traduzioni.
- La riga di credito è bloccata, come descritto sopra.
- Con il layout **Separati**, la griglia delle posizioni offre solo collocazioni per la traduzione, cioè la sua riga e quella centrale. L'area dell'altra lingua è fissa, quindi non puoi cambiarne la posizione. Separati vale solo per l'output bilingue e SRT torna a Sovrapposti.
- La cronologia dell'annullamento si perde quando chiudi l'editor, e le modifiche a Contesto e Glossario non ne fanno parte.
- La ricerca per tempo o per numero di riga seleziona le righe, ma non evidenzia il testo.

## Lingue da destra a sinistra

Nelle lingue dell'interfaccia da destra a sinistra, l'intero editor viene specchiato. Schede, strumenti di ricerca, la striscia su ogni scheda e l'icona di posizione si scambiano di lato, e le icone di annulla e ripeti si invertono. Per questo la guida parla di inizio e fine delle cose invece che di sinistra e destra. Il testo dei sottotitoli in ogni scheda segue la direzione della propria lingua.

## Segnalare problemi

Il link **Come si usa** in fondo alla finestra dell'editor ti porta a questa pagina. Se qualcosa nell'editor non si comporta come descritto qui, vogliamo saperlo, e [Feedback e suggerimenti](../feedback/it.md) spiega come inviare una segnalazione.

Aiuta molto se includi il numero di riga (come `#12`), cosa stavi facendo subito prima e il numero di versione mostrato in fondo alla pagina. Per gli aspetti di accessibilità e tastiera dell'editor, vedi la [Dichiarazione di accessibilità](../accessibility/it.md).
