# Ringraziamenti

Il Traduttore di sottotitoli Montage poggia sul lavoro di tante persone, progetti e organizzazioni, e questa pagina è il posto in cui li ringraziamo. Se vuoi dare una mano al progetto anche tu, parti da [Come contribuire](../contribute/it.md).

## Persone

| Nome | Ruolo | Grazie per |
| --- | --- | --- |
| Peter (Meow P) | Sviluppatore del progetto | Guida progettazione, sviluppo e manutenzione del progetto, e ha trasformato l'idea iniziale in uno strumento funzionante. |
| Joey | Membro della community | Ha fornito moltissimi test e riscontri che hanno aiutato il progetto a crescere, e lo ha sostenuto con costanza fin da quando era un prototipo ancora grezzo. |

## Progetti e modelli

Le liste di parole per i sottotitoli che velocizzano il riconoscimento di nomi e termini, e il riconoscimento dei contenuti SDH (sottotitoli per non udenti e ipoudenti), si basano sui seguenti progetti open source:

| Progetto | Realizzato da | Licenza | Usato per |
| --- | --- | --- | --- |
| [stopwords-iso](https://github.com/stopwords-iso/stopwords-iso) | stopwords-iso | MIT | Parole comuni in molte lingue |
| [most-common-words-by-language](https://www.npmjs.com/package/most-common-words-by-language) | I suoi maintainer | MIT | Liste di frequenza delle parole |
| [FrequencyWords](https://github.com/hermitdave/FrequencyWords) | hermitdave, dai dati di OpenSubtitles | CC BY-SA 4.0 | I dati di frequenza dietro le liste sopra |
| [stdlib first-name datasets](https://github.com/stdlib-js/stdlib) | stdlib | Apache-2.0 | Nomi propri inglesi |
| [Subtitle Edit](https://github.com/SubtitleEdit/subtitleedit) | I contributori di Subtitle Edit | MIT | Riconoscimento dei contenuti SDH |

I modelli di riconoscimento locali che puoi scaricare nell'app provengono da questi sviluppatori:

| Modello | Realizzato da | Licenza | Usato per |
| --- | --- | --- | --- |
| [BERT multilingual NER](https://huggingface.co/Xenova/bert-base-multilingual-cased-ner-hrl) | Davlan, convertito per il browser da Xenova | AFL-3.0 | Riconoscere i nomi in molte lingue |
| [DistilBERT multilingual NER](https://huggingface.co/Xenova/distilbert-base-multilingual-cased-ner-hrl) | Davlan, convertito per il browser da Xenova | AFL-3.0 | Un'opzione più leggera per le stesse lingue |
| [XLM-RoBERTa Japanese NER](https://huggingface.co/jiting/xlm-roberta-ner-japanese_onnx) | tsmatz, convertito per il browser da jiting | MIT | Riconoscere i nomi in giapponese |

## Organizzazioni e piattaforme

- [Weblate](https://hosted.weblate.org/projects/subtitle-translator/web-interface/) e [Crowdin](https://crowdin.com/project/montage-subtitle-translator) ospitano le traduzioni della nostra interfaccia, così i volontari di tutto il mondo possono lavorarci insieme.
- [Hugging Face](https://huggingface.co/) ospita i modelli elencati sopra.
- [GitHub](https://github.com/MontageSubs/subtitle-translator) e [Cloudflare](https://www.cloudflare.com/) ospitano il codice, il sito e i suoi servizi.

## Comparire nell'elenco

Chiunque abbia aiutato può comparire in questa pagina, e farlo o no è una scelta solo tua. Se vuoi che compaiano il tuo nome o il tuo soprannome, o preferisci di no, dillo a un maintainer o scrivilo nella [community](../community/it.md). Non aggiungiamo mai informazioni personali di nessuno senza il suo consenso.
