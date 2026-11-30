# Datenschutzerklärung

Diese Datenschutzerklärung gilt für den **Montage Untertitel-Übersetzer**. Sie ist nicht die allgemeine Datenschutzerklärung der MontageSubs-Community, aber wir folgen darin denselben Grundsätzen: **Datenschutz von Anfang an, Offenheit und Transparenz**.

## Die Datenschutz-Philosophie hinter diesem Tool

Wir sind eine Open-Source-Community für Untertitel, die aus Leidenschaft für das Handwerk entstanden ist. Dieses Tool wird von Mitwirkenden betrieben, die ihre Zeit, ihr Können und ihre Ressourcen freiwillig einbringen, und es ist für alle da, die Untertitel lieben.

„Datenschutz von Anfang an“ ist die wichtigste Grundlage dieses Tools: **keine Konten, keine Nutzerprofile und keine Speicherung des Inhalts deiner Untertitel**. Unser Ziel ist es, deine Privatsphäre so weit wie möglich zu schützen, ohne bei der Übersetzungsqualität Abstriche zu machen.

## Wie wir mit deinen Daten umgehen

### 1. Standardzustand: Wir verarbeiten nur, was die Übersetzung braucht

Wir verpflichten uns, allen Menschen den höchsten Datenschutzstandard zu bieten. **Außer wenn die unten beschriebenen automatischen Schutzmechanismen ungewöhnliche Aktivitäten erkennen, speichern wir keinerlei Aufzeichnungen, die dir zugeordnet werden können, in unserer Datenbank.**

In der Praxis heißt das:

- **Keine Registrierung, kein Login**: Der Dienst verlangt weder Registrierung noch Anmeldung. Wir erheben weder deine E-Mail-Adresse noch deinen Namen oder ähnliche Angaben.
- **Keine Nutzerprofile**: Wir sind eine gemeinnützige Organisation und haben kein Interesse daran, Nutzerprofile anzulegen oder Verhaltensdaten zu Gewinnzwecken auszuwerten.
- **Keine kommerzielle Werbung**: Jede Form kommerzieller Werbung birgt Datenschutzrisiken. Wir binden keine ein und beseitigen damit die Risiken des Werbe-Trackings von vornherein.
- **Keine Cookies**: Ein Cookie ist eine kleine, dauerhafte Datei im Browser, die oft genutzt wird, um Anmeldungen aufrechtzuerhalten oder Menschen über Websites hinweg zu verfolgen. Unser Übersetzungsdienst braucht keine Cookies, weil unsere Zusagen – Nutzung ohne Konto, keine Profile, keine Werbung – sie überflüssig machen.
- **Untertitel werden nicht gespeichert**: Deine Untertitel laufen über unseren Server und werden an den Übersetzungsanbieter weitergeleitet. Sie werden **niemals in unsere Datenbank geschrieben**; nach der Verarbeitung gehen sie an dich zurück. Wir wissen nur, wie viele Übersetzungen heute abgeschlossen wurden, nicht, was übersetzt wurde.
- **Dein Untertitelverlauf gehört dir**: Dein Übersetzungsverlauf wird ausschließlich im lokalen Speicher deines Browsers abgelegt (über IndexedDB und localStorage) und weder mit der Cloud noch mit unseren Servern synchronisiert. Du kannst ihn jederzeit löschen.

**Mit diesen Zusagen läuft nur das notwendige Minimum an Informationen über unseren Server:**

- **Die Untertitel, die du übersetzt**: Wir speichern sie nicht. Unser Server leitet sie an den Übersetzungsanbieter weiter und gibt sie dir nach der Verarbeitung zurück.
- **Eine Missbrauchsschutz-Kennung**: Sie wird nur dann in der Datenbank gespeichert, wenn das System ungewöhnliche Aktivitäten erkennt, und hilft dabei, den Dienst verfügbar zu halten (siehe unten).

### 2. Automatischer Schutz, damit der Dienst verfügbar bleibt

Bei normaler Nutzung speichert unsere Datenbank keine Aufzeichnungen zu deinen Besuchen, deiner IP-Adresse oder anderen Angaben, die dich identifizieren könnten.

Nur wenn unser Missbrauchsschutz ungewöhnliche Aktivitäten erkennt, speichert der Server eine **Missbrauchsschutz-Kennung** zu dem verdächtigen Datenverkehr in der Datenbank. Diese Kennung wird höchstens 40 Tage nach der letzten ungewöhnlichen Aktivität aufbewahrt und dient dazu, notwendige Nutzungsgrenzen anzuwenden oder den Datenverkehr automatisch zu sperren. Um die gespeicherten Daten auf ein Minimum zu beschränken, wird die Kennung aus der IP-Adresse und einer zusätzlichen Zeichenfolge abgeleitet; die IP-Adresse selbst wird nicht im Klartext in der Datenbank abgelegt. Selbst wenn die Datenbank kompromittiert würde, wäre es sehr schwer, aus der Kennung deine IP-Adresse zurückzugewinnen. Die Kennung wird nie veröffentlicht und nach Ablauf dieser Frist automatisch gelöscht.

