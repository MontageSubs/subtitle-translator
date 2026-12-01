# Przewodnik po edytorze napisów

Gdy tłumaczenie jest gotowe, możesz otworzyć wbudowany edytor napisów, żeby przeczytać wynik linia po linii, poprawić miejsca, które brzmią niezręcznie, i ustawić, gdzie każda linia pojawia się na ekranie. Po załadowaniu strony działa także offline: edycja odbywa się w twojej przeglądarce, a to, co wpisujesz w edytorze, nie jest nigdzie wysyłane.

Ten przewodnik omawia po kolei każdą część edytora, w tym skróty klawiszowe i kilka rzeczy, których edytor nie robi.

## Otwieranie edytora

Wybierz **Podgląd i edycja** przy ukończonym pliku. Edytor otwiera się w oknie nad stroną. Jeśli potrzebujesz więcej miejsca, użyj **Maksymalizuj**; okno zapamiętuje rozmiar na czas twojej wizyty. **Zamknij** zamyka okno, a jeśli masz niezastosowane zmiany, najpierw pojawi się prośba o potwierdzenie.

Twoje edycje trafiają do pobieranego pliku dopiero po wybraniu **Zastosuj zmiany**. Przycisk jest nieaktywny, dopóki coś się nie zmieni. Po zastosowaniu karty **Oryginał** i **Tłumaczenie** się odświeżają, a notatka „Edytowano" obok przycisku pokazuje, kiedy ostatnio je zastosowano.

## Karty w skrócie

Karty u góry okna to **Edytor**, **Glosariusz**, **Kontekst**, **Oryginał**, **Tłumaczenie** i **Porównanie**. Większość pracy odbywa się w Edytorze. Pozostałe opisano w osobnych sekcjach poniżej.

## Odczytywanie karty Edytor

Każda linia napisów to karta. Górna część każdej karty pokazuje numer linii i czas, na przykład `#12 · 00:01:02,345 → 00:01:04,100`. Poniżej znajduje się tekst oryginalny, tylko do odczytu, oraz tłumaczenie, które możesz edytować. Linia bez tłumaczenia pokazuje tekst zastępczy **Brak tłumaczenia**.

Karty są pogrupowane w sceny, z rozdzielaczami oznaczonymi **Scena 1**, **Scena 2** i tak dalej. To te same grupy scen, których tłumacz używa, by zachować kontekst razem, więc dobrze wskazują, gdzie kończy się jedna rozmowa, a zaczyna kolejna.

Aby edytować, kliknij tekst tłumaczenia i pisz. Wklejanie zawsze wstawia zwykły tekst. Naciśnij Enter, aby przejść do nowej linii, a Esc lub Ctrl+Enter, aby zakończyć. Jeśli na kartę przechodzisz klawiszem Tab, naciśnij Enter, by zacząć edycję.

## Wyróżnienia i oznaczenia

Kolorowy pasek biegnie wzdłuż początkowej krawędzi każdej karty, a kilka innych wskazówek mówi, co się dzieje:

- **Pasek w kolorze akcentu:** ta linia została edytowana od czasu wygenerowania tłumaczenia.
- **Czerwony pasek i czerwonawy odcień:** linia nie ma tłumaczenia albo może pozostać w niej tekst oryginalny.
- **Pomarańczowy pasek i pomarańczowy odcień:** linia jest zbyt długa lub tempo czytania jest zbyt szybkie. W niektórych układach dwujęzycznych ostrzeżenia o długiej linii mają bledszy odcień.
- **Blady odcień z zaznaczonym dopasowanym tekstem:** linia pasuje do wyszukiwania. Bieżące dopasowanie ma mocniejszy odcień i pasek akcentu.
- **Przerywana ramka:** linia jest zaznaczona do zmiany zbiorczej.
- **Cienki pasek znaczników obok listy:** mapa całego pliku. Znaczniki pokazują dopasowania wyszukiwania i typy problemów, które są włączone, a kliknięcie jednego przenosi do tej linii.

Czerwień i pomarańcz pojawiają się tylko dla typów problemów, które zostaną włączone, jak opisano dalej.

## Kontrole problemów

Gdy edytor znajdzie problemy, nad listą pojawia się rząd przycisków, każdy z liczbą: **Brak tłumaczenia**, **Może zostać tekst oryginalny**, **Zbyt długa linijka** i **Tempo czytania (CPS)**. CPS oznacza znaki na sekundę, więc wyższa liczba daje widzom mniej czasu na przeczytanie. Progi zależą od języka docelowego.

Kliknij przycisk, aby wyróżnić te linie i pokazać ich numery jako małe chipy, które można kliknąć, by przeskoczyć do danej linii. Kliknij ponownie, aby wyłączyć. Edycje są sprawdzane na nowo podczas pisania, więc linia przestaje być oznaczana, gdy tylko ją poprawisz. Jeśli **Pokaż tylko dopasowania** jest włączone, a pole wyszukiwania puste, włączenie typu problemu zawęża listę do tych linii.

