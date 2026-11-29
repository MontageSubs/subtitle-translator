# Strumenti

La maggior parte degli strumenti che realizziamo nasce dal nostro lavoro sui sottotitoli. Quando un passaggio è una seccatura, cerchiamo un modo per renderlo più semplice. A volte ne esce un piccolo script, altre volte qualcosa che cresce fino a diventare uno strumento vero e proprio.

Anche il Traduttore di sottotitoli Montage è nato così: da pochi script Python che usavamo per preparare traduzioni preliminari mentre il team traduceva ancora a mano. Col tempo è diventato qualcosa che possono usare anche gli altri. Condividiamo gli strumenti qui sotto per lo stesso motivo: se ti alleggeriscono il lavoro anche solo un po', è già qualcosa.

---

## In breve

| Strumento | Cosa fa | Link |
| :--- | :--- | :--- |
| **Convertitore da SVG ad ASS** | Trasforma la grafica SVG in comandi di disegno ASS | [Apri lo strumento](https://subs.js.org/svg-to-ass/) |
| **Convertitore da ASS a SVG** | Riporta i comandi di disegno ASS a SVG modificabile | [Apri lo strumento](https://subs.js.org/ass-to-svg/) |
| **Subset e incorporamento font ASS** | Incorpora i font e alleggerisce i file di sottotitoli | [Apri lo strumento](https://subs.js.org/ass-subset/) |

## Gli strumenti nel dettaglio

### Convertitore da SVG a comandi di disegno ASS

I comandi di disegno ASS permettono di creare grafica direttamente nei sottotitoli, ma lavorarci non è affatto piacevole. Chiunque abbia provato a portare un disegno da Illustrator o Inkscape in un file ASS lo sa: SVG e ASS descrivono le forme in modi completamente diversi.

Questo strumento converte la grafica SVG in comandi di disegno ASS, così puoi disegnare nell'editor vettoriale che preferisci e portare il lavoro direttamente nei sottotitoli. Tutto gira nel browser, quindi i tuoi file non lasciano mai il dispositivo.

**Contributori:** NickCollect, Meow P

**Link:** [Strumento online](https://subs.js.org/svg-to-ass/) · [Codice sorgente](https://github.com/MontageSubs/svg-to-ass)

### Convertitore da comandi di disegno ASS a SVG

A volte serve riaprire un vecchio typesetting o ritoccare al volo una grafica nascosta in profondità in un sottotitolo esistente. Invece di ridisegnare da zero, usa questo strumento per riportare i comandi di disegno ASS a SVG modificabile.

Apri il risultato nell'editor vettoriale che preferisci e riparti da dove eri rimasto. La conversione avviene interamente nel browser, senza caricare nulla.

**Contributori:** NickCollect

**Link:** [Strumento online](https://subs.js.org/ass-to-svg/) · [Codice sorgente](https://github.com/MontageSubs/ass-to-svg)

### Strumento di subset e incorporamento font per ASS

I font contano molto nel carattere di un fansub. Ma il dispositivo di chi guarda potrebbe non avere lo stesso font, e senza di esso un typesetting curato con fatica può andare in pezzi. ASS supporta l'incorporamento dei font, ma incorporare l'intero file appesantisce inutilmente i sottotitoli.

Questo strumento ti permette di incorporare i font nei sottotitoli tenendo solo i caratteri effettivamente usati. Può anche trasformare i comandi di disegno ASS in un font, così il file diventa più leggero senza cambiare l'aspetto. Tutta l'elaborazione avviene nel browser: il file dei sottotitoli e i font non vengono mai caricati su un server.

**Contributori:** Meow P, NickCollect, JULIANLEEEEE

**Link:** [Strumento online](https://subs.js.org/ass-subset/) · [Codice sorgente](https://github.com/MontageSubs/ass-subset/)

---

## Di più da MontageSubs

Puoi vedere gli altri nostri lavori su [GitHub](https://github.com/orgs/MontageSubs/repositories) e sul [sito ufficiale](https://subs.js.org/), insieme ad altri strumenti e progetti a cui stiamo lavorando.

Se hai un'idea, trovi un bug o vuoi dare una mano, ci fa sempre piacere sentirti. Ci piace condividere ciò che abbiamo imparato e costruire cose che rendano il lavoro sui sottotitoli un po' più leggero per tutti.

**Buon divertimento con i sottotitoli! ❤️**
