# Polityka prywatności

Niniejsza polityka prywatności dotyczy **Tłumacza napisów Montage**. Nie jest ogólną polityką prywatności społeczności MontageSubs, ale kierujemy się tymi samymi podstawowymi zasadami: **prywatność od początku projektowania, otwartość i przejrzystość**.

## Filozofia prywatności tego narzędzia

Jesteśmy społecznością napisów open source, która działa z miłości do tej pracy. To narzędzie do tłumaczenia jest utrzymywane przez współtwórców ze społeczności, którzy dobrowolnie poświęcają czas, umiejętności i zasoby, i istnieje po to, by służyć wszystkim, którzy kochają napisy.

„Prywatność od początku projektowania" traktujemy jako najważniejsze założenie tego narzędzia: **brak kont, brak profili użytkowników, brak przechowywania treści napisów**. Naszym celem jest ochrona twojej prywatności w możliwie największym stopniu, przy zachowaniu wysokiej jakości tłumaczeń.

## Jak postępujemy z twoimi danymi

### 1. Stan domyślny: przetwarzamy tylko to, czego wymaga tłumaczenie

Zobowiązujemy się zapewniać wszystkim użytkownikom ochronę prywatności na najwyższym poziomie. **O ile opisany poniżej automatyczny mechanizm ochrony nie oznaczy nietypowej aktywności, nie pozostawimy w naszej bazie danych żadnych rekordów powiązanych z tobą.**

W praktyce oznacza to:

- **Brak rejestracji i logowania**: usługa nie wymaga logowania ani rejestracji. Nie zbieramy adresów e-mail, imion ani podobnych informacji.
- **Brak profilowania użytkowników**: jesteśmy organizacją non-profit i nie mamy motywacji do budowania profili użytkowników ani analizowania danych o zachowaniu dla zysku.
- **Brak reklam komercyjnych**: każda forma reklamy komercyjnej niesie ryzyko dla prywatności. Nie integrujemy żadnych reklam komercyjnych, więc u źródła eliminujemy ryzyko wynikające ze śledzenia reklamowego.
- **Brak plików cookie**: cookie to niewielki fragment danych trwale zapisywany w przeglądarce, zwykle używany do utrzymania stanu logowania lub śledzenia między witrynami. Nasza usługa tłumaczenia nie opiera się na cookie, ponieważ brak logowania, profilowania i reklam sprawia, że nie są potrzebne.
- **Napisy nie są przechowywane**: napisy przechodzą przez nasze serwery i są przekazywane do zewnętrznych dostawców usług. **Nigdy nie są zapisywane w naszej bazie danych**; po przetworzeniu wracają do ciebie. Wiemy tylko, ile tłumaczeń zakończono dziś, a nie co zostało przetłumaczone.
- **Historia napisów jest w twoich rękach**: historia tłumaczeń jest przechowywana wyłącznie w lokalnej pamięci przeglądarki (przez IndexedDB i localStorage) i nie jest synchronizowana z chmurą ani z naszymi serwerami. Możesz ją usunąć w dowolnej chwili.

**Zgodnie z powyższymi zobowiązaniami przez nasze serwery przechodzi tylko niezbędne minimum informacji:**

- **Tłumaczone napisy**: nie przechowujemy ich. Serwer przekazuje je zewnętrznym dostawcom i po przetworzeniu zwraca ci wynik.
- **Identyfikator zapobiegający nadużyciom**: zapisywany w bazie danych tylko wtedy, gdy system wykryje nietypową aktywność, aby pomóc w utrzymaniu dostępności usługi (patrz niżej).

### 2. Automatyczna ochrona zapewniająca dostępność usługi

Podczas normalnego użytkowania nasza baza danych nie przechowuje rekordów dotyczących twojej wizyty, adresu IP ani żadnych informacji, które mogłyby cię zidentyfikować.

Dopiero gdy system przeciwdziałania nadużyciom wykryje nietypową aktywność, serwer zapisuje w bazie danych **identyfikator zapobiegający nadużyciom** powiązany z podejrzanym ruchem. Identyfikator jest przechowywany najwyżej 40 dni od ostatniej nietypowej aktywności i służy do stosowania niezbędnych ograniczeń częstotliwości lub automatycznego blokowania ruchu. Aby zminimalizować przechowywane dane, identyfikator jest tworzony na podstawie adresu IP i ciągu znaków; baza danych nie przechowuje adresów IP w postaci jawnej. Nawet po wycieku bazy danych bardzo trudno byłoby odtworzyć z identyfikatora twój adres IP. Identyfikator nigdy nie jest publikowany i jest automatycznie usuwany po upływie wspomnianego okresu.

