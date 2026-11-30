# Leitfaden zum Untertitel-Editor

Wenn eine Übersetzung fertig ist, kannst du den integrierten Untertitel-Editor öffnen, um das Ergebnis Zeile für Zeile zu lesen, zu korrigieren, was seltsam klingt, und anzupassen, wo jede Zeile auf dem Bildschirm erscheint. Nach dem Laden der Seite funktioniert er offline: Die Bearbeitung findet in deinem Browser statt, und nichts, was du im Editor tippst, wird irgendwohin gesendet.

Dieser Leitfaden geht jeden Teil des Editors durch, einschließlich der Tastenkürzel und einiger Dinge, die er nicht kann.

## Den Editor öffnen

Wähle bei einer fertigen Datei **Prüfen & Bearbeiten**. Der Editor öffnet sich in einem Fenster über der Seite. Mit **Maximieren** bekommst du mehr Platz; das Fenster merkt sich seine Größe für den Rest deines Besuchs. **Schließen** schließt es, und wenn es nicht übernommene Änderungen gibt, wirst du vorher um Bestätigung gebeten.

Deine Änderungen gelangen erst in den Download, wenn du **Änderungen übernehmen** wählst. Die Schaltfläche bleibt deaktiviert, bis sich etwas ändert. Nach dem Übernehmen werden die Tabs **Original** und **Übersetzung** aktualisiert, und der Hinweis „Bearbeitet“ neben der Schaltfläche zeigt, wann du zuletzt übernommen hast.

## Die Tabs im Überblick

Die Tabs oben im Fenster sind **Editor**, **Glossar**, **Kontext**, **Original**, **Übersetzung** und **Vergleich**. Im Editor findet der Großteil der Arbeit statt. Die übrigen werden in ihren eigenen Abschnitten weiter unten erklärt.

## Den Editor-Tab lesen

Jede Untertitelzeile ist eine Karte. Oben auf jeder Karte stehen die Zeilennummer und ihr Timing, zum Beispiel `#12 · 00:01:02,345 → 00:01:04,100`. Darunter stehen der Originaltext, der schreibgeschützt ist, und die Übersetzung, die du bearbeiten kannst. Eine Zeile ohne Übersetzung zeigt den Platzhalter **Übersetzung fehlt**.

Die Karten sind in Szenen gruppiert, mit Trennern wie **Szene 1**, **Szene 2** und so weiter. Es sind dieselben Szenengruppen, die der Übersetzer genutzt hat, um den Kontext zusammenzuhalten, und sie zeigen gut, wo ein Gespräch endet und das nächste beginnt.

Zum Bearbeiten klickst du auf den Übersetzungstext und tippst. Beim Einfügen wird immer reiner Text eingefügt. Mit Eingabe machst du einen Zeilenumbruch, mit Esc oder Strg+Eingabe beendest du die Bearbeitung. Wenn du eine Karte mit der Tab-Taste erreichst, drücke Eingabe, um mit dem Bearbeiten zu beginnen.

## Hervorhebungen und Markierungen

Ein farbiger Streifen läuft am Anfangsrand jeder Karte entlang, und einige weitere Hinweise zeigen, was los ist:

- **Streifen in Akzentfarbe:** Du hast diese Zeile bearbeitet, seit die Übersetzung erzeugt wurde.
- **Roter Streifen und Tönung:** Der Zeile fehlt die Übersetzung, oder es ist möglicherweise Originaltext darin geblieben.
- **Oranger Streifen und Tönung:** Die Zeile ist zu lang, oder das Lesetempo ist zu hoch. In manchen zweisprachigen Layouts nutzen Warnungen zu langen Zeilen eine hellere Tönung.
- **Helle Tönung mit markiertem Treffertext:** Die Zeile passt zu deiner Suche. Der aktuelle Treffer erhält eine kräftigere Tönung und einen Akzentstreifen.
- **Gestrichelte Umrandung:** Die Zeile ist für eine Stapeländerung ausgewählt.
- **Schmale Markierungsleiste neben der Liste:** Eine Übersicht über die ganze Datei. Die Markierungen zeigen Suchtreffer und die von dir aktivierten Problemarten, und ein Klick darauf springt zu dieser Zeile.

