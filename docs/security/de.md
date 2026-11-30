# Leitfaden zur Meldung von Sicherheitslücken

Der Montage Untertitel-Übersetzer ist ein öffentlicher Dienst, der ohne Registrierung und Anmeldung nutzbar sein soll und bei dem der Datenschutz im Mittelpunkt steht. Weil ihn jeder nutzen kann, müssen die Ressourcen, von denen er abhängt, geschützt werden, damit sie für alle fair verfügbar bleiben. Das leisten wir mit unserem eigenen Missbrauchsschutz, der Prüfungen in Stufen anwendet, und wir nehmen seine Sicherheit ernst.

Wir danken allen, die sich die Zeit nehmen, mögliche Schwachstellen zu finden und verantwortungsvoll zu melden. Euer Einsatz hilft uns, den Dienst für die ganze Community sicher und zuverlässig zu halten.

Dieser Leitfaden erklärt, welche Art von Problemen gemeldet werden sollten, wie du sie privat offenlegen kannst und was dich nach dem Absenden deiner Meldung erwartet.

## Was als Sicherheitsproblem gilt

Ein Sicherheitsproblem ist eine Schwachstelle, die Nutzer oder den Dienst gefährden könnte. Schwächen im Missbrauchsschutz interessieren uns besonders, weil er die Ressourcen schützt, die wir alle teilen. Einige Beispiele:

- Unbefugter Zugriff auf interne Systeme.
- Das Umgehen oder Schwächen von Nutzungsgrenzen oder des Missbrauchsschutzes, etwa um mehr als den fairen Anteil am Dienst zu nutzen.
- Legitime Nutzer fälschlich einschränken zu lassen.
- Mit kleinen Anfragen einen unverhältnismäßig großen Teil der gemeinsamen Ressourcen zu verbrauchen.
- Skripte oder anderen bösartigen Inhalt in eine Seite, eine Untertitelvorschau oder ein Übersetzungsergebnis einzuschleusen (zum Beispiel per Cross-Site-Scripting).
- Sensible Informationen wie API-Schlüssel oder Zugriffstokens offenzulegen.
- Das Ausnutzen eines Logikfehlers, der schwerwiegende Folgen für die Sicherheit haben könnte.

Du bist nicht sicher, ob etwas darunterfällt? Wir erfahren es trotzdem lieber. Nutze den unten beschriebenen privaten Meldeweg.

## Wie du eine Sicherheitslücke privat meldest

Bitte lege Sicherheitsprobleme nicht über GitHub Issues, GitHub Discussions oder öffentliche Chat-Kanäle offen. Öffentliche Meldungen können Nutzer und den Dienst Risiken aussetzen, bevor es eine Korrektur gibt.

Komm stattdessen in [unsere Community](../community/de.md) und schreib einem Kern-Maintainer oder Community-Administrator eine private Nachricht. So erreichst du uns am schnellsten. Du musst nicht sofort alle Einzelheiten teilen. Eine kurze Nachricht, dass du ein Sicherheitsanliegen hast, genügt, um das Gespräch zu beginnen. Sobald bestätigt wird, dass ihr privat darüber sprechen könnt, kannst du die vollständige Meldung teilen.