Krótko mówiąc: dopóki system ochrony nie oznaczy twojej wizyty jako nietypowej, rekord twojego dostępu nie jest przechowywany w naszej bazie danych.

### 3. Logi techniczne

Usługa tłumaczenia działa na Cloudflare Worker. Jej zasady logowania są następujące:

- **Usługa tłumaczenia**: domyślnie nie rejestruje szczegółowo żądań. Tylko podczas badania błędów systemu lub reagowania na złośliwe nadużycia, których nie da się powstrzymać inaczej, tymczasowo włączamy logi obserwacyjne. W tym czasie logi mogą zawierać metadane techniczne, takie jak adres IP i informacje o przeglądarce. Dostęp mają wyłącznie uprawnieni opiekunowie, nie są ujawniane na zewnątrz i są wyłączane natychmiast po rozwiązaniu problemu.
- **Log tłumaczenia**: logi powstające podczas tłumaczenia napisów są przechowywane tylko w twojej przeglądarce, widoczne wyłącznie dla ciebie i zachowywane tymczasowo. Jeśli będziemy musieli zbadać błąd tłumaczenia, możemy poprosić o udostępnienie odpowiedniego logu. Ponieważ może zawierać tekst z twoich napisów, domyślnie nie mamy do niego dostępu. Możemy o niego poprosić tylko wtedy, gdy pomagamy rozwiązać problem z tłumaczeniem, a decyzja o udostępnieniu należy wyłącznie do ciebie.

## Jak podmioty trzecie postępują z twoimi danymi

To narzędzie działa na poniższych platformach lub korzysta z poniższych usług podmiotów trzecich, z których każdy ma własne logi i zasady. Platformy i usługi działają na całym świecie, więc dane mogą być przesyłane do Stanów Zjednoczonych, Wielkiej Brytanii, Unii Europejskiej i innych regionów.

### 1. Platformy infrastrukturalne