Rot und Orange erscheinen nur für die Problemarten, die du aktiviert hast, wie unten beschrieben.

## Probleme prüfen

Wenn der Editor Probleme findet, erscheint über der Liste eine Reihe von Schaltflächen, jede mit einer Anzahl: **Übersetzung fehlt**, **Originaltext möglicherweise noch vorhanden**, **Zeile zu lang** und **Lesetempo (CPS)**. CPS steht für Zeichen pro Sekunde; ein höherer Wert lässt Zuschauern also weniger Zeit zum Lesen. Die Schwellenwerte hängen von der Zielsprache ab.

Klicke auf eine Schaltfläche, um diese Zeilen hervorzuheben und ihre Nummern als kleine Chips anzuzeigen, auf die du klicken kannst, um zur jeweiligen Zeile zu springen. Ein weiterer Klick schaltet sie wieder aus. Bearbeitungen werden beim Tippen erneut geprüft, eine Zeile wird also nicht mehr markiert, sobald du sie korrigiert hast. Ist **Nur Treffer anzeigen** aktiv und das Suchfeld leer, schränkt das Aktivieren einer Problemart die Liste auf genau diese Zeilen ein.

## Suche

Das Suchfeld durchsucht Original und Übersetzung, ohne Groß- und Kleinschreibung zu unterscheiden. Neben dem Feld öffnet ein Pfeil **Weitere Suchoptionen**: die Trefferzahl (etwa 3/12), **Nur Treffer anzeigen**, **Vorheriger Treffer** und **Nächster Treffer**, **Rückgängig** und **Wiederholen** sowie **Suchen & Ersetzen**.

Du kannst auf drei Arten suchen:

- **Text:** Gib ein beliebiges Wort oder eine Wortgruppe ein. Treffer werden in den Karten markiert.
- **Zeit:** Gib eine Zeitmarke wie `01:02:03`, `1:02` oder `90s` ein oder einen Bereich wie `00:10-00:20`. Du springst zu der Zeile, die zu diesem Zeitpunkt angezeigt wird, oder zur nächstgelegenen.
- **Zeilennummer:** Gib `#42` ein, um Zeile 42 zu finden.

Ist **Nur Treffer anzeigen** ausgeschaltet, bleiben alle Zeilen an ihrem Platz, Treffer werden hervorgehoben, und die Liste scrollt zum ersten. Schaltest du es ein, schrumpft die Liste auf die passenden Zeilen. Das ist der einfachste Weg, ein Muster abzuarbeiten, etwa alle Zeilen mit einer Musiknote. Die Wahl bleibt bis zum Neuladen der Seite erhalten.

Mit **Nächster Treffer** und **Vorheriger Treffer** oder den Tastenkürzeln unten gehst du durch die Ergebnisse.

## Suchen & Ersetzen

Wähle **Suchen & Ersetzen** oder drücke Strg+H, um eine zweite Reihe mit einem Feld **Ersetzen durch** einzublenden. **Ersetzen** ändert den aktuellen Treffer, **Alle ersetzen** ändert jeden Treffer.

Ersetzen betrifft nur Übersetzungen, nie den Originaltext, und verlangt den genau eingegebenen Text samt Groß- und Kleinschreibung. Nach jedem Durchlauf nennt eine kurze Meldung, wie viele Zeilen geändert und wie viele übersprungen wurden, weil der Treffer im Original liegt. Ein vollständiger Ersetzungsvorgang zählt als ein einziger Schritt beim Rückgängigmachen.

## Rückgängig und Wiederholen