## Wyszukiwanie

Pole wyszukiwania przeszukuje zarówno tekst oryginalny, jak i tłumaczenie, bez rozróżniania wielkości liter. Obok pola strzałka otwiera **Więcej narzędzi wyszukiwania**: liczbę dopasowań (na przykład 3/12), **Pokaż tylko dopasowania**, **Poprzednie dopasowanie** i **Następne dopasowanie**, **Cofnij** i **Ponów** oraz **Znajdź i zamień**.

Możesz szukać na trzy sposoby:

- **Tekst:** wpisz dowolne słowo lub frazę. Dopasowania są zaznaczane w kartach.
- **Czas:** wpisz znacznik czasu, taki jak `01:02:03`, `1:02` lub `90s`, albo zakres, taki jak `00:10-00:20`. Przejdziesz do linii wyświetlanej w tym momencie lub najbliższej.
- **Numer linii:** wpisz `#42`, aby znaleźć linię 42.

Gdy **Pokaż tylko dopasowania** jest wyłączone, każda linia zostaje na miejscu, dopasowania są wyróżnione, a lista przewija się do pierwszego z nich. Po włączeniu lista kurczy się do samych pasujących linii. To najłatwiejszy sposób na poradzenie sobie z jakimś wzorcem, na przykład z każdą linią zawierającą nutę. Wybór jest zapamiętywany do przeładowania strony.

Użyj **Następne dopasowanie** i **Poprzednie dopasowanie** albo skrótów poniżej, aby przechodzić przez wyniki.

## Znajdź i zamień

Wybierz **Znajdź i zamień** lub naciśnij Ctrl+H, aby pokazać drugi wiersz z polem **Zamień na**. **Zamień** zmienia bieżące dopasowanie, a **Zamień wszystkie** zmienia każde dopasowanie.

Zamiana dotyka tylko tłumaczeń, nigdy tekstu oryginalnego, i wymaga dokładnie takiego tekstu, jaki został wpisany, łącznie z wielkością liter. Po każdym uruchomieniu krótki komunikat podaje, ile linii zmieniono, a ile pominięto, bo dopasowanie leżało w tekście oryginalnym. Pełna zamiana liczy się jako jeden krok przy cofaniu.

## Cofanie i ponawianie

**Cofnij** i **Ponów** przechodzą przez twoje edycje, zamiany i zmiany pozycji. Wszystko, co wpiszesz w jednej karcie podczas jednej sesji edycji, liczy się jako jeden krok. Historia trwa do zamknięcia edytora i nie obejmuje zmian na kartach Kontekst i Glosariusz.

## Skróty klawiszowe

W macOS używaj Cmd zamiast Ctrl. Skróty działają na karcie Edytor, gdy edytor jest oknem na wierzchu.

| Skrót | Działanie |
| --- | --- |
| Ctrl+F | Ustawia fokus w polu wyszukiwania |
| Ctrl+H | Otwiera Znajdź i zamień |
| Enter lub ↓ w polu wyszukiwania | Przechodzi do następnego dopasowania |
| Shift+Enter lub ↑ w polu wyszukiwania | Przechodzi do poprzedniego dopasowania |
| Ctrl+Z | Cofa |
| Ctrl+Y lub Ctrl+Shift+Z | Ponawia |
| Enter na karcie z fokusem | Rozpoczyna edycję |
| Enter podczas edycji | Wstawia nową linię |
| Esc lub Ctrl+Enter podczas edycji | Kończy edycję |
| Shift+kliknięcie karty | Zaznacza zakres linii |
| Esc | Zamyka wiersz zamiany albo zamyka okno, jeśli wiersz jest już zamknięty |

Gdy kursor jest w polu wyszukiwania lub zamiany, Ctrl+Z i Ctrl+Y działają na tekst w tym polu, a nie na edycje napisów.

## Zaznaczanie wielu linii

Kliknij puste miejsce karty, z dala od tekstu, aby ją zaznaczyć. Kliknij ponownie, aby odznaczyć. Przytrzymaj Shift i kliknij inną kartę, aby zaznaczyć każdą linię między nimi. Zablokowane linie są pomijane.

Zaznaczenie podąża za tym, co pokazuje lista. Jeśli szukasz przy włączonym **Pokaż tylko dopasowania**, możesz zaznaczyć pierwsze i ostatnie dopasowanie, by od razu objąć wszystkie pasujące linie.

Zaznaczenie zbiorcze służy do zmiany pozycji wielu linii naraz. Zobacz następną sekcję.

## Zmiana pozycji napisów

Każda karta ma małą ikonę pozycji na końcu nagłówka. Jest wyróżniona, gdy linia różni się od pozycji domyślnej. Kliknij ją, a otworzy się okno **Pozycja napisów** z siatką dziewięciu miejsc, od lewego górnego do prawego dolnego. Wybierz jedno, a linia się przesunie.

