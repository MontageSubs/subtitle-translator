# Über den Montage Untertitel-Übersetzer

Der Montage Untertitel-Übersetzer ist ein kostenloser Open-Source-Übersetzer für Untertitel, entwickelt und betrieben von der MontageSubs-Community. Er übersetzt SRT-, VTT- und ASS-Dateien zwischen mehr als 200 Sprachen und kann Untertitel direkt aus MKV-Videos lesen. Er verlangt keine Registrierung, zeigt keine Werbung und verfolgt niemanden.

## Wer wir sind

MontageSubs ist eine gemeinnützige Community aus Film- und Serienfans, Untertitlern und Entwicklern. Uns liegen die Details der Untertitelung am Herzen: die Qualität der Übersetzung, präzises Timing und professioneller Satz.

Zu unserer Community gehört auch die Fansub-Gruppe MontageSubs, die ihre Untertitel komplett von Hand erstellt. Das ist sorgfältige, langsame Arbeit: Ein einziger Titel kann Wochen dauern. Deshalb bekommen viele Filme und Serien nie Fan-Untertitel, und wer sie sehen will, muss warten oder sich mit einer schlechten maschinellen Übersetzung begnügen.

## Warum wir einen Untertitel-Übersetzer gebaut haben

Wir wollten etwas für den Raum dazwischen anbieten: ein schnelles, einfaches Tool, mit dem jeder eine lesbare, gut strukturierte Übersetzung bekommt – ohne komplizierte Einrichtung und ohne Paywall.

Das Tool begann als Sammlung interner Skripte, mit denen wir Rohübersetzungen für unsere eigenen Untertitler vorbereiteten. Weil es aus der echten Untertitelarbeit entstanden ist, bringt es Funktionen mit, die Untertitler wirklich brauchen: Untertitel aus Videodateien lesen, Untertitel für Gehörlose und Schwerhörige behandeln, Lesetempo prüfen. Später haben wir es verfeinert und für alle geöffnet.

## Wie unsere Untertitelübersetzung funktioniert

Die meisten Übersetzungstools schicken Untertitel Zeile für Zeile an die Übersetzungs-Engine. Dabei geht der Kontext verloren, und Sätze, die sich über mehrere Untertitel erstrecken, werden stückweise übersetzt. Das führt oft zu unnatürlichen Dialogen, uneinheitlicher Terminologie und falschen Formulierungen.

Unser System fügt zunächst zusammengehörige Untertitel zu vollständigen Sätzen zusammen und gruppiert sie nach Szenen. Jede Szene wird dann als durchgehender Text ohne Zeitmarken und Formatierung an die Übersetzungs-Engine geschickt, damit die Engine das ganze Gespräch berücksichtigen kann.

Der schwierige Teil kommt danach: die Übersetzung zurück auf die ursprüngliche Zeitleiste zu bringen, also die übersetzten Sätze wieder auf die ursprünglichen Untertitel und ihre Zeitmarken zu verteilen. Das ist besonders knifflig bei Sprachen ohne klare Wortgrenzen wie Chinesisch und Japanisch, und wir haben einen großen Teil der Entwicklung darauf verwendet, damit Timing und Struktur bei jeder Sprachkombination intakt bleiben.

## Funktionen für die Untertitelarbeit

- **Szenenbasierte Übersetzung.** Die Engine bekommt ganze Szenen statt einzelner Zeilen. Ein Schieberegler bestimmt, wie fein die Szenen geteilt werden, sodass du ihn an die Art des Inhalts anpassen kannst.
- **Erzwungenes Glossar.** Namen und Begriffe, die du festlegst, werden in der gesamten Übersetzung einheitlich angewendet – auch bei Engines, die keine Glossare unterstützen.
- **Namenserkennung auf deinem Gerät.** Bei Sprachpaaren, in denen Namen anders geschrieben werden, etwa von Englisch nach Japanisch, erkennt ein kleines Modell in deinem Browser die Namen und bereitet ein Glossar zur Durchsicht vor.
- **Timing-Wiederherstellung und automatische Reparatur.** Übersetzte Sätze werden wieder an den Originaluntertiteln ausgerichtet, und Fehler der Engine, etwa fehlende oder beschädigte Abschnitte, werden automatisch erkannt und behoben.
- **Werkzeuge speziell für Untertitel.** Lies Untertitel direkt aus MKV-Videos, entferne SDH-Hinweise, lass Liedtexte in der Originalsprache und exportiere zweisprachige Untertitel oder ASS-Dateien mit Stilen.
- **Integrierte Prüfung.** Ein Offline-Untertitel-Editor mit Seite-an-Seite-Vergleich weist auf fehlende Übersetzungen, übrig gebliebenen Originaltext, zu lange Zeilen und zu hohes Lesetempo hin. Siehe den [Leitfaden zum Untertitel-Editor](../subtitle-editor/de.md).
- **Lokale Daten.** Übersetzungsverlauf und heruntergeladene Modelle bleiben in deinem Browser, und die Oberfläche gibt es in vielen Sprachen.

