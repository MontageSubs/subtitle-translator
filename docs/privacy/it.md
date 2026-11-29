# Informativa sulla privacy

Questa informativa sulla privacy si applica al **Traduttore di sottotitoli Montage**. Non è l'informativa generale della community MontageSubs, ma seguiamo gli stessi principi fondamentali: **privacy fin dalla progettazione, apertura e trasparenza**.

## La filosofia sulla privacy dietro questo strumento

Siamo una community di sottotitoli open source che lavora per passione. Questo strumento di traduzione è mantenuto da contributori della community che mettono volontariamente a disposizione tempo, competenze e risorse, ed esiste per servire tutti coloro che amano i sottotitoli.

Consideriamo la "privacy fin dalla progettazione" la premessa principale di questo strumento: **nessun account, nessun profilo utente, nessuna conservazione del contenuto dei sottotitoli**. Il nostro obiettivo è proteggere la tua privacy il più possibile continuando a offrire traduzioni di qualità.

## Come trattiamo i tuoi dati

### 1. Stato predefinito: trattiamo solo ciò che serve per tradurre

Ci impegniamo a offrire a tutti gli utenti una protezione della privacy ai massimi standard. **Salvo il caso in cui il meccanismo di protezione automatica descritto più sotto segnali un'attività anomala, non lasceremo nel nostro database alcun record associato a te.**

In pratica significa:

- **Nessuna registrazione né accesso**: il servizio non richiede login né registrazione. Non raccogliamo il tuo indirizzo email, il tuo nome o informazioni simili.
- **Nessuna profilazione**: siamo un'organizzazione senza scopo di lucro e non abbiamo alcun incentivo a costruire profili utente né ad analizzare dati comportamentali a fini di profitto.
- **Nessuna pubblicità commerciale**: ogni forma di pubblicità commerciale comporta rischi per la privacy. Non integriamo alcuna pubblicità commerciale, eliminando alla radice il rischio di tracciamento pubblicitario.
- **Nessun cookie**: un cookie è un piccolo dato memorizzato in modo persistente nel browser, di solito usato per mantenere lo stato di accesso o per il tracciamento tra siti. Il nostro servizio di traduzione non si basa sui cookie, perché gli impegni di nessun login, nessuna profilazione e nessuna pubblicità li rendono superflui.
- **I sottotitoli non vengono conservati**: i tuoi sottotitoli passano dai nostri server e vengono inoltrati ai fornitori di servizi a monte. **Non vengono mai scritti nel nostro database**; una volta elaborati ti vengono restituiti. Sappiamo solo quante traduzioni sono state completate oggi, non cosa è stato tradotto.
- **La cronologia dei sottotitoli è nelle tue mani**: la cronologia delle traduzioni è conservata solo nell'archiviazione locale del browser (tramite IndexedDB e localStorage) e non viene sincronizzata con il cloud né con i nostri server. Puoi cancellare questi dati quando vuoi.

**In base agli impegni sopra, dai nostri server passa solo il minimo di informazioni necessario:**

- **I sottotitoli che traduci**: non li conserviamo. Il server li inoltra ai fornitori a monte e te li restituisce al termine dell'elaborazione.
- **Identificativo anti-abuso**: viene scritto nel database solo quando il sistema rileva un'attività anomala, per contribuire a mantenere disponibile il servizio (vedi sotto).

### 2. Protezione automatica che mantiene il servizio disponibile

Durante l'uso normale, il nostro database non conserva record relativi alla tua visita, al tuo indirizzo IP né a qualsiasi informazione che possa identificarti.

Solo quando il sistema anti-abuso rileva un'attività anomala, il server scrive nel database un **identificativo anti-abuso** associato a quel traffico sospetto. L'identificativo viene conservato per non più di 40 giorni dall'ultima attività anomala e serve ad applicare i limiti di frequenza necessari o a bloccare automaticamente il traffico. Per ridurre al minimo i dati conservati, l'identificativo è derivato dall'indirizzo IP e da una stringa; il database non conserva gli indirizzi IP in chiaro. Anche in caso di violazione del database, risalire al tuo indirizzo IP da questo identificativo sarebbe molto difficile. L'identificativo non viene mai reso pubblico e viene eliminato automaticamente alla scadenza del periodo indicato.