**Rückgängig** und **Wiederholen** gehen deine Bearbeitungen, Ersetzungen und Positionsänderungen durch. Alles, was du während einer Bearbeitungssitzung in eine Karte tippst, zählt als ein Schritt. Der Verlauf bleibt, bis du den Editor schließt, und umfasst keine Änderungen in den Tabs Kontext und Glossar.

## Tastenkürzel

Unter macOS nimmst du Cmd statt Strg. Die Kürzel funktionieren im Editor-Tab, solange der Editor das oberste Fenster ist.

| Kürzel | Was es tut |
| --- | --- |
| Strg+F | Setzt den Fokus ins Suchfeld |
| Strg+H | Öffnet Suchen & Ersetzen |
| Eingabe oder ↓ im Suchfeld | Springt zum nächsten Treffer |
| Umschalt+Eingabe oder ↑ im Suchfeld | Springt zum vorherigen Treffer |
| Strg+Z | Rückgängig |
| Strg+Y oder Strg+Umschalt+Z | Wiederholen |
| Eingabe auf einer fokussierten Karte | Beginnt die Bearbeitung |
| Eingabe während der Bearbeitung | Fügt einen Zeilenumbruch ein |
| Esc oder Strg+Eingabe während der Bearbeitung | Beendet die Bearbeitung |
| Umschalt+Klick auf eine Karte | Wählt einen Zeilenbereich aus |
| Esc | Schließt die Ersetzen-Reihe oder, wenn sie schon zu ist, das Fenster |

Solange sich der Cursor im Such- oder Ersetzen-Feld befindet, wirken Strg+Z und Strg+Y auf den Text in diesem Feld und nicht auf deine Untertitelbearbeitungen.

## Mehrere Zeilen auswählen

Klicke auf einen leeren Bereich einer Karte, abseits ihres Textes, um sie auszuwählen. Ein erneuter Klick hebt die Auswahl auf. Halte Umschalt gedrückt und klicke auf eine andere Karte, um alle Zeilen dazwischen auszuwählen. Gesperrte Zeilen werden übersprungen.

Die Auswahl folgt dem, was die Liste anzeigt. Wenn du mit aktiviertem **Nur Treffer anzeigen** suchst, kannst du den ersten und den letzten Treffer auswählen und so alle passenden Zeilen auf einmal erhalten.

Die Stapelauswahl dient dazu, die Position vieler Zeilen gleichzeitig zu ändern. Siehe den nächsten Abschnitt.

## Die Position der Untertitel ändern

Jede Karte hat am Ende ihrer Kopfzeile ein kleines Positionssymbol. Es ist hervorgehoben, wenn die Zeile von der Standardposition abweicht. Ein Klick öffnet ein Fenster mit dem Titel **Untertitelposition** und einem Raster aus neun Plätzen, von oben links bis unten rechts. Wähle einen, und die Zeile wandert dorthin.

Um viele Zeilen gemeinsam zu verschieben, wähle sie zuerst wie oben beschrieben aus und klicke dann auf das Positionssymbol einer der ausgewählten Zeilen. Im Titel des Fensters steht dann die Anzahl der Zeilen, und deine Wahl gilt für alle. Lieder und Bildschirmtexte sind die üblichen Gründe dafür.

Positionen werden als ASS-Ausrichtung, WebVTT-Cue-Einstellungen oder SRT-Tags in die Datei geschrieben. Wie genau ein Player sie umsetzt, ist unterschiedlich, besonders bei SRT.

## Der Hinweis „Projekt unterstützen“

Ist **Projekt unterstützen** aktiviert, wird nach der letzten Untertitelzeile ein kurzer Hinweis angehängt, der einige Sekunden lang erscheint. Im Editor erscheint er als letzte Karte mit der Bezeichnung **Original beibehalten**. Er lässt sich weder bearbeiten noch verschieben und gehört nicht zur Übersetzung. Er wird aus einer Einstellung erzeugt, nicht aus deinen Untertiteln.

