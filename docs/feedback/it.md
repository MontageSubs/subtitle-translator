# Feedback e suggerimenti

Hai trovato un bug o hai un'idea per migliorare lo strumento? Faccelo sapere.

<div align="center">

| [Segnala un bug](https://github.com/MontageSubs/subtitle-translator/issues/) | [Partecipa alla discussione](https://github.com/MontageSubs/subtitle-translator/discussions/) |
| :---: | :---: |

</div>

Le sezioni qui sotto descrivono le situazioni più comuni e cosa allegare quando segnali un problema.

---

## Problemi di traduzione

I problemi di traduzione rientrano di solito in due gruppi.

**1. La traduzione suona poco naturale**

Frasi rigide, scelte lessicali infelici o errori grammaticali dipendono in genere dal motore di traduzione e dal contesto che riceve. Puoi provare così:

- **Glossario**: stabilisci in anticipo come tradurre nomi propri e termini, così restano coerenti in tutto il file. Abbiamo adattato questa funzione perché funzioni con i diversi motori di traduzione.
- **Rileva i termini**: per le lingue supportate, il modello integrato estrae i nomi dei personaggi e crea un glossario per te, così i nomi restano coerenti. (Nota: tra lingue che usano l'alfabeto latino i nomi propri di solito non cambiano, quindi per quelle coppie di lingue la funzione non è disponibile.)
- **Contesto**: descrivi la scena o l'argomento della conversazione come sfondo per il motore di traduzione (per esempio: "È una storia sull'amore di una madre e su un salvataggio. Rachel fa di tutto per salvare suo figlio."). Il campo serve a fornire informazioni di sfondo, non a dare ordini all'IA. Non scriverci istruzioni come "traduci in modo più naturale".
- **Intervallo tra le scene (traduzione per scene)**: i motori di traduzione possono dimenticare i dettagli precedenti quando ricevono testi lunghi. Per evitarlo traduciamo per scene, dividendo i sottotitoli in segmenti in base al valore di Intervallo tra le scene (30 secondi di default). Per episodi con meno di 500 righe di dialogo, scendere a 15 secondi dà spesso risultati migliori. Puoi impostarlo da 0 a 99.999 secondi. Con 0 ogni riga di sottotitoli viene tradotta da sola, e la traduzione tende a risultare frammentata. Se invece l'intervallo è troppo grande, il motore può perdere il filo e la qualità cala.
- **Cambia motore di traduzione**: magari un altro gestisce meglio quella lingua o quello stile.

**2. La traduzione si rompe**

Se il testo originale finisce nella traduzione, la punteggiatura è nel posto sbagliato o alcune righe restano non tradotte, il problema potrebbe essere nel nostro codice.

Prima di tradurre uniamo le righe di sottotitoli correlate in frasi complete, poi dividiamo la traduzione di nuovo nei segmenti originali. Strutture di frase e formati di sottotitoli diversi possono far inceppare questo passaggio.

Non conserviamo sul server né i file di sottotitoli né il contenuto tradotto, quindi per riprodurre il problema ci serve il file di sottotitoli originale. Quando segnali un problema, allega per favore:

- Il file di sottotitoli originale.
- La lingua di destinazione e uno screenshot delle impostazioni a schermo.
- Il registro della traduzione sotto il pulsante di download.
- Le righe problematiche e il risultato che ti aspettavi.

**Sul registro della traduzione:** l'area del registro contiene le informazioni diagnostiche della traduzione in corso. Per ragioni di privacy, il registro viene inviato direttamente dal motore di traduzione al tuo browser e il team di sviluppo non può vederlo. Allegarlo alla segnalazione ci aiuta moltissimo a individuare il problema.

Il registro non viene conservato in modo permanente. Aggiornare la pagina o avviare una nuova traduzione lo cancella, quindi copialo o salvalo prima.

**Quando una parte del contenuto non viene tradotta**

Se i sottotitoli originali mescolano più lingue, il motore di traduzione può avere difficoltà a individuare la lingua di input e saltare parte del contenuto.

Per esempio, traducendo in francese un dialogo che passa di continuo dall'inglese allo spagnolo, persino "Rilevamento automatico (online)" può non distinguere le due lingue. Il motore capisce una lingua e ignora l'altra, lasciando righe non tradotte.

Abbiamo provato molti approcci, ma quando le lingue cambiano di continuo il problema può persistere. Ridurre l'Intervallo tra le scene e usare allo stesso tempo "Rilevamento automatico (online)" può aiutare. Un intervallo troppo basso, però, rende più difficile per il motore seguire il filo della conversazione.

**Suggerimento:** i motori pensati soprattutto per l'inglese spesso se la cavano male con le altre lingue, mentre quelli progettati per altre lingue di solito capiscono l'inglese. Se i tuoi sottotitoli contengono inglese e un'altra lingua (per esempio inglese e spagnolo), prova a impostare come lingua di input quest'altra lingua (per esempio lo spagnolo). Il motore potrebbe gestire meglio entrambe.

## Problemi di connessione al servizio

Alcuni utenti segnalano di non riuscire ad accedere al servizio o a usarlo. Di solito la causa è una di queste due.

La prima è la rete. Potresti incontrare timeout o non riuscire a raggiungere i nostri server. Abbiamo cercato di ridurre la quantità di dati e la latenza di connessione, ma in alcune zone le condizioni di rete possono comunque creare problemi.

La seconda sono i blocchi pubblicitari e i filtri DNS. Alcuni di questi strumenti bloccano per errore i sottodomini usati dal nostro server di backend, impedendo al servizio di funzionare.

Se non riesci a connetterti, trovi i passaggi per risolvere in [Non riesci ad accedere al servizio? Potrebbe essere il tuo filtro DNS](../service-access/it.md).

## Interfaccia e funzioni

Se qualcosa non funziona come dovrebbe o un pulsante non risponde, faccelo sapere.

L'anteprima dei sottotitoli è in realtà un piccolo [editor](../subtitle-editor/it.md) che gira nel browser e gestisce in tempo reale la conversione dei formati e la compatibilità dei sottotitoli. Prima di segnalare un problema, assicurati di usare la versione più recente: clicca sul numero di versione in fondo alla pagina e attendi qualche secondo per il controllo degli aggiornamenti. Il problema potrebbe essere già stato risolto nella nuova versione. Se persiste, indica il numero di versione nella segnalazione.

## Vulnerabilità di sicurezza

Se scopri una vulnerabilità di sicurezza o un grave difetto logico, contatta in privato gli sviluppatori principali. Non pubblicarlo su GitHub Issues né nei canali pubblici della community, così avremo il tempo di analizzarlo e correggerlo prima che i dettagli si diffondano. Maggiori informazioni nella [Guida alla divulgazione delle vulnerabilità](../security/it.md).

---

## Dove segnalare

**GitHub Issues**

[GitHub Issues](https://github.com/MontageSubs/subtitle-translator/issues/) è il canale principale per le segnalazioni di bug e per seguire le correzioni.

**Piattaforme della community**

Se non hai un account GitHub, puoi comunque contattarci attraverso le chat della community. Vedi [Unisciti alla community](../community/it.md).

**GitHub Discussions**

Usa [GitHub Discussions](https://github.com/MontageSubs/subtitle-translator/discussions/) per condividere esperienze, scambiare idee e proporre miglioramenti. Le segnalazioni di bug vanno in Issues.

Se pensi di partecipare alla community, dedica qualche minuto alla lettura del [Codice di condotta](../code-of-conduct/it.md).

---

## Grazie per l'aiuto

Grazie per il tempo che dedichi a segnalare problemi e a migliorare il progetto.

Ogni bug risolto e ogni suggerimento fa avanzare il progetto di un passo. Questo lavoro non pesa solo sui maintainer. Gli utenti che segnalano problemi, condividono esperienze e propongono idee contribuiscono a dare forma a questo strumento. È ciò che rende un progetto open source il lavoro di un'intera community.