- **GitHub**: hostuje stronę i wdraża kod. [Polityka prywatności](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement)
- **Cloudflare**: uruchamia przekaźnik tłumaczeń; zapewnia wykrywanie nadużyć i ograniczanie częstotliwości, usługę CDN dla niektórych części narzędzia, hosting niektórych zasobów statycznych, informacje o stanie i weryfikację człowieka; w bazie danych przechowuje wyłącznie identyfikatory zapobiegające nadużyciom dla nietypowych dostępów. Identyfikatory te nie są udostępniane żadnej innej platformie. [Polityka prywatności](https://www.cloudflare.com/privacypolicy/)
- **Turso**: przechowuje tylko liczbę tłumaczeń i liczbę błędów poszczególnych typów, bez danych osobowych.

### 2. Dostawcy usług tłumaczenia

Stosujemy architekturę przekaźnikową: treść napisów jest przetwarzana w przeglądarce i na naszych serwerach, zanim zostanie przekazana dostawcom usług. Dostawcy otrzymują żądania z naszych serwerów, a nie twój adres IP. Przekazujemy tekst do tłumaczenia, glosariusz, notatki kontekstowe i inne powiązane informacje następującym dostawcom. Możemy też przekazać typ twojej przeglądarki (User-Agent), aby pomóc w utrzymaniu dostępności usługi.

- **Obsługiwane usługi i ich polityki prywatności**: [Google](https://policies.google.com/privacy), [DeepL](https://www.deepl.com/pl/privacy), [Microsoft](https://www.microsoft.com/en-us/privacy/privacystatement).
- **Ważne ostrzeżenie o ryzyku**: gdy treść napisów trafi do dostawcy, jej obsługa zależy od polityki tego dostawcy. Niektórzy dostawcy mogą wykorzystywać przesłane dane do ulepszania lub trenowania swoich modeli. **Prosimy nie wysyłać napisów zawierających wrażliwe dane osobowe, tajemnice handlowe ani materiały wysoce prywatne**, ponieważ po wysłaniu dane te pozostają poza naszą kontrolą.

### 3. Wbudowane forum dyskusyjne

Do forum dyskusyjnego w narzędziu używamy [giscus](https://giscus.app/). Według strony giscus to projekt open source, który nie śledzi użytkowników i nie wyświetla reklam, jest darmowy i nie wymaga bazy danych. Treść dyskusji jest przechowywana w GitHub Discussions i podlega polityce prywatności GitHuba. Strona giscus.app jest hostowana na Vercel, więc Vercel również może być jednym z zaangażowanych dostawców zewnętrznych, gdy korzystasz z forum dyskusyjnego. Zobacz [Politykę prywatności Vercel](https://vercel.com/legal/privacy-policy).

### 4. Modele lokalne działające w przeglądarce

Aby poprawić jakość tłumaczeń, używamy kilku modeli open source działających bezpośrednio w twojej przeglądarce. Przetwarzanie przez model odbywa się w przeglądarce i nie wysyła danych na żaden serwer. Aby utrzymać jakość i stabilność usługi, zapewnić stałą dostępność przetestowanych i zgodnych wersji oraz zmniejszyć ryzyko śledzenia przez podmioty trzecie, hostujemy modele na własnym serwerze zasobów statycznych działającym na Cloudflare.

Jeśli nasz serwer zasobów statycznych jest niedostępny, twoja przeglądarka może połączyć się bezpośrednio z zewnętrznymi dostawcami, by pobrać lub zaktualizować modele. Obecnie są to [Hugging Face](https://huggingface.co/privacy) i GitHub. Szczegóły znajdziesz w politykach prywatności każdego z nich.

## Twoje prawa i zgodność z prawem

- **Prawo dostępu i usunięcia**: ponieważ nie tworzymy kont użytkowników, nie istnieje profil osobisty. Jeśli uważasz, że twoja wizyta została omyłkowo oznaczona jako nietypowa i utworzono „identyfikator zapobiegający nadużyciom", możesz podać swój adres IP kanałami kontaktu poniżej, a usuniemy go natychmiast.
- **Kontrola nad danymi lokalnymi**: lokalnie zapisane rekordy tłumaczeń możesz w dowolnej chwili usunąć w ustawieniach przeglądarki lub na stronie historii w narzędziu.
- **Ochrona małoletnich**: usługa nie jest skierowana do dzieci poniżej 13. roku życia ani do osób poniżej wyższego wieku wymaganego przez obowiązujące prawo lokalne. Jeśli rodzic lub opiekun dowie się, że dziecko przesłało dane osobowe, prosimy o natychmiastowy kontakt kanałami poniżej.
- **Sygnały „Do Not Track"**: ponieważ wobec wszystkich użytkowników zawsze stosujemy najwyższy standard prywatności, sygnały „Do Not Track" (DNT) i Global Privacy Control (GPC) nie zmieniają sposobu działania usługi, bo od początku cię nie śledzimy.

## Przejrzystość

Zaufanie powinno dać się zweryfikować, a nie opierać się wyłącznie na obietnicach. Zgodnie z naszym zobowiązaniem do przejrzystości [kod źródłowy](https://github.com/MontageSubs/subtitle-translator) tego narzędzia jest w pełni otwarty i wdrażany bezpośrednio przez GitHub Actions. Możesz przeczytać kod, aby sprawdzić nasz projekt prywatności i upewnić się, że nasze zobowiązania są prawdziwe.

## Kontakt

- **Zgłaszanie problemów**: jak i gdzie zgłaszać, opisano w [Uwagi i sugestie](../feedback/pl.md).
- **Kontakt w sprawie prywatności**: w sprawach ogólnych prosimy o zgłoszenie na GitHubie; w sprawach dotyczących informacji wrażliwych, takich jak twój adres IP, prosimy o wiadomość prywatną do jednego z opiekunów przez czaty na stronie [Dołącz do społeczności](../community/pl.md). Robiąc to, zgadzasz się na wykorzystanie tych informacji do obsługi twojej prośby, na przykład usunięcia odpowiedniego identyfikatora.


**Dlaczego nie ma publicznego adresu e-mail?**  
Jako mały projekt open source utrzymywany przez wolontariuszy wolimy komunikację bezpośrednio na platformach społeczności. Pozwala to uniknąć spamu i pomaga skierować sprawy do właściwego współtwórcy. Jeśli w przyszłości utworzymy adres e-mail organizacji, ta sekcja zostanie zaktualizowana.

---

**Data wejścia w życie:** 20 listopada 2026

**Historia wersji:** [Zobacz historię zmian](https://github.com/MontageSubs/subtitle-translator/commits/main/docs/privacy/pl.md)

**Wersja wiążąca prawnie:** wersje angielska i chińska są wiążącymi tekstami niniejszej polityki. Tłumaczenia na inne języki mają charakter wyłącznie informacyjny.
