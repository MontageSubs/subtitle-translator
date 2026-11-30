# Erklärung zur Barrierefreiheit

Der Montage Untertitel-Übersetzer soll mehr Menschen ermöglichen, Filme und Serien in einer Sprache zu genießen, die sie verstehen. Das funktioniert nur, wenn das Tool selbst von möglichst vielen Menschen genutzt werden kann. Auf dieser Seite beschreiben wir, was wir für die Barrierefreiheit getan haben, wo noch Arbeit vor uns liegt und wie du uns auf eine Barriere hinweisen kannst.

## Unser Anspruch

Das Tool soll für alle funktionieren, egal wie sie im Netz unterwegs sind und wie sie mit einer Seite umgehen. Dazu gehören Menschen, die mit der Tastatur navigieren, einen Screenreader nutzen, größeren Text oder weniger Bewegung brauchen, Sprachen von rechts nach links lesen oder ein einfaches Gerät und eine schwache Verbindung haben.

Derselbe Gedanke prägt den Rest des Projekts: keine Registrierung, keine Werbung und keine Bezahlung, damit weder Geld noch ein Konto zwischen einem Menschen und einem Untertitel stehen. Untertitel sind selbst schon eine Technologie der Barrierefreiheit. Sie helfen Menschen, die den Ton nicht hören können, die die Originalsprache nicht sprechen oder die einem Dialog als Text einfach besser folgen.

Für uns sind Probleme mit der Barrierefreiheit Fehler, die behoben werden müssen, keine Funktionswünsche.

## Was wir tun

- **Bedienung per Tastatur.** Der Übersetzer, der Untertitel-Editor (**Prüfen & Bearbeiten**) und die Dokumentation sind so gebaut, dass sie sich allein mit der Tastatur bedienen lassen. Es gibt Fokusanzeigen, und Dialoge halten den Fokus in sich, solange sie offen sind, verbergen die Seite dahinter vor Hilfstechnologien und geben den Fokus beim Schließen an die Stelle zurück, an der du warst.
- **Sprunglink.** Der Link „Zum Hauptinhalt springen“ ist auf jeder Seite die erste Station.
- **Semantik und ARIA.** Die Seiten nutzen passende Landmarken und Überschriften. Eigene Bedienelemente folgen Standardmustern: Sprachauswahlen verhalten sich wie Combobox und Listbox, Optionsgruppen wie Radiogruppen, Abschnitte wie Tab-Listen mit Unterstützung für Pfeiltasten, Pos1 und Ende, und der Fortschritt wie ein Fortschrittsbalken.
- **Ansagen.** Änderungen, die ohne Neuladen der Seite passieren, etwa die erkannte Ausgangssprache oder der automatische Wechsel der Zielsprache, werden über Live-Regionen angesagt.
- **Tastenkürzel im Editor.** Im Untertitel-Editor öffnet Strg oder Cmd mit F die Suche, mit H Suchen und Ersetzen, und mit Z und Y wird rückgängig gemacht und wiederholt. Die vollständige Liste steht im [Leitfaden zum Untertitel-Editor](../subtitle-editor/de.md).
- **Volltext-Ansichten.** Die Tabs Original, Übersetzung und Vergleich zeigen jede Zeile vollständig an, sodass ein Screenreader eine ganze Datei von Anfang bis Ende lesen kann.
- **Einfacher, auswählbarer Text.** Ein Großteil der Oberfläche ist normaler Text, der sich leicht markieren, kopieren und vorlesen lässt. Die Dokumentation und die Infoseiten sind vorgerendert und funktionieren auch ohne JavaScript. Der Übersetzer selbst braucht JavaScript und weist darauf hin, wenn es nicht verfügbar ist.
- **Sprachen der Oberfläche.** Die Oberfläche gibt es in vielen Sprachen, und die Liste wächst weiter. Jede Seite legt ihre Sprache und Textrichtung fest, und das Layout nutzt richtungsabhängige Stile, sodass Sprachen von rechts nach links wie Arabisch, Persisch, Hebräisch und Urdu korrekt gespiegelt dargestellt werden.
- **Bewegung und Farbe.** Animationen werden reduziert, wenn dein System weniger Bewegung anfordert, und das helle oder dunkle Erscheinungsbild folgt der Einstellung deines Systems.
- **Verständliche Fehlermeldungen.** Probleme mit einer Datei oder Übersetzung werden in einfacher Sprache neben der Ursache erklärt, mit einem Vorschlag, was du als Nächstes tun kannst.

## Untertitel als Barrierefreiheit

Das Tool dreht sich um die Arbeit mit Untertiteln, und einige Optionen sind für die Barrierefreiheit besonders wichtig:

- **SDH und Untertitel für Hörgeschädigte.** Geräuschbeschreibungen und Sprecherangaben helfen Menschen, die den Ton nicht hören können, bringen aber die maschinelle Übersetzung oft durcheinander. Die Option zum Entfernen ist für unterstützte Sprachen standardmäßig aktiv. Wenn du auf diese Beschreibungen angewiesen bist, schalte **SDH entfernen (Untertitel für Hörgeschädigte)** vor dem Übersetzen aus.
- **Zweisprachige Ausgabe.** Original und Übersetzung nebeneinander zu zeigen, hilft Sprachlernenden und allen, die die Übersetzung mit dem Dialog abgleichen möchten.
- **Lesbarkeitsprüfungen.** Der Untertitel-Editor weist auf zu lange Zeilen und zu hohes Lesetempo hin, mit je nach Sprache unterschiedlichen Schwellenwerten, denn schwer lesbare Untertitel sind ebenfalls ein Zugangsproblem.
- **Korrekte Typografie.** Zeichensetzung, Abstände, Zeilenumbrüche und der Umgang mit bidirektionalem Text folgen den Konventionen der jeweiligen Sprache. Das ist wichtig für Menschen, die in Schriften wie der arabischen oder hebräischen lesen.

## Unterstützte Umgebungen

Wir entwickeln mit Standard-HTML, -CSS, -JavaScript und WAI-ARIA und zielen auf die aktuellen Versionen der gängigen Desktop- und Mobilbrowser: Chrome, Edge, Firefox und Safari. Hilfstechnologien, die sich an Webstandards halten, sollten funktionieren, darunter Screenreader, Schaltergeräte, Sprachsteuerung sowie die Zoom- und Schriftgrößeneinstellungen des Browsers.

Einige optionale Funktionen, etwa die Namenserkennung auf dem Gerät, hängen von den Fähigkeiten des Browsers ab. Das Tool funktioniert auch ohne sie uneingeschränkt.

## Bekannte Einschränkungen

Die Website wurde nicht von Dritten geprüft, daher behaupten wir nicht, die WCAG zu erfüllen. Wir nehmen WCAG 2.2 Stufe AA als Maßstab und arbeiten darauf hin. In diesen Bereichen wissen wir, dass noch Arbeit nötig ist:

- **Hochkontrast-Modi.** Wir haben noch keine eigenen Stile für den erzwungenen Farbmodus von Windows oder die Kontrasteinstellung ergänzt, daher hängt das Aussehen in diesen Modi von deinem Browser ab.
- **Komponenten von Drittanbietern.** Die Verifizierung als Mensch stellt Cloudflare bereit, und die Diskussionsseite bindet GitHub Discussions über giscus ein. Auf deren Barrierefreiheit haben wir keinen Einfluss, helfen dir aber gern, wenn dich eine davon blockiert. Die Statusseite des Dienstes ist eine eigene Website mit eigenen Einschränkungen.
- **Beiträge der Community.** Die Oberfläche und die Dokumente werden von Mitgliedern der Community geschrieben, und du bist willkommen, mitzuhelfen, sie zu verbessern. Siehe [So kannst du beitragen](../contribute/de.md).
- **Maschinelle Übersetzung.** Die Ausgabe kann Fehler enthalten, und das ursprüngliche Timing oder der Stil der Untertitel passt womöglich nicht zu jedem Player, daher lohnt ein kurzer Blick vor der Verwendung. Wenn dir ein Problem auffällt, freuen wir uns, es zu erfahren. [Feedback und Vorschläge](../feedback/de.md) erklärt, wie.

## Eine Barriere melden

Wenn etwas am Tool schwer oder gar nicht zu nutzen ist, sag uns Bescheid, auch wenn du nicht sicher bist, ob es ein Problem der Barrierefreiheit ist.

- **Öffentliche Meldung:** Eröffne ein [GitHub-Issue](https://github.com/MontageSubs/subtitle-translator/issues) und beschreibe, was du tun wolltest, was passiert ist und welchen Browser und welche Hilfstechnologie du benutzt hast.
- **Private Nachricht:** Schreib einem Maintainer über [Komm in unsere Community](../community/de.md), wenn du nicht öffentlich posten möchtest.
- **Pull Requests:** Korrekturen sind sehr willkommen. Siehe [So kannst du beitragen](../contribute/de.md).

Das Projekt wird von Freiwilligen betrieben. Wir lesen jede Meldung und nehmen Probleme mit der Barrierefreiheit besonders ernst. Für andere Fehler und Ideen siehe [Feedback und Vorschläge](../feedback/de.md).