Aby przesunąć wiele linii razem, najpierw zaznacz je, jak opisano wyżej, a potem kliknij ikonę pozycji na dowolnej zaznaczonej linii. Okno będzie wtedy zatytułowane liczbą linii, a twój wybór zostanie zastosowany do wszystkich. Piosenki i napisy na ekranie to typowe powody, by to zrobić.

Pozycje są zapisywane w pliku jako wyrównanie ASS, ustawienia cue WebVTT lub znaczniki SRT. To, na ile odtwarzacz je respektuje, bywa różne, zwłaszcza w SRT.

## Linia z kredytem „Wesprzyj projekt"

Jeśli **Wesprzyj projekt** jest włączone, po ostatniej linii napisów dodawana jest krótka linia z kredytem, wyświetlana przez kilka sekund. W edytorze pojawia się jako ostatnia karta z etykietą **Oryginał zachowany**. Nie można jej edytować ani przesuwać i nie jest częścią tłumaczenia. Jest generowana z ustawienia, a nie z twoich napisów.

Aby ją usunąć, zamknij edytor, otwórz **Wynik** w tłumaczu, rozwiń **Więcej opcji** i wyłącz **Wesprzyj projekt**. Przy następnym otwarciu edytora karty już nie będzie. Jest włączona domyślnie, bo to jeden ze sposobów, w jaki ludzie odkrywają narzędzie. [Jak wnieść wkład](../contribute/pl.md#support-this-project) wyjaśnia ten pomysł i to, dlaczego byłoby nam bardzo miło, gdybyś zostawił ją włączoną.

## Kontekst i Glosariusz

Te dwie karty zawierają te same ustawienia, które możesz określić przed tłumaczeniem. **Glosariusz** to lista terminów z tłumaczeniem, jakie chcesz dla każdego z nich. **Kontekst** to krótka notatka tła, z licznikiem znaków, która pomaga silnikowi zrozumieć historię. **Importuj z historii** kopiuje notatki z wcześniejszego zadania. Niektóre silniki nie obsługują kontekstu i wtedy karta jest zablokowana.

Wybierz **Zastosuj zmiany**, aby je zapisać. Zaczną obowiązywać przy następnym tłumaczeniu tego pliku i nie zmienią linii, które teraz widzisz.

## Oryginał, Tłumaczenie i Porównanie

**Oryginał** pokazuje źródłowy plik napisów jako tekst, a **Tłumaczenie** pokazuje przetłumaczony plik dokładnie w takiej postaci, w jakiej zostanie pobrany. Obie karty mają przycisk **Pobierz**. Karta Tłumaczenie zmienia się dopiero po wybraniu **Zastosuj zmiany**.

**Porównanie** układa oba pliki obok siebie, wyrównane linia po linii, z nazwami języków na dole. Przewijanie poziome jest połączone między stronami. Karta jest tylko do odczytu, więc najlepiej nadaje się do ostatecznej kontroli na prawdziwym pliku.

## Ograniczenia

- Tekstu oryginalnego nie można edytować. Edytować można tylko tłumaczenia.
- Linia z kredytem jest zablokowana, jak opisano wyżej.
- W układzie **Rozdzielone** siatka pozycji oferuje tylko miejsca dla tłumaczenia, czyli jego własny wiersz i środkowy. Obszar drugiego języka jest stały, więc nie możesz zmienić jego pozycji. Układ Rozdzielone dotyczy też tylko wyniku dwujęzycznego, a SRT wraca do układu Razem.
- Historia cofania znika po zamknięciu edytora, a zmiany w Kontekście i Glosariuszu nie są w niej uwzględniane.
- Wyszukiwanie po czasie lub numerze linii wybiera linie, ale nie wyróżnia tekstu.

## Języki pisane od prawej do lewej

W językach interfejsu pisanych od prawej do lewej cały edytor jest odbity lustrzanie. Karty, narzędzia wyszukiwania, pasek na każdej karcie i ikona pozycji zamieniają się stronami, a ikony cofania i ponawiania odwracają kierunek. Dlatego ten przewodnik mówi o początku i końcu rzeczy zamiast o lewej i prawej stronie. Tekst napisów na każdej karcie podąża za kierunkiem własnego języka.

## Zgłaszanie problemów

Odnośnik **Jak z tego korzystać** u dołu okna edytora prowadzi do tej strony. Jeśli coś w edytorze nie działa tak, jak tu opisano, chcemy o tym wiedzieć, a [Uwagi i sugestie](../feedback/pl.md) opisują, jak wysłać zgłoszenie.

Pomaga, jeśli dołączysz numer linii (na przykład `#12`), to, co zrobiono tuż przedtem, i numer wersji wyświetlany u dołu strony. W sprawie dostępności i obsługi edytora z klawiatury zobacz [Deklarację dostępności](../accessibility/pl.md).
