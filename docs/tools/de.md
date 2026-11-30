# Tools

Viele der Tools, die wir bauen, entstehen aus unserer eigenen Untertitelarbeit. Wenn uns etwas im Weg steht, suchen wir nach einem besseren Weg. Manchmal bedeutet das, ein kleines Skript zu schreiben. Manchmal wird daraus mehr.

Der Montage Untertitel-Übersetzer begann als eine Handvoll Python-Skripte, mit denen wir Untertitelvorschauen vorbereiteten, solange die manuelle Übersetzung noch lief. Mit der Zeit wurde daraus ein Tool, das auch andere nutzen konnten. Die folgenden Tools teilen wir aus demselben Grund: Wenn sie dir die Arbeit auch nur ein bisschen leichter machen, hat sich der Aufwand gelohnt.

---

## Schnellübersicht

| Tool | Was es macht | Link |
| :--- | :--- | :--- |
| **SVG-zu-ASS-Konverter** | Wandelt SVG-Grafiken in ASS-Zeichen-Tags um | [Tool öffnen](https://subs.js.org/svg-to-ass/) |
| **ASS-zu-SVG-Konverter** | Wandelt ASS-Zeichen-Tags in bearbeitbare SVG-Grafiken um | [Tool öffnen](https://subs.js.org/ass-to-svg/) |
| **ASS-Schriftarten-Subsetting und -Einbettung** | Bettet Schriftarten ein und verkleinert die Untertiteldatei | [Tool öffnen](https://subs.js.org/ass-subset/) |

## Details zu den Tools

### SVG-zu-ASS-Zeichenkonverter

Mit ASS-Zeichen-Tags lassen sich eigene Grafiken direkt in Untertiteln erzeugen, doch der Umgang damit ist nicht immer einfach. Wenn du schon einmal versucht hast, ein Design aus Illustrator oder Inkscape in eine ASS-Datei zu bekommen, bist du vermutlich auf das Problem gestoßen: SVG und ASS beschreiben Formen auf ganz unterschiedliche Weise.

Dieses Tool wandelt SVG-Grafiken in ASS-Zeichen-Tags um, damit du in dem Vektoreditor arbeiten kannst, den du kennst, und deine Entwürfe direkt in deine Untertitel übernehmen kannst. Alles läuft lokal in deinem Browser, deine Dateien verlassen also deinen Rechner nicht.

**Mitwirkende:** NickCollect, Meow P

**Links:** [Online-Tool](https://subs.js.org/svg-to-ass/) · [Quellcode](https://github.com/MontageSubs/svg-to-ass)

### ASS-zu-SVG-Zeichenkonverter

Manchmal musst du eine ältere Satzarbeit wieder aufgreifen oder schnell eine Grafik ändern, die in einer bestehenden Untertiteldatei steckt. Statt alles neu zu bauen, kannst du mit diesem Tool ASS-Zeichen-Tags wieder in bearbeitbare SVG-Grafiken umwandeln.

Öffne das Ergebnis in deinem liebsten Vektoreditor und mach dort weiter, wo du aufgehört hast. Die Umwandlung läuft vollständig in deinem Browser, ohne Upload.

**Mitwirkender:** NickCollect

**Links:** [Online-Tool](https://subs.js.org/ass-to-svg/) · [Quellcode](https://github.com/MontageSubs/ass-to-svg)

### Tool zum Subsetting und Einbetten von Schriftarten für ASS

Schriftarten prägen maßgeblich, wie ein Fansub aussieht. Doch Zuschauer haben nicht unbedingt dieselben Schriftarten installiert, und eine fehlende Schrift kann einen sorgfältig gesetzten Untertitel durcheinanderbringen. ASS erlaubt das Einbetten von Schriftarten, aber komplette Schriftdateien können die Untertitel unnötig aufblähen.

Mit diesem Tool kannst du Schriftarten in deine Untertitel einbetten und auf eine Teilmenge reduzieren, die nur die tatsächlich verwendeten Zeichen enthält. Es kann außerdem ASS-Zeichen-Tags in Schriftarten umwandeln, was hilft, Dateien schlank zu halten, ohne das gewünschte Aussehen zu verlieren. Die gesamte Verarbeitung läuft lokal in deinem Browser. Deine Untertitel- und Schriftdateien werden nie auf einen Server hochgeladen.

**Mitwirkende:** Meow P, NickCollect, JULIANLEEEEE

**Links:** [Online-Tool](https://subs.js.org/ass-subset/) · [Quellcode](https://github.com/MontageSubs/ass-subset/)

---

## Mehr von MontageSubs

Auf [GitHub](https://github.com/orgs/MontageSubs/repositories) und auf unserer [offiziellen Website](https://subs.js.org/) findest du mehr von unserer Arbeit, darunter weitere Tools und Projekte, an denen wir arbeiten.

Wenn du Ideen hast, einen Fehler findest oder mitmachen möchtest, freuen wir uns, von dir zu hören. Wir teilen gern, was wir gelernt haben, und bauen Dinge, die Untertitelarbeit für alle ein Stück leichter machen.

**Viel Spaß beim Untertiteln! ❤️**
