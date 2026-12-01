# Dichiarazione di accessibilità

Il Traduttore di sottotitoli Montage esiste perché più persone possano godersi film e programmi nella lingua che capiscono. Questo ha senso solo se lo strumento stesso è utilizzabile dal maggior numero possibile di persone. Questa pagina spiega cosa abbiamo fatto per l'accessibilità, dove c'è ancora lavoro da fare e come segnalarci un ostacolo.

## Il nostro impegno

Vogliamo che lo strumento funzioni per tutti, qualunque cosa usino per navigare e comunque interagiscano con una pagina. Questo include chi si muove con la tastiera, usa lettori di schermo, ha bisogno di testo più grande o di meno movimento, legge lingue scritte da destra a sinistra o usa dispositivi e connessioni modesti.

La stessa idea dà forma al resto del progetto: nessuna registrazione, nessuna pubblicità, nessun costo, perché né il denaro né un account si frappongano tra una persona e i sottotitoli. I sottotitoli sono già di per sé una tecnologia di accessibilità. Aiutano chi non può sentire l'audio, chi non conosce la lingua originale e chi semplicemente segue meglio i dialoghi leggendoli.

Consideriamo i problemi di accessibilità come bug da correggere, non come richieste di funzionalità.

## Cosa abbiamo fatto

- **Uso da tastiera.** Il traduttore, l'editor di sottotitoli (**Anteprima e modifica**) e la documentazione sono progettati per essere utilizzabili da tastiera. Ci sono indicatori di focus, e le finestre di dialogo mantengono il focus al proprio interno finché sono aperte, nascondono la pagina sottostante alle tecnologie assistive e restituiscono il focus al punto in cui eri alla chiusura.
- **Link di salto.** Il link "Vai al contenuto principale" è la prima tappa di ogni pagina.
- **Semantica e ARIA.** Le pagine usano landmark e intestazioni corretti. I controlli personalizzati seguono schemi standard: i selettori di lingua si comportano come combobox e listbox, i gruppi di opzioni come gruppi di radio, le sezioni come elenchi di schede con supporto per i tasti freccia, Home e Fine, e l'avanzamento come barra di avanzamento.
- **Annunci.** Le modifiche che avvengono senza ricaricare la pagina, come la lingua di origine rilevata o il cambio automatico della lingua di destinazione, vengono annunciate tramite regioni live.
- **Scorciatoie dell'editor.** Nell'editor di sottotitoli, Ctrl o Cmd con F apre la ricerca, con H apre Trova e sostituisci, e con Z e Y annulla e ripete. L'elenco completo è nella [Guida all'editor di sottotitoli](../subtitle-editor/it.md).
- **Viste a testo completo.** Le schede Originale, Traduzione e Confronto mostrano ogni riga di sottotitoli per intero, così un lettore di schermo può leggere l'intero file dall'inizio alla fine.
- **Testo semplice e selezionabile.** Gran parte dell'interfaccia è testo normale, facile da selezionare, copiare e far leggere ad alta voce. La documentazione e le pagine informative sono pre-renderizzate e funzionano anche senza JavaScript. Il traduttore in sé richiede JavaScript e lo segnala quando non è disponibile.
- **Lingue dell'interfaccia.** L'interfaccia è disponibile in molte lingue, e l'elenco continua a crescere. Ogni pagina imposta la propria lingua e direzione del testo, e il layout usa stili sensibili alla direzione, così le lingue da destra a sinistra come arabo, persiano, ebraico e urdu vengono specchiate correttamente.
- **Movimento e colore.** Le animazioni vengono ridotte quando il sistema chiede meno movimento, e l'aspetto chiaro o scuro segue l'impostazione del tuo sistema.
- **Messaggi di errore chiari.** I problemi con un file o una traduzione sono spiegati con parole semplici accanto a ciò che li ha causati, con un suggerimento su cosa fare dopo.

## I sottotitoli come accessibilità