Um ihn zu entfernen, schließe den Editor, öffne im Übersetzer **Ausgabe**, klappe **Weitere Optionen** auf und schalte **Projekt unterstützen** aus. Beim nächsten Öffnen des Editors ist die Karte weg. Die Option ist standardmäßig aktiv, weil Menschen so das Tool entdecken. [So kannst du beitragen](../contribute/de.md#support-this-project) erklärt die Idee und warum wir uns freuen, wenn du sie angeschaltet lässt.

## Kontext und Glossar

Diese beiden Tabs enthalten dieselben Einstellungen, die du auch vor dem Übersetzen festlegen kannst. **Glossar** ist eine Liste von Begriffen mit der Übersetzung, die du für jeden willst. **Kontext** ist eine kurze Hintergrundnotiz mit Zeichenzähler, die der Engine hilft, die Geschichte zu verstehen. **Aus Verlauf importieren** kopiert die Notiz aus einer früheren Aufgabe. Manche Engines unterstützen keinen Kontext, dann ist der Tab gesperrt.

Wähle **Änderungen übernehmen**, um sie zu speichern. Sie wirken beim nächsten Übersetzen dieser Datei und verändern die Zeilen, die du gerade siehst, nicht.

## Original, Übersetzung und Vergleich

**Original** zeigt die Quell-Untertiteldatei als Text, und **Übersetzung** zeigt die übersetzte Datei genau so, wie sie heruntergeladen wird. Beide haben eine Schaltfläche **Herunterladen**. Der Tab Übersetzung ändert sich erst, wenn du **Änderungen übernehmen** gewählt hast.

**Vergleich** stellt die beiden Dateien nebeneinander, Zeile für Zeile ausgerichtet, mit den Sprachnamen unten. Das horizontale Scrollen ist zwischen beiden Seiten gekoppelt. Der Tab ist schreibgeschützt und deshalb ideal für eine letzte Prüfung der tatsächlichen Datei.

## Einschränkungen

- Der Originaltext lässt sich nicht bearbeiten. Nur Übersetzungen sind bearbeitbar.
- Die Hinweiszeile ist gesperrt, wie oben beschrieben.
- Beim Layout **Geteilt** bietet das Positionsraster nur Plätze für die Übersetzung, nämlich ihre eigene Reihe und die mittlere Reihe. Der Bereich der anderen Sprache ist fest, du kannst also die Position der anderen Sprache nicht ändern. Außerdem gilt Geteilt nur für zweisprachige Ausgabe, und SRT fällt auf Gestapelt zurück.
- Der Rückgängig-Verlauf geht verloren, wenn du den Editor schließt, und Änderungen in Kontext und Glossar gehören nicht dazu.
- Das Suchen nach Zeit oder Zeilennummer wählt Zeilen aus, hebt aber keinen Text hervor.

## Sprachen von rechts nach links

In Oberflächensprachen, die von rechts nach links geschrieben werden, wird der gesamte Editor gespiegelt. Tabs, Suchwerkzeuge, der Streifen jeder Karte und das Positionssymbol wechseln die Seite, und die Symbole für Rückgängig und Wiederholen kehren ihre Richtung um. Deshalb spricht dieser Leitfaden vom Anfang und Ende der Dinge statt von links und rechts. Der Untertiteltext in jeder Karte folgt der Richtung seiner eigenen Sprache.

## Probleme melden

Der Link **So funktioniert’s** am unteren Rand des Editorfensters führt zu dieser Seite. Wenn sich etwas im Editor nicht so verhält wie hier beschrieben, möchten wir das wissen, und [Feedback und Vorschläge](../feedback/de.md) erklärt, wie du eine Meldung sendest.

Hilfreich ist, wenn du die Zeilennummer angibst (wie `#12`), was du kurz davor getan hast, und die Versionsnummer, die unten auf der Seite steht. Zu den Aspekten von Zugang und Tastatur im Editor siehe die [Erklärung zur Barrierefreiheit](../accessibility/de.md).