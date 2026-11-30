# Feedback und Vorschläge

Einen Fehler gefunden oder eine Idee zur Verbesserung? Sag uns Bescheid.

<div align="center">

| [Fehler melden](https://github.com/MontageSubs/subtitle-translator/issues/) | [An der Diskussion teilnehmen](https://github.com/MontageSubs/subtitle-translator/discussions/) |
| :---: | :---: |

</div>

Die folgenden Abschnitte gehen häufige Probleme durch und sagen, was du bei einer Meldung angeben solltest.

---

## Probleme mit der Übersetzung

Probleme mit der Übersetzung lassen sich meist in zwei Gruppen einteilen.

**1. Die Übersetzung klingt nicht richtig**

Holprige Formulierungen, ungenaue Wortwahl und Grammatikfehler hängen oft von der Übersetzungs-Engine und dem Kontext ab, den sie bekommt. Das kannst du ausprobieren:

- **Glossar**: Lege fest, wie bestimmte Namen und Begriffe übersetzt werden sollen, damit sie in der ganzen Datei einheitlich bleiben. Wir haben die Funktion so angepasst, dass sie mit verschiedenen Übersetzungs-Engines funktioniert.
- **Begriffe automatisch erkennen**: Mit dem integrierten Modell kannst du Namen automatisch extrahieren und für unterstützte Sprachen ein Glossar erstellen. Das hilft, Namen von Figuren in der ganzen Datei einheitlich zu halten. (Hinweis: Bei Übersetzungen zwischen Sprachen mit lateinischem Alphabet ändern sich Namen meist nicht, deshalb gibt es die Funktion für diese Sprachpaare nicht.)
- **Kontext**: Beschreibe die Szene oder das Thema des Dialogs, um der Übersetzungs-Engine etwas Hintergrund zu geben (zum Beispiel: „Eine Geschichte über Mutterliebe und eine Rettung. Rachel tut alles, um ihren Sohn zu retten.“). Dieses Feld ist für Hintergrundinformationen, nicht für Anweisungen an die KI. Vermeide Bitten wie „Mach die Übersetzung natürlicher“.
- **Szenenabstand (szenenbasierte Übersetzung)**: Übersetzungs-Engines können bei langen Texten frühere Details aus dem Blick verlieren. Dagegen nutzen wir die szenenbasierte Übersetzung, die Untertitel anhand der Einstellung Szenenabstand (standardmäßig 30 Sekunden) in Abschnitte teilt. Bei Folgen mit weniger als 500 Dialogzeilen funktioniert ein kürzerer Abstand von 15 Sekunden oft besser. Du kannst Werte von 0 bis 99.999 Sekunden einstellen. Bei 0 wird jede Untertitelzeile einzeln übersetzt, was die Übersetzung weniger zusammenhängend machen kann. Ist der Abstand zu groß, kann die Engine den Fokus verlieren, was ebenfalls die Qualität beeinträchtigen kann.
- **Wechsle die Engine**, um zu sehen, ob eine andere mit der Sprache oder dem Stil besser zurechtkommt.

**2. Bei der Übersetzung ist etwas schiefgelaufen**

Wenn der Originaltext in der Übersetzung auftaucht, Satzzeichen an der falschen Stelle stehen oder einige Zeilen unübersetzt bleiben, liegt das Problem möglicherweise in unserem Code.

Vor der Übersetzung fügen wir zusammengehörige Untertitelzeilen zu vollständigen Sätzen zusammen, und danach teilen wir den übersetzten Text wieder auf die ursprünglichen Untertitelabschnitte auf. Unterschiedliche Satzstrukturen und Untertitelformate können dabei gelegentlich Probleme verursachen.

Wir speichern weder Untertiteldateien noch übersetzte Inhalte auf unseren Servern, daher brauchen wir die ursprüngliche Untertiteldatei, um das Problem nachzustellen. Wenn du eines meldest, gib bitte an:

- Die ursprüngliche Untertiteldatei.
- Die Zielsprache und einen Screenshot deiner Oberflächeneinstellungen.
- Das Übersetzungsprotokoll unter der Schaltfläche zum Herunterladen.
- Die betroffenen Untertitelzeilen und was du stattdessen erwartet hättest.

**Ein Hinweis zu Übersetzungsprotokollen:** Der Protokollbereich enthält Diagnoseinformationen zur laufenden Übersetzungsaufgabe. Aus Datenschutzgründen gehen die Protokolle direkt von der Übersetzungs-Engine an deinen Browser und sind für Entwickler nicht sichtbar. Wenn du sie deiner Meldung beifügst, erleichtert das unsere Untersuchung sehr.

Protokolle werden nicht dauerhaft gespeichert. Sie gehen verloren, wenn du die Seite neu lädst oder eine neue Aufgabe startest, kopiere oder speichere das Protokoll also vorher.

**Wenn Inhalte unübersetzt bleiben**

Enthalten deine ursprünglichen Untertitel mehrere Sprachen, kann die Übersetzungs-Engine Schwierigkeiten haben, die Eingabesprache zu erkennen. Dadurch kann sie Teile des Inhalts überspringen.

Wenn du zum Beispiel einen Dialog ins Französische übersetzt, der zwischen Englisch und Spanisch wechselt, kann selbst „Automatisch erkennen (online)“ Mühe haben, beide Sprachen auseinanderzuhalten. Die Engine versteht dann vielleicht eine Sprache und übersieht die andere, sodass einige Zeilen unübersetzt bleiben.

Wir haben mehrere Ansätze ausprobiert, aber häufige Sprachwechsel können weiterhin Probleme machen. Es kann helfen, den Szenenabstand zu verkleinern und zugleich „Automatisch erkennen (online)“ zu verwenden. Bedenke aber, dass ein zu kleiner Abstand es der Engine erschweren kann, dem Gespräch zu folgen.

**Ein nützlicher Tipp:** Engines, die vor allem für Englisch entwickelt wurden, tun sich oft schwer mit anderen Sprachen, während Engines für andere Sprachen meist Englisch verstehen. Wenn deine Untertitel Englisch mit einer anderen Sprache mischen (zum Beispiel Englisch und Spanisch), versuche, als Eingabesprache die andere Sprache (zum Beispiel Spanisch) einzustellen. Dann kommt die Engine mit beiden Sprachen womöglich besser zurecht.

## Probleme bei der Verbindung zum Dienst

Einige Nutzer haben uns gemeldet, dass sie den Dienst nicht erreichen oder nutzen können. Meist läuft es auf eine von zwei Ursachen hinaus:

Die erste sind Netzwerkprobleme. Es kann zu Zeitüberschreitungen kommen, oder unsere Server sind nicht erreichbar. Wir haben unser Bestes getan, Datenverbrauch und Verbindungsverzögerungen zu verringern, aber die Netzwerkbedingungen in manchen Regionen können trotzdem Probleme verursachen.

Die zweite sind Werbeblocker und DNS-Filter. Manche dieser Tools blockieren versehentlich die Subdomains, die unsere Backend-Server nutzen, sodass der Dienst nicht funktioniert.

Wenn du dich nicht mit dem Dienst verbinden kannst, findest du unter [Dienst nicht erreichbar? Vielleicht liegt es an deinem DNS-Filter](../service-access/de.md) die Schritte zur Fehlersuche.

## Oberfläche und Funktionen

Wenn etwas nicht wie erwartet funktioniert oder eine Schaltfläche nicht reagiert, gib uns Bescheid.

Die Untertitelvorschau ist ein kleiner [Editor](../subtitle-editor/de.md), der in deinem Browser läuft und Formatumwandlungen und Untertitelkompatibilität in Echtzeit erledigt. Prüfe vor einer Meldung, ob du die neueste Version nutzt: Klicke unten auf der Seite auf die Versionsnummer und warte ein paar Sekunden, bis die Update-Prüfung durch ist. Möglicherweise ist das Problem in einer neueren Version schon behoben. Besteht es weiter, gib deine Versionsnummer in der Meldung an.

## Sicherheitslücken

Wenn du eine Sicherheitslücke oder einen schwerwiegenden Logikfehler entdeckst, kontaktiere die Kernentwickler privat, statt ihn in GitHub Issues oder öffentlichen Community-Kanälen zu posten. So haben wir die Chance, das Problem zu untersuchen und zu beheben, bevor die Einzelheiten öffentlich werden. Mehr dazu steht im [Leitfaden zur Meldung von Sicherheitslücken](../security/de.md).

---

## Wo du melden kannst

**GitHub Issues**

[GitHub Issues](https://github.com/MontageSubs/subtitle-translator/issues/) ist unser wichtigster Kanal für Fehlermeldungen und die Verfolgung von Korrekturen.

**Community-Plattformen**

Wenn du kein GitHub-Konto hast, erreichst du uns auch über die Community-Chats. Siehe [Komm in unsere Community](../community/de.md).

**GitHub Discussions**

Nutze [GitHub Discussions](https://github.com/MontageSubs/subtitle-translator/discussions/), um Erfahrungen zu teilen, Ideen auszutauschen und Verbesserungen vorzuschlagen. Fehlermeldungen gehören in die Issues.

Wenn du in der Community mitmachen willst, nimm dir einen Moment Zeit, unseren [Verhaltenskodex](../code-of-conduct/de.md) zu lesen.

---

## Danke für deine Hilfe

Danke, dass du dir die Zeit nimmst, Probleme zu melden und uns zu helfen, das Projekt zu verbessern.

Jeder behobene Fehler und jedes Feedback bringen das Projekt voran. Die Arbeit liegt nicht nur bei den Maintainern: Nutzer, die Probleme melden, Erfahrungen teilen und Ideen einbringen, tragen dazu bei, dass dieses Tool besser wird. Genau das macht ein Open-Source-Projekt zum Gemeinschaftswerk.
