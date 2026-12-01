# Guida alla divulgazione delle vulnerabilità

Il Traduttore di sottotitoli Montage è un servizio pubblico, progettato per essere accessibile senza registrazione né accesso, con la privacy al centro. Poiché può usarlo chiunque, le risorse su cui si regge devono essere protette per restare equamente disponibili a tutti. Lo facciamo con una protezione anti-abuso sviluppata da noi, che applica controlli a più livelli, e prendiamo sul serio la sua sicurezza.

Apprezziamo chi dedica del tempo a individuare potenziali vulnerabilità e a segnalarle in modo responsabile. Il tuo impegno ci aiuta a mantenere il servizio sicuro e affidabile per l'intera community.

Questa guida spiega quali problemi segnalare, come comunicarli in privato e cosa aspettarti dopo aver inviato una segnalazione.

## Cosa rientra tra i problemi di sicurezza

Un problema di sicurezza è una vulnerabilità che può mettere a rischio gli utenti o il servizio. Le debolezze nella protezione anti-abuso ci interessano in modo particolare, perché tutela le risorse che tutti condividono. Alcuni esempi:

- Ottenere accesso non autorizzato ai sistemi interni.
- Aggirare o indebolire i limiti di frequenza o la protezione anti-abuso, per esempio per usare il servizio oltre la propria quota equa.
- Far sì che utenti legittimi vengano limitati per errore.
- Usare richieste piccole per consumare una parte sproporzionata delle risorse condivise.
- Iniettare script o altri contenuti dannosi in una pagina, nell'anteprima dei sottotitoli o nel risultato della traduzione (per esempio tramite cross-site scripting).
- Esporre informazioni sensibili, come chiavi API o token di accesso.
- Sfruttare un difetto logico che potrebbe avere gravi conseguenze sulla sicurezza.

Hai dubbi sul fatto che qualcosa rientri? Preferiamo saperlo. Usa il canale di segnalazione privato descritto qui sotto.

## Come segnalare una vulnerabilità in privato

Ti chiediamo di non divulgare problemi di sicurezza tramite GitHub Issues, GitHub Discussions o canali di chat pubblici. Una segnalazione pubblica può mettere a rischio utenti e servizio prima che sia disponibile una correzione.

Piuttosto, [unisciti alla nostra community](../community/it.md) e scrivi in privato a un maintainer principale o a un amministratore della community. È il modo più rapido per contattarci. Non devi condividere subito tutti i dettagli. Un breve messaggio che dica che hai un dubbio di sicurezza basta per iniziare la conversazione. Quando ti confermeranno che si può parlarne in privato, potrai inviare la segnalazione completa.

Se la chat non fa per te, o preferisci GitHub, puoi usare anche la [segnalazione privata di vulnerabilità](https://github.com/MontageSubs/subtitle-translator/security/advisories/new). Lascia anche un breve messaggio in chat, così ce ne accorgiamo prima.

## Cosa includere nella segnalazione

Per aiutarci a capire e a indagare il problema, includi quante più delle seguenti informazioni possibile:

- **Descrizione del problema:** cosa hai trovato e perché ritieni che rappresenti un rischio per la sicurezza.
- **Passaggi per riprodurlo:** fornisci passaggi chiari con esempi pertinenti. Se servono un file di sottotitoli o una richiesta, usa contenuti creati da te, non di altri.
- **Versione e ambiente interessati:** puoi vedere la versione attuale cliccando sul numero di versione in fondo all'app. Se puoi, indica anche il browser e la sua versione.
- **Impatto potenziale:** cosa potrebbe fare un aggressore sfruttando il problema?
- **Preferenze sulla menzione:** dicci come vuoi essere menzionato, oppure se preferisci restare anonimo.

Non preoccuparti se non puoi fornire ogni dettaglio. Tutto ciò che puoi condividere aiuterà la nostra indagine.

## Cosa succede dopo la segnalazione

Essendo un progetto portato avanti dalla community, non possiamo garantire tempi di risposta fissi. Faremo del nostro meglio per confermare la ricezione della tua segnalazione, indagare sul problema e lavorare a una correzione il prima possibile.

Quando la correzione sarà pronta, la rilasceremo e ti avviseremo. Potremmo anche contattarti se ci servono ulteriori informazioni o chiarimenti nel frattempo.

Nel frattempo, ti chiediamo di mantenere riservati la vulnerabilità e qualsiasi dettaglio che possa identificarla o riprodurla fino al rilascio della correzione.

## Divulgazione e menzione

Dopo la correzione, potremmo pubblicare una breve descrizione della vulnerabilità e di come è stata risolta.

Se vuoi essere menzionato, saremo lieti di riconoscere il tuo contributo nell'annuncio. Lo faremo solo con il tuo permesso e non pubblicheremo mai le tue informazioni personali senza il tuo consenso. La menzione può anche prendere la forma di un posto nella pagina dei [Ringraziamenti](../acknowledgements/it.md), di nuovo solo se lo desideri.

## Linee guida per i test

Limita i test a ciò che serve per verificare il problema. Ti chiediamo di evitare qualsiasi azione che possa riguardare altri utenti o la stabilità del servizio.

In particolare, ti chiediamo di non:

- Eseguire scansioni automatiche né inviare grandi quantità di richieste al servizio, perché potrebbero esaurire le risorse condivise. Se testare la protezione anti-abuso sembra richiedere volumi elevati, descrivi il tuo approccio e chiedici prima.
- Interrompere il servizio né impedire ad altri utenti di usarlo.
- Usare l'ingegneria sociale nei confronti dei maintainer o di altri membri della community.

Se hai dubbi sull'opportunità di un test, chiedicelo in privato prima di procedere.

## Versioni supportate

Le correzioni di sicurezza vengono rilasciate per l'ultima versione dell'app web e del servizio. Non manteniamo attivamente le versioni precedenti, quindi assicurati di usare l'ultima e verifica che il problema persista prima di inviare la segnalazione.

## Fuori ambito

Le seguenti questioni sono fuori dall'ambito di questo processo di divulgazione:

- Vulnerabilità nei servizi di terze parti da cui dipendiamo, inclusi fornitori di hosting, motori di traduzione e piattaforme della community. Segnala questi problemi direttamente ai fornitori interessati.
- Risultati di strumenti automatici che non dimostrano un problema di sicurezza riproducibile né un impatto significativo.
- Attacchi denial-of-service e altri attacchi ad alto volume in sé. Una debolezza delle nostre protezioni che un attacco simile metta in luce resta invece nell'ambito.
- Ingegneria sociale e attacchi fisici.

---

## Grazie

La sicurezza è una responsabilità condivisa, e non potremmo farcela senza persone a cui importa abbastanza da aiutare.

Che tu abbia scoperto una vulnerabilità, ci abbia aiutato a indagare su un problema o semplicemente dedicato del tempo a segnalare qualcosa che sembrava fuori posto, apprezziamo sinceramente il tuo contributo.

Grazie per aiutarci a rendere il Traduttore di sottotitoli Montage un posto più sicuro e migliore per tutti.
