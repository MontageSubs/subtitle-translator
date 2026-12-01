# Non riesci ad accedere al servizio? Potrebbe essere il tuo filtro DNS

Il backend del Traduttore di sottotitoli Montage gira su Cloudflare Workers. Usiamo il dominio di secondo livello gratuito `sub.qzz.io` come punto d'ingresso al servizio, e le regole del firewall su questo dominio lo proteggono dagli abusi. Abbiamo scelto un dominio gratuito perché vogliamo tenere i costi il più bassi possibile, così che questo progetto senza scopo di lucro possa durare il più a lungo possibile.

Alcuni filtri DNS, come le liste a cui si iscrivono AdGuard o Pi-hole, per esempio "HaGeZi's Badware Hoster Blocklist", considerano `qzz.io` un dominio a rischio. È comprensibile: chiunque può registrare un sottodominio lì, e qualcuno può ospitare contenuti dannosi sul proprio. Noi non ospitiamo nulla del genere, e il nostro codice sorgente è aperto a chiunque voglia verificarlo.

## Se ti hanno mandato qui

Probabilmente questa pagina ti è stata mostrata perché il tuo DNS blocca `sub.qzz.io`, il dominio che usiamo per servirti. Se puoi, aggiungi `sub.qzz.io` alla tua lista di eccezioni. Non serve sbloccare l'intero `qzz.io`: non usiamo sottodomini di nessun altro e non possiamo parlare per ciò che altri ospitano lì.

## Se non usi un filtro DNS

Potrebbe essere il tuo provider di rete, o un altro punto della tua connessione, a bloccarlo. [Unisciti alla community](../community/it.md) e raccontaci cosa ti succede. I membri saranno felici di aiutarti a capire cosa sta accadendo, e le tue segnalazioni ci aiutano a capire quanto sia diffuso il problema.

Ci scusiamo per il disagio e ti ringraziamo per la pazienza.
