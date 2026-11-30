# Hilf mit, den Montage Untertitel-Übersetzer zu lokalisieren

Der Montage Untertitel-Übersetzer ist ein Open-Source-Projekt, das von seiner Community getragen wird. Wir sind überzeugt, dass Sprache kein Hindernis sein sollte – weder beim Genießen untertitelter Inhalte noch beim Entdecken der Geschichten anderer Kulturen. Ob du Übersetzer, Untertitler, Entwickler oder einfach jemand bist, dem Sprachen am Herzen liegen: Hier ist Platz für dich. Jeder Beitrag, ob groß oder klein, macht das Tool für alle besser.

## Wie wir Übersetzen verstehen

Gute Lokalisierung ist mehr als das Übersetzen von Wörtern. Es geht darum, dass sich das Tool natürlich und leicht bedienbar anfühlt, welche Sprache man auch spricht. Einige Grundsätze leiten unsere Arbeit:

* **Übersetze den Sinn, nicht Wort für Wort.** Nimm dir einen Moment, um zu verstehen, was eine Schaltfläche oder Option tut, bevor du sie übersetzt. Drücke diesen Sinn dann klar und natürlich in der Zielsprache aus.
* **Nutze KI als Werkzeug, nicht als Ersatz für menschliche Prüfung.** KI kann beim Übersetzen helfen, aber Ton, Nuancen und Kontext können ihr entgehen. Rein maschinelle Übersetzungen, die kein Mensch geprüft hat, nehmen wir nicht an.
* **Frag nach, wenn etwas unklar ist.** Untertitel-Tools haben Fachbegriffe. Wenn du dir nicht sicher bist, was eine Funktion oder Option bedeutet, frag in der Community oder in GitHub Discussions. Gemeinsam finden wir die passende Formulierung.
* **Halte Sprachcodes einheitlich.** Wir folgen den Standards [ISO 639](https://en.wikipedia.org/wiki/ISO_639) und [BCP 47](https://en.wikipedia.org/wiki/IETF_language_tag). Verwende nach Möglichkeit einen zweibuchstabigen Code, etwa `en` für Englisch. Für regionale Varianten nimm ein BCP-47-Tag, etwa `pt-BR` für brasilianisches Portugiesisch.
* **Kenne die Lizenz.** Alle Beiträge stehen unter der MIT-Lizenz. Lies unseren [Verhaltenskodex](../code-of-conduct/de.md), bevor du beiträgst.

---

## Möglichkeiten mitzumachen

Lokalisierung ist nur eine von mehreren Möglichkeiten. Ob du gern mit Worten, mit Dokumentation oder mit Code arbeitest: Für deinen Beitrag ist Platz. Auf unserer [Beitragsseite](../contribute/de.md) findest du weitere Wege zu helfen.

### 1. Benutzeroberfläche

Die Übersetzungen der Oberfläche werden über Weblate und Crowdin verwaltet und nicht durch direktes Bearbeiten von Dateien auf GitHub. Du kannst bestehende Übersetzungen verbessern oder eine neue Sprache hinzufügen.

* **Wo du beitragen kannst:** auf einer der beiden Plattformen unten.
    * [Weblate](https://hosted.weblate.org/projects/subtitle-translator/web-interface/)
    * [Crowdin](https://crowdin.com/project/montage-subtitle-translator)
* **Erste Schritte:** Neu auf diesen Plattformen? [Komm in unsere Community](../community/de.md), dann helfen wir dir beim Einstieg.
* **Neue Sprachen:** Du kannst eine neue Sprache direkt auf einer der beiden Plattformen beginnen oder uns über [GitHub Issues](https://github.com/MontageSubs/subtitle-translator/issues/) oder [GitHub Discussions](https://github.com/MontageSubs/subtitle-translator/discussions) Bescheid geben.
* **Ablauf:** Einreichung auf der Plattform → Peer-Review und Freigabe → Test im Branch `beta` → Veröffentlichung aus dem Branch `main`.

### 2. Dokumentation

Unsere Leitfäden und Community-Dokumente sind in [Markdown](https://en.wikipedia.org/wiki/Markdown) geschrieben und liegen im Verzeichnis `docs/` des Repositorys.

* **Wo du beitragen kannst:** Bearbeite ein Dokument auf GitHub und reiche einen PR ein.
* **Schnell bearbeiten:** Klicke oben auf einer Seite oder neben ihrem Titel auf „Diese Seite verbessern“, um die passende Datei auf GitHub zu öffnen.
    * Gibt es ein Dokument in deiner Sprache noch nicht, führt der Link zur englischen Fassung. Lege dann eine neue Datei mit dem passenden Sprachcode an, etwa `pt-BR.md`.
* **Um doppelte Arbeit zu vermeiden:** Sieh vor dem Start im Verzeichnis `docs/` des Branches `beta` nach, ob schon jemand am selben Dokument arbeitet.
* **Dateistruktur:** Ordnernamen wie `about/` sind Teil der Seiten-URL, und der Pfad ist in allen Sprachen gleich.
* **Ablauf:** PR einreichen → Prüfung durch die Kern-Maintainer → Merge in `main` zur Veröffentlichung (manche Dokumente laufen zur weiteren Prüfung zuerst über `beta`).

### 3. Website-Metadaten

Die Website-Metadaten liegen in `app/src/metadata/`, mit einer eigenen Datei pro Sprache (etwa `en.json`). Sie helfen Menschen zu verstehen, worum es im Projekt geht, was es kann und wo sie die nötigen Informationen finden – beim Stöbern auf der Website, in sozialen Medien oder beim Fragen von KI-Tools.

Gute Metadaten brauchen mehr als eine wörtliche Übersetzung. Überlege, wie Sprecher deiner Sprache das Projekt und seine Funktionen natürlich beschreiben würden. Passe Namen, Beschreibung und Funktionszusammenfassungen so an, dass sie für das Publikum vor Ort klar und vertraut wirken. Verwende den passenden Sprachcode nach ISO 639 oder BCP 47. Änderungen werden als PR eingereicht, im Branch `beta` getestet und dann zur Veröffentlichung in den Branch `main` gemergt.

### 4. Modellkarten

Die Beschreibungen der einzelnen lokalen Modelle liegen in `app/src/model-catalog/`. Jedes Modell hat eine eigene [JSON](https://en.wikipedia.org/wiki/JSON)-Datei, und Sprachcodes kennzeichnen die übersetzten Inhalte.

Du kannst die Beschreibung eines Modells verbessern, indem du seine JSON-Datei bearbeitest und einen PR einreichst. Ziel ist, dass die Fähigkeiten und Eigenschaften jedes Modells für Nutzer klar und leicht verständlich sind.

### 5. Sprachspezifische Untertitelverarbeitung

Sprachspezifische Regeln liegen in `app/src/lib/subtitle/language/`. Sie umfassen Untertitelkonventionen, Verarbeitungsregeln und Prioritäten.

Wenn du die Untertitelpraxis oder die Standards der Community in deiner Sprache kennst, würden wir uns sehr über deine Hilfe freuen, diese Regeln zu verfeinern, damit sie die tatsächliche Verwendung besser abbilden. Du musst kein Programmierer sein, um beizutragen. Teile dein Wissen mit der Community, und unsere Maintainer und Entwickler helfen dabei, deine Vorschläge umzusetzen.

---

## Mach mit

Wir sind eine Gemeinschaft von Menschen, denen Untertitel am Herzen liegen und die gern voneinander lernen. Ob erfahrener Übersetzer, Entwickler mit Interesse an Untertitel-Tools oder einfach jemand, der gute Untertitel zu schätzen weiß: Du bist hier willkommen.

Komm vorbei und sag Hallo, teile deine Ideen und hilf mit, das Übersetzen von Untertiteln für alle leichter zu machen. Weitere Möglichkeiten zum Mitmachen findest du auch auf unserer [Beitragsseite](../contribute/de.md).

* **Community:** [Komm in unsere Community](../community/de.md)
* **Projektlinks:** [GitHub Discussions](https://github.com/MontageSubs/subtitle-translator/discussions) | [Quellcode](https://github.com/MontageSubs/subtitle-translator)

**Danksagung**

Mitwirkende können auf unserer Seite [Danksagung](../acknowledgements/de.md) genannt werden. Ob du dort erscheinst und unter welchem Namen, entscheidest allein du: Wenn du genannt werden oder lieber im Hintergrund bleiben möchtest, sag einem Maintainer Bescheid oder schreib es in der Community. Ohne deine Zustimmung veröffentlichen wir keine persönlichen Angaben.