Mehr zur Technik hinter diesen Funktionen findest du unter [Übersetzungs-Engines und Modellunterstützung](../model-access/de.md).

## Sprachunterstützung und warum wir NMT nutzen

Das Tool unterstützt mehr als 200 Sprachen. Große Abdeckung heißt nicht, dass die Qualität bei jedem Sprachpaar gleich ist, und es gibt weiterhin Fälle, die besser werden müssen. Mit dem Feedback der Community verfeinern wir die Ergebnisse laufend.

Oft werden wir gefragt, warum wir kein KI-Sprachmodell (LLM) verwenden. Im Allgemeinen übersetzen LLMs besser, aber eine typische Untertiteldatei umfasst rund 1.500 Zeilen, und diese Menge für jeden Nutzer zu verarbeiten, wäre für einen kostenlosen Community-Dienst zu teuer – für einen Qualitätsgewinn, der den Aufwand nicht rechtfertigt.

Deshalb haben wir uns für neuronale maschinelle Übersetzung (NMT) entschieden und viel Arbeit in die Verarbeitung drumherum gesteckt. Heutige NMT-Engines haben viele Stärken von LLMs (KI) übernommen, mit schnellen Antworten und niedrigen Kosten, und die Steifheit herkömmlicher maschineller Übersetzung deutlich abgebaut. Die Schwäche liegt darin, wie Untertitel üblicherweise behandelt werden: Herkömmliche Untertiteldienste mit maschineller Übersetzung arbeiten ohne Kontext, oft Zeile für Zeile, und die Formulierungen verfehlen häufig den Sinn. Wir begegnen dem mit szenenbasierter Übersetzung, gestützt durch das erzwungene Glossar, die Namenserkennung, die Timing-Wiederherstellung und die automatische Reparatur. Diese Arbeit macht den größten Teil des Codes dieses Projekts aus und erlaubt uns, die NMT-Qualität so weit zu treiben, wie sie reichen kann. Sinken die Kosten für LLMs genug, unterstützen wir sie gern, und Angebote für API-Guthaben oder andere Ressourcen sind willkommen. Einzelheiten stehen unter [So kannst du beitragen](../contribute/de.md).

## Datenschutz und Transparenz

Das Tool braucht kein Konto, zeigt keine Werbung und erstellt keine Profile und verfolgt keine Nutzer. Wir verwenden keine Cookies. Untertitel laufen nur deshalb über unseren Server, damit sie die Übersetzungs-Engine erreichen, und werden nie gespeichert.

Der Quellcode ist vollständig offen und die Website wird direkt über GitHub Actions bereitgestellt, sodass jeder prüfen kann, wie sie funktioniert. Mehr Einzelheiten stehen in der [Datenschutzerklärung](../privacy/de.md).

## Grenzen und Verfügbarkeit des Dienstes

Dieses Projekt wird von Freiwilligen in ihrer Freizeit betrieben. Wir arbeiten daran, den Dienst stabil zu halten, können aber als gemeinnütziges Vorhaben nicht garantieren, dass er immer verfügbar ist. Wartung, Änderungen bei vorgelagerten Anbietern oder begrenzte Zeit der Maintainer können zu vorübergehenden Ausfällen führen; danke für dein Verständnis. Die [Nutzungsbedingungen](../terms/de.md) enthalten die Einzelheiten.

Außerdem möchten wir klar sagen: Das Tool ersetzt nicht das Handwerk eines professionellen Übersetzers. Sein Zweck ist es, gute Untertitelübersetzung möglichst vielen Menschen zugänglich zu machen und in Sekunden eine vollständige, gut strukturierte und einigermaßen treue Untertiteldatei zu liefern. Maschinelle Übersetzung kann weiterhin Fehler enthalten, und aufwendiger ASS-Satz erfordert unter Umständen Nacharbeit von Hand. Prüfe das Ergebnis daher immer, bevor du es veröffentlichst.

## Mach mit

Der Montage Untertitel-Übersetzer ist ein Community-Projekt, und jede Form von Hilfe ist willkommen: Code, Fehlermeldungen, Ideen, Übersetzungen der Oberfläche, Arbeit in der Community, API-Guthaben oder einfach, anderen von dem Tool zu erzählen.

- **Quellcode:** [GitHub-Repository](https://github.com/MontageSubs/subtitle-translator)
- **Community:** [Komm in unsere Community](../community/de.md)
- **Wie du helfen kannst:** [So kannst du beitragen](../contribute/de.md)
- **Community-Regeln:** [Verhaltenskodex](../code-of-conduct/de.md)
- **Barrierefreiheit:** [Erklärung zur Barrierefreiheit](../accessibility/de.md)
- **Sicherheit:** [Leitfaden zur Meldung von Sicherheitslücken](../security/de.md)

---

<div align="center">

Mit Herzblut gemacht ❤️ MontageSubs-Community

</div>