Lo strumento è costruito attorno al lavoro sui sottotitoli, e alcune opzioni contano in modo particolare per l'accessibilità:

- **SDH e sottotitoli per non udenti.** Le descrizioni dei suoni e le etichette dei parlanti sono utili a chi non può sentire l'audio, ma tendono a confondere la traduzione automatica. L'opzione per rimuoverle è attiva di default per le lingue supportate. Se ti servono quelle descrizioni, disattiva **Rimuovi le indicazioni per non udenti (SDH)** prima di tradurre.
- **Output bilingue.** Mostrare originale e traduzione insieme aiuta chi impara le lingue e chiunque voglia confrontare la traduzione con il dialogo.
- **Controlli di leggibilità.** L'editor di sottotitoli segnala le righe troppo lunghe e le velocità di lettura troppo alte, con soglie diverse per lingua, perché dei sottotitoli difficili da leggere sono anch'essi un problema di accesso.
- **Tipografia corretta.** Punteggiatura, spaziatura, a capo e gestione del testo bidirezionale seguono le convenzioni di ciascuna lingua, il che conta per chi legge scritture come l'arabo o l'ebraico.

## Ambienti supportati

Sviluppiamo con HTML, CSS, JavaScript e WAI-ARIA standard e puntiamo alle versioni attuali dei principali browser su desktop e dispositivi mobili: Chrome, Edge, Firefox e Safari. Le tecnologie assistive che seguono gli standard web dovrebbero funzionare, inclusi lettori di schermo, dispositivi a pulsante, controllo vocale e zoom del browser o impostazioni di dimensione del testo.

Alcune funzioni opzionali, come il riconoscimento dei nomi sul dispositivo, dipendono dalle capacità del browser. Lo strumento funziona pienamente anche senza.

## Limiti noti

Il sito non è stato verificato da una terza parte, quindi non dichiariamo la conformità alle WCAG. Prendiamo come riferimento le WCAG 2.2 livello AA e puntiamo a raggiungerlo. Ecco le aree che sappiamo richiedere ancora lavoro:

- **Modalità ad alto contrasto.** Non abbiamo ancora aggiunto stili dedicati alla modalità colori forzati di Windows né alle preferenze di contrasto, quindi in queste modalità l'aspetto dipende dal tuo browser.
- **Componenti di terze parti.** Il passaggio di verifica umana è fornito da Cloudflare, e la pagina di discussione incorpora GitHub Discussions tramite giscus. Non controlliamo la loro accessibilità, ma saremo felici di aiutarti se uno dei due ti ostacola. La pagina di stato del servizio è un sito separato con i suoi limiti.
- **Contributi della community.** L'interfaccia e i documenti sono scritti dai contributori della community, e puoi dare una mano per migliorarli. Vedi [Come contribuire](../contribute/it.md).
- **Traduzione automatica.** L'output può contenere errori, e la temporizzazione o lo stile dei sottotitoli originali possono non andare bene su ogni player, quindi vale la pena un controllo veloce prima dell'uso. Se noti un problema, vogliamo saperlo. [Feedback e suggerimenti](../feedback/it.md) spiega come segnalarlo.

## Segnala un ostacolo

Se qualcosa nello strumento è difficile o impossibile da usare, faccelo sapere, anche se hai dubbi che conti come problema di accessibilità.

- **Segnalazione pubblica:** apri una [issue su GitHub](https://github.com/MontageSubs/subtitle-translator/issues) e descrivi cosa cercavi di fare, cosa è successo e quale browser e tecnologia assistiva stai usando.
- **Messaggio privato:** contatta un maintainer tramite [Unisciti alla community](../community/it.md) se preferisci non scrivere in pubblico.
- **Pull request:** le correzioni sono molto gradite. Vedi [Come contribuire](../contribute/it.md).

Il progetto è portato avanti da volontari. Leggiamo ogni segnalazione e prendiamo i problemi di accessibilità con particolare serietà. Per altri bug e idee, vedi [Feedback e suggerimenti](../feedback/it.md).
