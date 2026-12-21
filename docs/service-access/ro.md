# Nu ajungi la serviciu? Poate vina e filtrul DNS

Backend-ul Traducătorului de subtitrări Montage rulează pe Cloudflare Workers. Folosim domeniul gratuit de nivel doi `sub.qzz.io` ca punct de intrare în serviciu, iar regulile de firewall de pe acest domeniu îl protejează de abuzuri. Am ales un domeniu gratuit ca să ținem costurile cât mai jos și ca acest proiect non-profit să poată rula cât mai mult timp.

Unele filtre DNS, de pildă listele la care sunt abonate AdGuard sau Pi-hole, cum e „HaGeZi's Badware Hoster Blocklist”, consideră `qzz.io` un domeniu riscant. E de înțeles: oricine poate înregistra acolo un subdomeniu, iar unii ar putea găzdui conținut dăunător. Noi nu găzduim așa ceva, iar codul nostru sursă e deschis oricui vrea să verifice.

## Dacă ai fost trimis aici

Cel mai probabil ai ajuns pe pagina asta pentru că DNS-ul tău blochează `sub.qzz.io`, domeniul prin care te servim. Dacă poți, adaugă `sub.qzz.io` pe lista de excepții. Nu trebuie să deblochezi tot `qzz.io`: noi nu folosim subdomeniile altora și nu putem garanta ce găzduiesc alții acolo.

## Dacă nu folosești un filtru DNS

Poate că furnizorul tău de internet sau altă verigă din conexiune îl blochează. [Intră în comunitatea noastră](../community/ro.md) și spune-ne ce vezi. Membrii comunității te vor ajuta cu plăcere să afli ce se întâmplă, iar rapoartele tale ne arată și cât de răspândită e problema.

Ne pare rău pentru neplăcere și îți mulțumim pentru răbdare.
