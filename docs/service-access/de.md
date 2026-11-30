# Dienst nicht erreichbar? Vielleicht liegt es an deinem DNS-Filter

Das Backend des Montage Untertitel-Übersetzers läuft auf Cloudflare Workers. Als Einstiegspunkt in den Dienst nutzen wir die kostenlose Second-Level-Domain `sub.qzz.io`, und Firewall-Regeln auf dieser Domain schützen sie vor Missbrauch. Wir haben eine kostenlose Domain gewählt, weil wir die Kosten so niedrig wie möglich halten wollen, damit dieses gemeinnützige Projekt so lange wie möglich weiterlaufen kann.

Einige DNS-Filter, etwa Listen, die AdGuard oder Pi-hole abonniert, zum Beispiel „HaGeZi's Badware Hoster Blocklist“, stufen `qzz.io` als riskante Domain ein. Das ist nachvollziehbar: Dort kann jeder eine Subdomain registrieren, und manche hosten auf ihrer möglicherweise schädliche Inhalte. Wir hosten nichts dergleichen, und unser Quellcode ist offen, sodass ihn jeder prüfen kann.

## Wenn du hierhergeleitet wurdest

Sehr wahrscheinlich wurdest du auf diese Seite geleitet, weil dein DNS `sub.qzz.io` blockiert, die Domain, über die wir dich bedienen. Wenn möglich, setze `sub.qzz.io` auf deine Erlaubnisliste. Du musst nicht ganz `qzz.io` freigeben: Wir nutzen keine Subdomains anderer und können nicht für das einstehen, was andere dort hosten.

## Wenn du keinen DNS-Filter benutzt

Möglicherweise blockiert dein Netzbetreiber oder ein anderer Teil deiner Verbindung den Zugriff. [Komm in unsere Community](../community/de.md) und erzähl uns, was du siehst. Die Mitglieder helfen dir gern herauszufinden, was los ist, und deine Meldungen helfen uns auch zu verstehen, wie verbreitet das Problem ist.

Es tut uns leid für die Unannehmlichkeiten, und danke für deine Geduld.