In breve, finché il sistema di protezione non segnala la tua visita come anomala, il registro del tuo accesso non viene conservato nel nostro database.

### 3. Registri tecnici

Il servizio di traduzione gira su un Cloudflare Worker. La sua politica di registrazione è la seguente:

- **Servizio di traduzione**: per impostazione predefinita non registra le richieste nel dettaglio. Solo quando indaghiamo su errori di sistema o contrastiamo abusi dolosi che non si possono fermare altrimenti, attiviamo temporaneamente registri di osservazione. In quel periodo i registri possono contenere metadati tecnici come indirizzo IP e informazioni sul browser. Vi accedono solo i maintainer autorizzati, non vengono divulgati all'esterno e vengono disattivati non appena il problema è risolto.
- **Registro della traduzione**: i registri generati durante la traduzione dei sottotitoli sono conservati solo nel tuo browser, visibili solo a te e mantenuti temporaneamente. Se dovessimo indagare su un errore di traduzione, potremmo chiederti di condividere il registro pertinente. Poiché potrebbe contenere testo dei tuoi sottotitoli, per impostazione predefinita non vi abbiamo accesso. Possiamo chiederlo solo mentre ti aiutiamo a risolvere un problema di traduzione, e la decisione di condividerlo spetta interamente a te.

## Come le terze parti trattano i tuoi dati

Questo strumento gira sulle piattaforme seguenti o usa i servizi di terze parti seguenti, ciascuno con i propri registri e le proprie politiche. Queste piattaforme e questi servizi operano in tutto il mondo, quindi i dati possono essere trasferiti negli Stati Uniti, nel Regno Unito, nell'Unione Europea e in altre regioni.

### 1. Piattaforme di infrastruttura

- **GitHub**: ospita la pagina web e distribuisce il codice. [Informativa sulla privacy](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement)
- **Cloudflare**: esegue il relay di traduzione; fornisce rilevamento degli abusi e limitazione della frequenza, servizio CDN per alcune parti dello strumento, hosting di alcune risorse statiche, informazioni di stato e verifica umana; e conserva nel database solo gli identificativi anti-abuso degli accessi anomali. Questi identificativi non sono condivisi con nessun'altra piattaforma. [Informativa sulla privacy](https://www.cloudflare.com/privacypolicy/)
- **Turso**: conserva solo il numero di traduzioni e il numero di ciascun tipo di errore, senza informazioni personali.

### 2. Fornitori di servizi di traduzione

Usiamo un'architettura a relay: il contenuto dei tuoi sottotitoli viene elaborato nel browser e sui nostri server prima di essere inoltrato ai fornitori di servizi. I fornitori ricevono le richieste dai nostri server, non il tuo indirizzo IP. Inoltriamo il testo da tradurre, il tuo glossario, le note di contesto e altre informazioni correlate ai fornitori seguenti. Potremmo inoltrare anche il tipo di browser (User-Agent) per contribuire a mantenere disponibile il servizio.

