# O Tłumaczu napisów Montage

Tłumacz napisów Montage to darmowy tłumacz napisów open source, tworzony i utrzymywany przez społeczność MontageSubs. Tłumaczy pliki napisów SRT, VTT i ASS między ponad 200 językami, a napisy potrafi odczytać wprost z filmów MKV. Bez rejestracji, bez reklam, bez śledzenia użytkowników.

## Kim jesteśmy

MontageSubs to non-profitowa społeczność miłośników filmów i seriali, twórców napisów i programistów. Zależy nam na szczegółach napisów: jakości tłumaczenia, dokładnym czasie i profesjonalnym typesettingu.

Nasza społeczność ma też własną grupę fansubową, MontageSubs, która tworzy napisy w całości ręcznie. To praca staranna i powolna, jeden tytuł może zająć tygodnie. W efekcie wiele filmów i seriali nigdy nie doczekuje się fansubu, a widzowie muszą czekać albo zadowolić się niskiej jakości tłumaczeniem maszynowym.

## Dlaczego zbudowaliśmy tłumacza napisów

Chcieliśmy opcji pośredniej: szybkiego i prostego narzędzia, które każdemu daje czytelne tłumaczenie z porządnym układem, bez skomplikowanej konfiguracji i bez opłat.

Narzędzie zaczęło jako zestaw wewnętrznych skryptów do przygotowywania wstępnych tłumaczeń dla twórców napisów w naszym zespole. Ponieważ wyrosło z prawdziwej pracy nad napisami, ma funkcje, których twórcy napisów potrzebują, jak odczyt napisów z plików wideo, obsługa napisów dla niesłyszących czy kontrola szybkości czytania. Potem je dopracowaliśmy i otworzyliśmy dla wszystkich.

## Jak działa tłumacz napisów

Większość narzędzi tłumaczących wysyła napisy do silnika linia po linii. Takie podejście gubi kontekst: zdania rozciągnięte na kilka linii napisów są tłumaczone kawałkami, a wynik to sztuczne dialogi, niespójne terminy i błędne sformułowania.

Nasz system najpierw łączy powiązane linie napisów w pełne zdania, a następnie grupuje je w sceny. Każda scena trafia do silnika tłumaczącego jako płynny tekst, bez znaczników czasu i formatowania, dzięki czemu silnik rozumie całą rozmowę.

Trudniejsza część to przywrócenie tłumaczenia na oryginalną oś czasu: rozdzielenie przetłumaczonych zdań i umieszczenie ich z powrotem w poszczególnych liniach napisów wraz z czasem. Jest to szczególnie skomplikowane w językach bez wyraźnych granic wyrazów, takich jak chiński i japoński. Włożyliśmy w ten etap mnóstwo pracy, by czas i struktura pozostały nienaruszone we wszystkich parach języków.

## Funkcje dla pracy nad napisami

- **Tłumaczenie scena po scenie.** Silnik tłumaczący dostaje całą scenę zamiast pojedynczych linii. Suwak pozwala ustawić, jak drobno dzielić sceny, w zależności od tłumaczonej treści.
- **Wymuszony glosariusz.** Ustalone przez ciebie nazwy i terminy są stosowane konsekwentnie w całym tłumaczeniu, nawet w silnikach, które nie obsługują glosariuszy.
- **Wykrywanie nazw na urządzeniu.** W parach języków, w których nazwy zapisuje się inaczej, na przykład z angielskiego na japoński, mały model działający w przeglądarce rozpoznaje nazwy i przygotowuje glosariusz do sprawdzenia.
- **Odzyskiwanie czasu i automatyczne poprawki.** Przetłumaczone zdania są ponownie dopasowywane do oryginalnych napisów, a błędy powodowane przez silnik, takie jak brakujące lub uszkodzone fragmenty, są wykrywane i naprawiane automatycznie.
- **Narzędzia specyficzne dla napisów.** Odczytuj napisy bezpośrednio z filmów MKV, usuwaj opisy SDH, zachowuj teksty piosenek w oryginalnym języku, eksportuj napisy dwujęzyczne lub pliki ASS ze stylami.
- **Wbudowana weryfikacja.** Offline'owy edytor napisów z widokiem porównania obok siebie oznacza brakujące tłumaczenia, pozostały tekst oryginalny, zbyt długie linie i zbyt szybkie tempo czytania. Zobacz [Przewodnik po edytorze napisów](../subtitle-editor/pl.md).
- **Dane zostają na twoim urządzeniu.** Historia tłumaczeń i pobrane modele są przechowywane w przeglądarce, a interfejs jest dostępny w wielu językach.

