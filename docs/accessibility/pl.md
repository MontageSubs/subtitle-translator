# Deklaracja dostępności

Tłumacz napisów Montage istnieje po to, by więcej osób mogło cieszyć się filmami i programami w zrozumiałym dla siebie języku. Ma to sens tylko wtedy, gdy samo narzędzie jest użyteczne dla jak największej liczby ludzi. Ta strona opisuje, co zrobiliśmy dla dostępności, gdzie nadal jest praca do wykonania i jak zgłosić nam napotkaną barierę.

## Nasze zobowiązanie

Chcemy, by narzędzie działało dla każdego, niezależnie od tego, czym przegląda sieć i jak korzysta ze strony. Dotyczy to osób, które poruszają się za pomocą klawiatury, używają czytników ekranu, potrzebują większego tekstu lub ograniczonego ruchu, czytają języki pisane od prawej do lewej albo korzystają ze skromnych urządzeń i połączeń.

Ta sama idea kształtuje resztę projektu: bez rejestracji, bez reklam, bez opłat, tak aby ani pieniądze, ani konto nie stawały między człowiekiem a napisami. Napisy same w sobie są technologią ułatwiającą dostęp. Pomagają osobom, które nie słyszą dźwięku, tym, które nie znają języka oryginału, i tym, którym po prostu łatwiej śledzić dialogi w formie tekstu.

Problemy z dostępnością traktujemy jak błędy do naprawienia, a nie prośby o nowe funkcje.

## Co już zrobiliśmy

- **Obsługa klawiaturą.** Tłumacz, edytor napisów (**Podgląd i edycja**) i dokumentacja są zaprojektowane tak, by dało się je obsługiwać z klawiatury. Są wskaźniki fokusu, a okna dialogowe zatrzymują fokus w środku, dopóki są otwarte, ukrywają stronę za sobą przed technologiami wspomagającymi i oddają fokus w to samo miejsce po zamknięciu.
- **Odnośnik pomijający.** Odnośnik „Przejdź do treści" jest pierwszym punktem zatrzymania na każdej stronie.
- **Semantyka i ARIA.** Strony używają właściwych punktów orientacyjnych i nagłówków. Niestandardowe kontrolki są oparte na standardowych wzorcach: selektory języka działają jak combobox i listbox, grupy opcji jak grupa przycisków radiowych, sekcje jak lista kart z obsługą klawiszy strzałek, Home i End, a postęp jak pasek postępu.
- **Komunikaty.** Zmiany zachodzące bez przeładowania strony, takie jak wykryty język źródłowy czy automatyczna zmiana języka docelowego, są ogłaszane przez regiony na żywo.
- **Skróty w edytorze.** W edytorze napisów Ctrl lub Cmd z F otwiera wyszukiwanie, z H wyszukiwanie i zamianę, a z Z i Y cofanie i ponawianie. Pełna lista jest w [Przewodniku po edytorze napisów](../subtitle-editor/pl.md).
- **Widoki pełnego tekstu.** Karty Oryginał, Tłumaczenie i Porównanie pokazują każdą linię napisów w całości, więc czytnik ekranu może przeczytać cały plik od początku do końca.
- **Zwykły, zaznaczalny tekst.** Większość interfejsu to zwykły tekst, który łatwo zaznaczyć, skopiować i odczytać na głos. Dokumentacja i strony informacyjne są wstępnie renderowane i działają także bez JavaScriptu. Sam tłumacz wymaga JavaScriptu i informuje, gdy jest niedostępny.
- **Języki interfejsu.** Interfejs jest dostępny w wielu językach, a lista wciąż rośnie. Każda strona ustawia swój język i kierunek tekstu, a układ używa stylów uwzględniających kierunek, więc języki pisane od prawej do lewej, takie jak arabski, perski, hebrajski i urdu, są poprawnie odwracane.
- **Ruch i kolory.** Animacje są ograniczane, gdy system prosi o zmniejszenie ruchu, a jasny lub ciemny wygląd podąża za ustawieniem systemu.
- **Czytelne komunikaty o błędach.** Problemy z plikiem lub tłumaczeniem są opisane prostym językiem obok miejsca, które je wywołało, wraz z propozycją, co zrobić dalej.

## Napisy jako dostępność

Narzędzie zbudowano wokół pracy nad napisami i kilka opcji ma szczególne znaczenie dla dostępności:

- **SDH i napisy dla niesłyszących.** Opisy dźwięków i oznaczenia mówiących są pomocne dla osób, które nie słyszą dźwięku, ale mają tendencję do mylenia tłumaczenia maszynowego. Opcja ich usuwania jest domyślnie włączona dla obsługiwanych języków. Jeśli opierasz się na tych opisach, wyłącz **Usuń napisy dla niesłyszących (SDH)** przed tłumaczeniem.
- **Wynik dwujęzyczny.** Pokazanie oryginału i tłumaczenia razem pomaga uczącym się języków i każdemu, kto chce porównać tłumaczenie z dialogiem.
- **Kontrole czytelności.** Edytor napisów oznacza zbyt długie linie i zbyt szybkie tempo czytania, stosując progi zależne od języka, bo napisy trudne do przeczytania to także problem dostępności.
- **Poprawna typografia.** Interpunkcja, odstępy, łamanie linii i obsługa tekstu dwukierunkowego podążają za konwencjami każdego języka, co ma znaczenie dla czytelników pism takich jak arabskie czy hebrajskie.

## Obsługiwane środowiska

Budujemy w standardowym HTML, CSS, JavaScript i WAI-ARIA i celujemy w aktualne wersje głównych przeglądarek na komputerach i urządzeniach mobilnych: Chrome, Edge, Firefox i Safari. Technologie wspomagające zgodne ze standardami webowymi powinny działać, w tym czytniki ekranu, urządzenia przełączające, sterowanie głosem oraz powiększanie strony lub zmiana rozmiaru tekstu w przeglądarce.

Niektóre opcjonalne funkcje, takie jak rozpoznawanie nazw na urządzeniu, zależą od możliwości przeglądarki. Narzędzie działa w pełni także bez nich.

## Znane ograniczenia

Strona nie została zbadana przez stronę trzecią, więc nie deklarujemy zgodności z WCAG. Jako punkt odniesienia przyjmujemy WCAG 2.2 na poziomie AA i dążymy do jego osiągnięcia. Oto obszary, o których wiemy, że wymagają dalszej pracy:

- **Tryby wysokiego kontrastu.** Nie dodaliśmy jeszcze osobnych stylów dla trybu wymuszonych kolorów w Windows ani preferencji kontrastu, więc wygląd w tych trybach zależy od przeglądarki.
- **Komponenty podmiotów trzecich.** Krok weryfikacji człowieka zapewnia Cloudflare, a strona dyskusji osadza GitHub Discussions przez giscus. Nie kontrolujemy ich dostępności, ale chętnie pomożemy, jeśli któryś z nich ci przeszkadza. Strona stanu usługi to osobna witryna z własnymi ograniczeniami.
- **Wkład społeczności.** Interfejs i dokumenty piszą współtwórcy ze społeczności, a ty możesz pomóc w ich ulepszaniu. Zobacz [Jak wnieść wkład](../contribute/pl.md).
- **Tłumaczenie maszynowe.** Wynik może zawierać błędy, a czas lub styl oryginalnych napisów może nie pasować do każdego odtwarzacza, więc warto krótko sprawdzić wynik przed użyciem. Jeśli zauważysz problem, chcemy o nim usłyszeć. [Uwagi i sugestie](../feedback/pl.md) opisują, jak go zgłosić.

## Zgłoś barierę

Jeśli coś w narzędziu jest trudne lub niemożliwe w użyciu, daj nam znać, nawet jeśli nie masz pewności, czy to problem z dostępnością.

- **Zgłoszenie publiczne:** otwórz [zgłoszenie na GitHubie](https://github.com/MontageSubs/subtitle-translator/issues) i opisz, co próbujesz zrobić, co się stało oraz jakiej przeglądarki i technologii wspomagającej używasz.
- **Wiadomość prywatna:** skontaktuj się z opiekunem przez [Dołącz do społeczności](../community/pl.md), jeśli wolisz nie pisać publicznie.
- **Pull requesty:** poprawki są bardzo mile widziane. Zobacz [Jak wnieść wkład](../contribute/pl.md).

Projekt prowadzą wolontariusze. Czytamy każde zgłoszenie i problemy z dostępnością traktujemy ze szczególną powagą. W sprawie innych błędów i pomysłów zobacz [Uwagi i sugestie](../feedback/pl.md).