Kurz gesagt: Solange der Missbrauchsschutz deinen Besuch nicht als ungewöhnlich einstuft, werden deine Zugriffsdaten nicht in unserer Datenbank gespeichert.

### 3. Technische Protokolle

Der Übersetzungsdienst läuft auf einem Cloudflare Worker. Für Protokolle gilt:

- **Übersetzungsdienst**: Standardmäßig werden keine detaillierten Anfrageprotokolle geführt. Observability-Protokolle schalten wir nur vorübergehend ein, um einen Systemfehler zu analysieren oder um böswilligen Missbrauch einzudämmen, der sich anders nicht verhindern lässt. In dieser Zeit können die Protokolle technische Metadaten wie IP-Adressen und Browserangaben enthalten. Nur autorisierte Maintainer haben Zugriff, sie werden nicht weitergegeben und wieder abgeschaltet, sobald das Problem gelöst ist.
- **Übersetzungsprotokolle**: Die Protokolle, die beim Übersetzen von Untertiteln entstehen, werden nur vorübergehend in deinem Browser gespeichert, wo nur du sie sehen kannst. Wenn ein Übersetzungsfehler untersucht werden muss, bitten wir dich unter Umständen, das betreffende Protokoll zu teilen. Da es Text aus deinen Untertiteln enthalten kann, haben wir standardmäßig keinen Zugriff darauf. Wir bitten nur darum, wenn wir dir bei einem Übersetzungsproblem helfen, und ob du es teilst, entscheidest du.

## Wie Dritte mit deinen Daten umgehen

Dieses Tool läuft auf den folgenden Plattformen oder nutzt die folgenden Drittanbieterdienste, jeweils mit eigenen Protokollen und Richtlinien. Diese Plattformen und Dienste sind weltweit tätig, daher können Daten in die USA, das Vereinigte Königreich, die Europäische Union und andere Regionen übertragen werden.

### 1. Infrastruktur-Plattformen