- **Servizi supportati e relative informative sulla privacy**: [Google](https://policies.google.com/privacy), [DeepL](https://www.deepl.com/it/privacy), [Microsoft](https://www.microsoft.com/en-us/privacy/privacystatement).
- **Avviso importante sui rischi**: una volta consegnato il contenuto dei sottotitoli a un fornitore, il trattamento è determinato dalla politica di quel fornitore. Alcuni fornitori possono usare i dati inviati per migliorare o addestrare i propri modelli. **Ti preghiamo di non inviare sottotitoli che contengano dati personali sensibili, segreti commerciali o materiali estremamente riservati**, perché una volta inviati questi dati sono fuori dal nostro controllo.

### 3. Forum di discussione integrato

Per il forum di discussione nello strumento usiamo [giscus](https://giscus.app/). Secondo il sito di giscus, è un progetto open source che non traccia gli utenti e non mostra pubblicità, è gratuito e non richiede un database. Il contenuto delle discussioni è conservato in GitHub Discussions ed è soggetto all'informativa sulla privacy di GitHub. Il sito giscus.app è ospitato su Vercel, quindi anche Vercel può essere uno dei fornitori terzi coinvolti quando usi il forum di discussione. Vedi l'[Informativa sulla privacy di Vercel](https://vercel.com/legal/privacy-policy).

### 4. Modelli locali eseguiti nel browser

Per contribuire a migliorare la qualità della traduzione usiamo alcuni modelli open source eseguiti direttamente nel tuo browser. L'elaborazione del modello avviene nel browser e non invia dati a nessun server. Per mantenere la qualità e la stabilità del servizio, assicurare sempre la disponibilità di versioni testate e compatibili e ridurre il rischio di tracciamento da parte di terzi, ospitiamo i modelli sul nostro server di risorse statiche, che gira su Cloudflare.

Se il nostro server di risorse statiche non è disponibile, il tuo browser può connettersi direttamente ai fornitori a monte per scaricare o aggiornare i modelli. Attualmente si tratta di [Hugging Face](https://huggingface.co/privacy) e GitHub. Per i dettagli consulta le informative sulla privacy di ciascuno.

## I tuoi diritti e la conformità alla legge

- **Diritto di accesso e cancellazione**: poiché non creiamo account utente, non esiste alcun profilo personale. Se ritieni che la tua visita sia stata segnalata come anomala per errore e sia stato creato un "identificativo anti-abuso", puoi fornire il tuo indirizzo IP tramite i canali di contatto qui sotto e lo cancelleremo subito.
- **Controllo dei dati locali**: puoi cancellare in qualsiasi momento i record di traduzione conservati localmente tramite le impostazioni del browser o la pagina della cronologia nello strumento.
- **Tutela dei minori**: questo servizio non è rivolto ai minori di 13 anni, né all'età superiore eventualmente prevista dalla legge locale applicabile. Se un genitore o un tutore scopre che un minore ha inviato dati personali, ti preghiamo di contattarci subito attraverso i canali qui sotto.
- **Sui segnali di non tracciamento**: poiché applichiamo sempre a tutti gli utenti il massimo standard di privacy, i segnali "Do Not Track" (DNT) e Global Privacy Control (GPC) non cambiano il modo in cui il servizio funziona, dato che fin dall'inizio non ti tracciamo.

## Trasparenza

La fiducia va verificata, non solo promessa. In linea con il nostro impegno per la trasparenza, il [codice sorgente](https://github.com/MontageSubs/subtitle-translator) di questo strumento è completamente aperto e distribuito direttamente tramite GitHub Actions. Puoi leggere il codice per verificare il nostro progetto di privacy e confermare che i nostri impegni siano reali.

## Contatti

- **Segnalazione di problemi**: trovi come e dove segnalare in [Feedback e suggerimenti](../feedback/it.md).
- **Contatti per la privacy**: per domande generali apri una issue su GitHub; per questioni che riguardano informazioni sensibili, come il tuo indirizzo IP, scrivi in privato a uno dei maintainer tramite le chat nella pagina [Unisciti alla community](../community/it.md). In questo modo acconsenti all'uso di tali informazioni per gestire la tua richiesta, per esempio per eliminare l'identificativo corrispondente.


**Perché non c'è un indirizzo email pubblico?**  
Essendo un piccolo progetto open source mantenuto da volontari, preferiamo comunicare direttamente sulle piattaforme della community. Così si evita lo spam e le questioni arrivano al contributore giusto. Se in futuro creeremo un indirizzo email dell'organizzazione, questa sezione verrà aggiornata.

---

**Data di entrata in vigore:** 20 novembre 2026

**Cronologia delle versioni:** [Visualizza la cronologia delle modifiche](https://github.com/MontageSubs/subtitle-translator/commits/main/docs/privacy/it.md)

**Versione giuridicamente vincolante:** le versioni in inglese e in cinese sono i testi vincolanti di questa informativa. Le traduzioni in altre lingue hanno solo scopo di riferimento.
