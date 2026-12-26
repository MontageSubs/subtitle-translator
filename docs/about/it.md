# Informazioni sul Traduttore di sottotitoli Montage

Il Traduttore di sottotitoli Montage è un traduttore di sottotitoli open source e gratuito, sviluppato e mantenuto dalla community MontageSubs. Traduce file di sottotitoli SRT, VTT e ASS tra più di 200 lingue e può leggere i sottotitoli direttamente dai video MKV. Nessuna registrazione, nessuna pubblicità, nessun tracciamento degli utenti.

## Chi siamo

MontageSubs è una community senza scopo di lucro di appassionati di cinema e serie TV, sottotitolatori e sviluppatori. Ci stanno a cuore i dettagli dei sottotitoli: la qualità della traduzione, la precisione dei tempi e un typesetting professionale.

La nostra community ha anche un proprio gruppo di fansub, MontageSubs, che realizza i sottotitoli interamente a mano. È un lavoro meticoloso e lento: un solo titolo può richiedere settimane. Il risultato è che molti film e serie non ricevono mai un fansub, e chi guarda deve aspettare oppure accontentarsi di una traduzione automatica di bassa qualità.

## Perché abbiamo creato un traduttore di sottotitoli

Volevamo una via di mezzo: uno strumento rapido e semplice che dia a chiunque una traduzione leggibile con un buon impaginato, senza configurazioni complicate e senza costi.

Lo strumento è nato come un insieme di script interni per preparare bozze di traduzione per i sottotitolatori del nostro team. Poiché è cresciuto dal lavoro reale sui sottotitoli, ha le funzioni di cui chi sottotitola ha bisogno, come la lettura dei sottotitoli dai file video, la gestione dei sottotitoli per non udenti e il controllo della velocità di lettura. Poi lo abbiamo rifinito e aperto a tutti.

## Come funziona il traduttore di sottotitoli

La maggior parte degli strumenti di traduzione invia i sottotitoli al motore riga per riga. Così si perde il contesto circostante: le frasi che si estendono su più righe di sottotitoli vengono tradotte a pezzi, e il risultato è un dialogo artificiale, termini incoerenti ed espressioni sbagliate.

Il nostro sistema prima unisce le righe di sottotitoli correlate in frasi complete, poi le raggruppa per scena. Ogni scena viene inviata al motore di traduzione come testo continuo, senza marcatori di tempo né formattazione, così il motore comprende l'intera conversazione.

La parte più difficile è riportare la traduzione sulla linea temporale originale: separare le frasi tradotte e rimetterle in ogni riga di sottotitoli con i suoi tempi. È particolarmente complicato per le lingue senza confini di parola netti, come cinese e giapponese. Dedichiamo moltissimo impegno a questa fase, perché tempi e struttura restino intatti in tutte le coppie di lingue.

## Funzioni per il lavoro sui sottotitoli

- **Traduzione per scene.** Il motore di traduzione riceve intere scene anziché righe isolate. Un cursore ti permette di regolare quanto finemente dividere le scene, in base al tipo di contenuto che traduci.
- **Glossario forzato.** I nomi e i termini che stabilisci vengono applicati in modo coerente in tutta la traduzione, anche con motori che non supportano i glossari.
- **Rilevamento dei nomi sul dispositivo.** Per le coppie di lingue in cui i nomi si scrivono in modo diverso, come dall'inglese al giapponese, un piccolo modello eseguito nel browser riconosce i nomi e prepara un glossario da controllare.
- **Recupero dei tempi e correzione automatica.** Le frasi tradotte vengono riallineate ai sottotitoli originali, e gli errori causati dal motore, come segmenti mancanti o corrotti, vengono rilevati e corretti automaticamente.
- **Strumenti specifici per i sottotitoli.** Leggi i sottotitoli direttamente dai video MKV, rimuovi le indicazioni SDH, mantieni i testi delle canzoni nella lingua originale, esporta sottotitoli bilingue o file ASS con stili.
- **Revisione integrata.** L'editor di sottotitoli offline, con vista di confronto affiancata, segnala traduzioni mancanti, testo originale rimasto, righe troppo lunghe e velocità di lettura eccessiva. Vedi la [Guida all'editor di sottotitoli](../subtitle-editor/it.md).
- **I dati restano sul tuo dispositivo.** La cronologia delle traduzioni e i modelli scaricati sono conservati nel browser, e l'interfaccia è disponibile in molte lingue.

