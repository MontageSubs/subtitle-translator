# Aiutaci a localizzare il Traduttore di sottotitoli Montage

Il Traduttore di sottotitoli Montage è un progetto open source curato insieme dalla community. Crediamo che la lingua non debba essere un muro tra le persone e i sottotitoli, o le storie di altre culture. Che tu sia traduttore, sottotitolatore, sviluppatore o semplicemente appassionato di lingue, qui c'è posto per te. Ogni contributo, grande o piccolo, rende lo strumento migliore per tutti.

## Come intendiamo la traduzione

Una buona localizzazione non è tradurre parola per parola. Si tratta di rendere lo strumento naturale e piacevole da usare, qualunque sia la lingua dell'utente. Ecco alcuni principi che seguiamo:

* **Traduci il senso, non le parole.** Prenditi un momento per capire cosa fa davvero un pulsante o un'opzione prima di tradurla. Poi esprimi quell'idea in modo chiaro e naturale nella tua lingua.
* **L'IA è uno strumento, non sostituisce la revisione umana.** L'IA aiuta a tradurre in fretta, ma sbaglia facilmente tono, sfumature e contesto. Non accettiamo traduzioni solo automatiche che nessuno abbia riletto.
* **Chiedi quando hai dubbi.** Gli strumenti per sottotitoli hanno parecchia terminologia tecnica. Se non sei sicuro di cosa significhi una funzione o un'opzione, chiedi nella community o su GitHub Discussions e troviamo insieme l'espressione giusta.
* **Usa i codici lingua in modo coerente.** Seguiamo gli standard [ISO 639](https://it.wikipedia.org/wiki/ISO_639) e [BCP 47](https://it.wikipedia.org/wiki/Codice_di_lingua_IETF). Se possibile, usa i codici lingua di due lettere, per esempio `en` per l'inglese. Per le varianti regionali usa i tag BCP 47, per esempio `pt-BR` per il portoghese del Brasile.
* **Conosci la licenza.** Tutti i contributi sono sotto Licenza MIT. Leggi il [Codice di condotta](../code-of-conduct/it.md) prima di contribuire.

---

## Come contribuire

La localizzazione è solo uno dei tanti modi per partecipare. Che ti piaccia giocare con le parole, scrivere documentazione o programmare, c'è un posto dove puoi dare una mano. Guarda la [pagina dei contributi](../contribute/it.md) per gli altri modi.

### 1. Interfaccia utente

Le traduzioni dell'interfaccia sono gestite tramite Weblate e Crowdin, non modificando direttamente i file su GitHub. Puoi migliorare le traduzioni esistenti o aggiungere una nuova lingua.

* **Dove contribuire:** usa una delle piattaforme qui sotto.
    * [Weblate](https://hosted.weblate.org/projects/subtitle-translator/web-interface/)
    * [Crowdin](https://crowdin.com/project/montage-subtitle-translator)
* **Come iniziare:** è la prima volta su queste piattaforme? [Unisciti alla community](../community/it.md) e ti aiuteremo a partire.
* **Nuove lingue:** puoi iniziare direttamente su una delle piattaforme oppure farcelo sapere tramite [GitHub Issues](https://github.com/MontageSubs/subtitle-translator/issues/) o [GitHub Discussions](https://github.com/MontageSubs/subtitle-translator/discussions).
* **Flusso di lavoro:** invio sulla piattaforma → i compagni di squadra rivedono e approvano → test sul ramo `beta` → rilascio dal ramo `main`.

### 2. Documentazione

Le guide e i documenti della community sono scritti in [Markdown](https://it.wikipedia.org/wiki/Markdown) e conservati nella cartella `docs/` del repository.

* **Dove contribuire:** modifica i documenti direttamente su GitHub e invia una PR.
* **Modifica rapida:** clicca su "Migliora questa pagina" in cima alla pagina o accanto al titolo per aprire il file corrispondente su GitHub.
    * Se il documento non esiste ancora nella tua lingua, il link porta alla versione inglese. Crea un nuovo file con il codice lingua corrispondente, per esempio `pt-BR.md`.
* **Evita lavoro doppio:** prima di cominciare, controlla la cartella `docs/` sul ramo `beta` per assicurarti che nessuno stia già lavorando allo stesso documento.
* **Struttura dei file:** i nomi delle cartelle, come `about/`, fanno parte dell'URL della pagina e il percorso è lo stesso in tutte le lingue.
* **Flusso di lavoro:** invia una PR → i maintainer principali rivedono → unione in `main` per il rilascio (alcuni documenti passano prima da `beta` per ulteriori rifiniture).

### 3. Metadati del sito

I metadati del sito si trovano in `app/src/metadata/`, un file per lingua (come `en.json`). Aiutano le persone a capire cos'è il progetto, cosa sa fare e dove trovare informazioni, che stiano navigando sul web, usando i social o interrogando strumenti di IA.

Buoni metadati richiedono più di una traduzione letterale. Pensa a come gli utenti della tua lingua descriverebbero naturalmente il progetto e le sue funzioni. Adatta nome, descrizione e riassunti delle funzioni perché risultino chiari e familiari agli utenti locali. Usa il codice lingua ISO 639 o BCP 47 corretto. Le modifiche si inviano tramite PR, si testano sul ramo `beta` e poi si uniscono al ramo `main` per il rilascio.

### 4. Schede di presentazione dei modelli

La descrizione di ogni modello che gira sul dispositivo si trova in `app/src/model-catalog/`. Ogni modello ha il proprio file [JSON](https://it.wikipedia.org/wiki/JavaScript_Object_Notation) e i codici lingua servono a contrassegnare il contenuto tradotto.

Puoi aiutare a rendere più chiara la descrizione di un modello modificando il suo file JSON e inviando una PR. L'obiettivo è che capacità e caratteristiche di ogni modello siano facili da capire per gli utenti.

### 5. Gestione dei sottotitoli specifica per lingua

Le regole specifiche per ogni lingua si trovano in `app/src/lib/subtitle/language/`. Comprendono le convenzioni di presentazione dei sottotitoli, le regole di elaborazione e l'ordine di priorità.

Se conosci il modo di fare sottotitoli o le abitudini del pubblico nella tua lingua, ci farebbe davvero piacere un aiuto per rifinire queste regole e renderle più aderenti alla pratica. Non serve saper programmare. Condividi ciò che sai con la community: maintainer e sviluppatori ti aiuteranno a tradurlo in codice.

---

## Costruiamo insieme

Siamo persone che amano i sottotitoli e che hanno voglia di imparare le une dalle altre. Che tu sia un traduttore esperto, uno sviluppatore interessato agli strumenti per sottotitoli o solo qualcuno a cui piacciono i sottotitoli fatti con cura, qui sei il benvenuto.

Passa a salutare, condividi le tue idee e aiutaci a rendere la traduzione dei sottotitoli più semplice per tutti. Puoi anche dare un'occhiata alla [pagina dei contributi](../contribute/it.md) per altri modi di partecipare.

* **Community:** [Unisciti alla community](../community/it.md)
* **Link del progetto:** [GitHub Discussions](https://github.com/MontageSubs/subtitle-translator/discussions) | [Codice sorgente](https://github.com/MontageSubs/subtitle-translator)

**Ringraziamenti**

I contributori possono essere ricordati nella pagina dei [Ringraziamenti](../acknowledgements/it.md). Comparire o no, e con quale nome, dipende solo da te: se vuoi che il tuo nome appaia o preferisci restare discreto, basta dirlo a un maintainer o scriverlo nella community. Non pubblicheremo mai informazioni personali senza il tuo consenso.