Wenn der Chat für dich nicht infrage kommt oder du GitHub bevorzugst, kannst du auch die [private Meldung von Sicherheitslücken](https://github.com/MontageSubs/subtitle-translator/security/advisories/new) nutzen. Schick bitte zusätzlich eine kurze Nachricht im Chat, damit wir sie früher bemerken.

## Was in deine Meldung gehört

Damit wir das Problem verstehen und untersuchen können, gib möglichst viel von Folgendem an:

- **Eine Beschreibung des Problems:** Was hast du gefunden, und warum glaubst du, dass es ein Sicherheitsrisiko ist?
- **Schritte zum Nachstellen:** Gib klare Schritte und passende Beispiele an. Wird eine Untertiteldatei oder eine Anfrage benötigt, nimm Inhalte, die du selbst erstellt hast, statt solche einer anderen Person.
- **Betroffene Version und Umgebung:** Die aktuelle Version siehst du, wenn du unten in der App auf die Versionsnummer klickst. Wenn möglich, nenne auch deinen Browser und dessen Version.
- **Mögliche Auswirkungen:** Was könnte ein Angreifer tun, wenn er das Problem ausnutzt?
- **Wunsch zur Namensnennung:** Sag uns, wie du genannt werden möchtest oder ob du lieber anonym bleiben willst.

Mach dir keine Sorgen, wenn du nicht alle Einzelheiten liefern kannst. Alles, was du teilen kannst, hilft uns bei der Untersuchung.

## Was nach deiner Meldung passiert

Als von der Community getragenes Projekt können wir keine feste Antwortzeit zusagen. Wir tun unser Bestes, den Eingang deiner Meldung zu bestätigen, das Problem zu untersuchen und so schnell wie möglich an einer Korrektur zu arbeiten.

Ist die Korrektur fertig, veröffentlichen wir sie und geben dir Bescheid. Wir können uns auch bei dir melden, wenn wir unterwegs weitere Informationen oder Klarstellungen brauchen.

Bitte halte die Sicherheitslücke und alle Einzelheiten, mit denen sie sich identifizieren oder nachstellen ließe, bis zur Veröffentlichung der Korrektur vertraulich.

## Offenlegung und Namensnennung

Sobald eine Korrektur verfügbar ist, können wir eine kurze Beschreibung der Sicherheitslücke und ihrer Behebung veröffentlichen.

Wenn du genannt werden möchtest, würdigen wir deinen Beitrag gern in der Offenlegung. Das tun wir nur mit deiner Erlaubnis und veröffentlichen niemals persönliche Angaben ohne deine Zustimmung. Die Würdigung kann auch ein Platz auf unserer Seite [Danksagung](../acknowledgements/de.md) sein, wiederum nur, wenn du das möchtest.

## Richtlinien für Tests

Beschränke deine Tests auf das, was nötig ist, um das Problem zu bestätigen. Wir bitten dich, alles zu vermeiden, was andere Nutzer oder die Stabilität des Dienstes beeinträchtigen könnte.

Bitte unterlasse insbesondere Folgendes:

- Automatisierte Scans durchführen oder große Mengen an Anfragen an den Dienst senden, da das die gemeinsamen Ressourcen aufbrauchen kann. Wenn für das Testen des Missbrauchsschutzes ein hohes Volumen nötig scheint, beschreibe deinen Ansatz und frag uns vorher.
- Den Dienst stören oder andere Nutzer an seiner Nutzung hindern.
- Social Engineering gegen Maintainer oder andere Community-Mitglieder einsetzen.

Wenn du nicht sicher bist, ob ein bestimmter Test angemessen ist, frag uns privat, bevor du weitermachst.

## Unterstützte Versionen

Sicherheitskorrekturen erscheinen für die neueste Version der Web-App und des Dienstes. Ältere Versionen pflegen wir nicht aktiv. Stell also sicher, dass du die neueste Version nutzt und das Problem noch besteht, bevor du eine Meldung sendest.

## Außerhalb des Geltungsbereichs

Die folgenden Probleme liegen außerhalb des Geltungsbereichs dieses Offenlegungsverfahrens:

- Schwachstellen in Diensten von Drittanbietern, von denen wir abhängen, darunter Hosting-Anbieter, Übersetzungs-Engines und Community-Plattformen. Melde solche Probleme direkt den jeweiligen Anbietern.
- Ergebnisse automatischer Werkzeuge, die weder ein reproduzierbares Sicherheitsproblem noch eine nennenswerte Auswirkung belegen.
- Denial-of-Service-Angriffe und andere Angriffe mit hohem Volumen als solche. Eine Schwäche unserer Schutzmaßnahmen, die einer davon offenlegt, bleibt im Geltungsbereich.
- Social Engineering und physische Angriffe.

---

## Danke

Sicherheit ist eine gemeinsame Verantwortung, und ohne Menschen, denen genug daran liegt zu helfen, könnten wir das nicht leisten.

Ob du eine Sicherheitslücke gefunden, uns bei der Untersuchung eines Problems geholfen oder dir einfach die Mühe gemacht hast, etwas zu melden, das dir nicht richtig vorkam: Wir schätzen deinen Beitrag wirklich.

Danke, dass du hilfst, den Montage Untertitel-Übersetzer zu einem sichereren und besseren Ort für alle zu machen.