Per conoscere la tecnologia dietro queste funzioni, vedi [Motori di traduzione e modelli supportati](../model-access/it.md).

## Lingue supportate e perché abbiamo scelto la NMT

Lo strumento supporta più di 200 lingue. Una copertura ampia non significa la stessa qualità in ogni coppia di lingue, e alcuni casi hanno ancora bisogno di miglioramenti. Continuiamo a perfezionarlo in base ai riscontri della community.

Ci chiedono spesso perché non usiamo un modello linguistico di grandi dimensioni (LLM) basato su IA. In generale gli LLM traducono meglio, ma un tipico file di sottotitoli conta circa 1.500 righe, ed elaborarne tante per ogni utente è troppo costoso per un servizio comunitario gratuito, mentre il miglioramento di qualità non ripaga la spesa.

Perciò abbiamo scelto la traduzione automatica neurale (NMT) e abbiamo investito molto nell'elaborazione che la circonda. I motori NMT di oggi hanno assorbito molti dei vantaggi degli LLM (IA): rispondono in fretta, costano poco e sono molto meno rigidi della vecchia traduzione automatica. Il punto debole sta nel modo in cui di solito si trattano i sottotitoli: i servizi tradizionali di traduzione automatica dei sottotitoli lavorano senza contesto, in genere riga per riga, e le espressioni spesso risultano fuori bersaglio. Lo risolviamo con la traduzione per scene, a cui si aggiungono glossario forzato, rilevamento dei nomi, recupero dei tempi e correzione automatica. Questa parte costituisce la maggior parte del codice del progetto e ci permette di spingere la qualità della NMT il più in alto possibile. Se i costi degli LLM scendessero abbastanza, saremmo felici di supportarli, e quote API o altre risorse sono benvenute. I dettagli sono in [Come contribuire](../contribute/it.md).

## Privacy e trasparenza

Lo strumento non richiede un account, non ha pubblicità e non crea profili né traccia gli utenti. Non usiamo cookie. I sottotitoli passano dai nostri server solo per raggiungere il motore di traduzione e non vengono mai salvati.

Il codice è completamente aperto e il sito viene distribuito direttamente tramite GitHub Actions, quindi chiunque può verificare come funziona. I dettagli sono nell'[Informativa sulla privacy](../privacy/it.md).

## Limiti e disponibilità del servizio

Il progetto è mantenuto da volontari nel loro tempo libero. Cerchiamo di mantenere il servizio stabile, ma trattandosi di un lavoro senza scopo di lucro non possiamo garantire che sia sempre attivo. Manutenzione, cambiamenti da parte dei fornitori a monte o impegni dei maintainer possono causare interruzioni temporanee. Grazie per la comprensione. I dettagli sono nei [Termini di servizio](../terms/it.md).

Una precisazione è doverosa: questo strumento non può sostituire la competenza di un traduttore professionista. Il suo scopo è portare buone traduzioni di sottotitoli a quante più persone possibile, producendo in pochi secondi un file di sottotitoli completo, ben impaginato e piuttosto accurato. La traduzione automatica può comunque sbagliare, e un typesetting ASS complesso può richiedere ritocchi a mano, quindi controlla il risultato prima di pubblicarlo.

## Partecipa

Il Traduttore di sottotitoli Montage è un progetto della community e ogni forma di contributo è benvenuta: codice, segnalazioni di bug, idee, traduzione dell'interfaccia, lavoro nella community, quote API o anche solo parlarne ad altri.

- **Codice sorgente:** [Repository GitHub](https://github.com/MontageSubs/subtitle-translator)
- **Community:** [Unisciti alla community](../community/it.md)
- **Come aiutare:** [Come contribuire](../contribute/it.md)
- **Regole della community:** [Codice di condotta](../code-of-conduct/it.md)
- **Accessibilità:** [Dichiarazione di accessibilità](../accessibility/it.md)
- **Sicurezza:** [Guida alla divulgazione delle vulnerabilità](../security/it.md)

---

<div align="center">

Fatto con amore ❤️ Community MontageSubs

</div>