- **GitHub**: hostet die Webseite und stellt den Code bereit. [Datenschutzerklärung](https://docs.github.com/de/site-policy/privacy-policies/github-general-privacy-statement)
- **Cloudflare**: betreibt das Übersetzungs-Relay; bietet Missbrauchserkennung und Ratenbegrenzung, CDN-Dienste für einzelne Teile des Tools, das Hosting einiger statischer Ressourcen, Statusinformationen und die Verifizierung als Mensch; und speichert in einer Datenbank ausschließlich Missbrauchsschutz-Kennungen bei ungewöhnlichem Zugriff. Diese Kennungen werden mit keiner anderen Plattform geteilt. [Datenschutzerklärung](https://www.cloudflare.com/privacypolicy/)
- **Turso**: speichert nur die Anzahl der Übersetzungen und Fehlertypen, ganz ohne personenbezogene Angaben.

### 2. Übersetzungsanbieter

Wir nutzen eine Relay-Architektur: Der Inhalt deiner Untertitel wird in deinem Browser und auf unserem Server verarbeitet, bevor er an die Anbieter weitergeleitet wird. Die Anbieter erhalten die Anfragen von unserem Server, nicht deine IP-Adresse. An die unten genannten Anbieter leiten wir den zu übersetzenden Text, dein Glossar, Kontexthinweise und weitere zugehörige Angaben weiter. Wir können auch deinen Browsertyp (User-Agent) weiterleiten, um die Verfügbarkeit des Dienstes zu sichern.

- **Unterstützte Dienste und ihre Datenschutzerklärungen**: [Google](https://policies.google.com/privacy), [DeepL](https://www.deepl.com/privacy), [Microsoft](https://www.microsoft.com/de-de/privacy/privacystatement).
- **Wichtiger Risikohinweis**: Sobald der Untertitelinhalt bei einem Anbieter angekommen ist, richtet sich seine Verarbeitung nach der Richtlinie dieses Anbieters. Manche Anbieter nutzen übermittelte Daten möglicherweise, um ihre Modelle zu verbessern oder zu trainieren. **Bitte übermittle keine Untertitel mit sensiblen personenbezogenen Daten, Geschäftsgeheimnissen oder hochgradig privaten Inhalten**, denn nach dem Absenden liegen diese Daten außerhalb unserer Kontrolle.

### 3. Integriertes Diskussionsforum

Für das Diskussionsforum im Tool verwenden wir [giscus](https://giscus.app/). Laut seiner Website ist giscus ein Open-Source-Projekt, das Nutzer nicht verfolgt und keine Werbung anzeigt, kostenlos ist und keine Datenbank benötigt. Die Diskussionsinhalte werden in GitHub Discussions gespeichert und unterliegen der Datenschutzerklärung von GitHub. Die Seite giscus.app wird bei Vercel gehostet, deshalb kann bei der Nutzung des Forums auch Vercel als Drittanbieter beteiligt sein. Siehe die [Datenschutzerklärung von Vercel](https://vercel.com/legal/privacy-policy).

### 4. Lokale Modelle im Browser

Um die Übersetzungsqualität zu verbessern, nutzen wir einige Open-Source-Modelle, die lokal in deinem Browser laufen. Die Verarbeitung durch die Modelle findet in deinem Browser statt und sendet keine Daten an einen Server. Um die Qualität und Stabilität des Dienstes zu wahren, stets geprüfte und kompatible Versionen bereitzuhalten und das Risiko von Tracking durch Dritte zu senken, hosten wir die Modelle auf unserem eigenen Server für statische Ressourcen, der auf Cloudflare läuft.

Ist unser Server für statische Ressourcen nicht erreichbar, kann sich dein Browser direkt mit den ursprünglichen Anbietern verbinden, um Modelle herunterzuladen oder zu aktualisieren. Das sind derzeit [Hugging Face](https://huggingface.co/privacy) und GitHub. Weitere Einzelheiten findest du in deren jeweiligen Datenschutzerklärungen.

## Deine Rechte und die Einhaltung gesetzlicher Vorgaben

- **Auskunfts- und Löschungsrecht**: Da wir keine Nutzerkonten anlegen, gibt es kein persönliches Profil. Wenn du glaubst, dass dein Zugriff fälschlich als ungewöhnlich eingestuft und eine „Missbrauchsschutz-Kennung“ erzeugt wurde, kannst du uns über die unten genannten Kontaktwege deine IP-Adresse mitteilen; wir löschen sie umgehend.
- **Kontrolle über lokale Daten**: Du kannst die auf deinem Gerät gespeicherten Übersetzungsdaten jederzeit löschen, über die Browsereinstellungen oder die Verlaufsseite des Tools.
- **Schutz Minderjähriger**: Dieser Dienst richtet sich nicht an Kinder unter 13 Jahren und auch nicht an Kinder unterhalb eines höheren Mindestalters, das nach geltendem lokalem Recht gilt. Wenn Eltern oder Erziehungsberechtigte feststellen, dass ein Kind personenbezogene Daten übermittelt hat, bitten wir um umgehende Kontaktaufnahme über die unten genannten Wege.
- **Zu Tracking-Signalen**: Weil wir allen Menschen jederzeit den höchsten Datenschutzstandard bieten, ändern „Do Not Track“ (DNT) und Global Privacy Control (GPC) nichts am Verhalten des Dienstes: Wir verfolgen dich ohnehin nicht.

## Transparenz

Vertrauen sollte sich überprüfen lassen, nicht nur versprochen werden. Im Sinne unserer Zusage zur Transparenz ist der [Quellcode](https://github.com/MontageSubs/subtitle-translator) dieses Tools vollständig offen und wird direkt über GitHub Actions bereitgestellt. Du kannst den Code ansehen, um zu prüfen, wie der Datenschutz umgesetzt ist und dass unsere Zusagen echt sind.

## Kontakt

- **Ein Problem melden**: Wie und wo du es melden kannst, steht unter [Feedback und Vorschläge](../feedback/de.md).
- **Datenschutzkontakt**: Bei allgemeinen Fragen eröffne ein GitHub-Issue; bei Anliegen mit sensiblen Angaben wie deiner IP-Adresse schicke einem Maintainer eine private Nachricht über die Chats auf der Seite [Komm in unsere Community](../community/de.md). Damit erklärst du dich einverstanden, dass wir diese Angaben zur Bearbeitung deiner Anfrage verwenden, etwa um die entsprechende Kennung zu löschen.


**Warum gibt es keine öffentliche E-Mail-Adresse?**  
Als kleines, von Freiwilligen betriebenes Open-Source-Projekt tauschen wir uns lieber direkt auf unseren Community-Plattformen aus. So vermeiden wir Spam und können jedes Anliegen effizient an die richtige Person weitergeben. Sollten wir künftig eine E-Mail-Adresse für die Organisation einrichten, aktualisieren wir diesen Abschnitt.

---

**Gültig ab:** 20. November 2026

**Versionsverlauf:** [Änderungsverlauf ansehen](https://github.com/MontageSubs/subtitle-translator/commits/main/docs/privacy/de.md)

**Maßgebliche Fassung:** Maßgeblich sind die englische und die chinesische Fassung dieser Erklärung. Übersetzungen in andere Sprachen dienen nur zur Information.