Więcej o technologii stojącej za tymi funkcjami znajdziesz w [Silniki tłumaczące i obsługa modeli](../model-access/pl.md).

## Obsługa języków i dlaczego wybraliśmy NMT

Narzędzie obsługuje ponad 200 języków. Szeroki zakres nie oznacza takiej samej jakości w każdej parze języków, a niektóre przypadki wciąż wymagają poprawy. Dalej dopracowujemy je na podstawie opinii społeczności.

Często pytają nas, dlaczego nie używamy dużego modelu językowego AI (LLM). Ogólnie LLM tłumaczą lepiej, ale typowy plik napisów liczy około 1500 linii, a przetwarzanie tylu dla każdego użytkownika jest zbyt kosztowne dla darmowej usługi społecznościowej, przy czym zysk jakościowy nie rekompensuje kosztu.

Dlatego wybraliśmy neuronowe tłumaczenie maszynowe (NMT) i włożyliśmy wiele pracy w przetwarzanie wokół niego. Dzisiejsze silniki NMT przejęły wiele zalet LLM (AI): odpowiadają szybko, kosztują niewiele i są znacznie mniej sztywne niż dawne tłumaczenie maszynowe. Słabym punktem jest sposób, w jaki zwykle obsługuje się napisy: tradycyjne maszynowe usługi tłumaczenia napisów działają bez kontekstu, zwykle linia po linii, więc sformułowania często mijają się z sensem. Rozwiązujemy to tłumaczeniem scena po scenie, do którego dochodzą wymuszony glosariusz, wykrywanie nazw, odzyskiwanie czasu i automatyczne poprawki. Ta część to większość kodu projektu i dzięki niej możemy wycisnąć z NMT jak najwięcej. Gdyby koszty LLM spadły wystarczająco, chętnie byśmy je wsparli, a limity API i inne zasoby są mile widziane. Szczegóły w [Jak wnieść wkład](../contribute/pl.md).

## Prywatność i przejrzystość

Narzędzie nie wymaga konta, nie wyświetla reklam, nie tworzy profili ani nie śledzi użytkowników. Nie używamy plików cookie. Napisy przechodzą przez nasze serwery tylko po to, by dotrzeć do silnika tłumaczącego, i nigdy nie są zapisywane.

Kod jest w pełni otwarty, a strona wdrażana bezpośrednio przez GitHub Actions, więc każdy może sprawdzić, jak to działa. Szczegóły w [Polityce prywatności](../privacy/pl.md).

## Ograniczenia i dostępność usługi

Projekt jest utrzymywany przez wolontariuszy w wolnym czasie. Staramy się, by usługa działała stabilnie, ale jako praca non-profit nie możemy zagwarantować ciągłej dostępności. Konserwacja, zmiany u dostawców, od których zależymy, albo brak czasu opiekunów mogą powodować chwilowe przerwy. Dziękujemy za wyrozumiałość. Szczegóły w [Regulaminie](../terms/pl.md).

Trzeba też powiedzieć jasno: to narzędzie nie zastąpi umiejętności profesjonalnego tłumacza. Jego celem jest dostarczenie dobrych tłumaczeń napisów jak największej liczbie osób, czyli w kilka sekund otrzymujesz kompletny plik napisów z porządnym układem i dość dokładnym tłumaczeniem. Tłumaczenie maszynowe nadal może się mylić, a złożony typesetting ASS może wymagać ręcznych poprawek, dlatego sprawdź wynik przed publikacją.

## Dołącz do nas

Tłumacz napisów Montage to projekt społeczności i każda forma wkładu jest mile widziana: kod, zgłoszenia błędów, pomysły, tłumaczenie interfejsu, praca w społeczności, limity API albo po prostu opowiedzenie o narzędziu innym.

- **Kod źródłowy:** [Repozytorium na GitHubie](https://github.com/MontageSubs/subtitle-translator)
- **Społeczność:** [Dołącz do społeczności](../community/pl.md)
- **Jak pomóc:** [Jak wnieść wkład](../contribute/pl.md)
- **Zasady społeczności:** [Kodeks postępowania](../code-of-conduct/pl.md)
- **Dostępność:** [Deklaracja dostępności](../accessibility/pl.md)
- **Bezpieczeństwo:** [Przewodnik zgłaszania luk w zabezpieczeniach](../security/pl.md)

---

<div align="center">

Zrobione z miłością ❤️ Społeczność MontageSubs

</div>
