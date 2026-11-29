# Narzędzia

Większość narzędzi, które tworzymy, wyrasta z naszej własnej pracy nad napisami. Gdy jakiś krok mocno uwiera, szukamy sposobu, by było łatwiej. Czasem kończy się na małym skrypcie, a czasem rośnie z tego porządne narzędzie.

Tłumacz napisów Montage zaczynał dokładnie tak: od kilku skryptów w Pythonie, których używaliśmy do przygotowywania wstępnych tłumaczeń, gdy zespół wciąż tłumaczył napisy ręcznie. Z czasem urósł do czegoś, z czego mogą korzystać też inni. Narzędzia poniżej udostępniamy z tego samego powodu: jeśli choć trochę ułatwią ci pracę, to już było warto.

---

## W skrócie

| Narzędzie | Do czego służy | Link |
| :--- | :--- | :--- |
| **Konwerter SVG na ASS** | Zamienia grafiki SVG na polecenia rysowania ASS | [Otwórz narzędzie](https://subs.js.org/svg-to-ass/) |
| **Konwerter ASS na SVG** | Zamienia polecenia rysowania ASS z powrotem na edytowalne SVG | [Otwórz narzędzie](https://subs.js.org/ass-to-svg/) |
| **Podzbiór i osadzanie czcionek ASS** | Osadza czcionki i zmniejsza rozmiar plików napisów | [Otwórz narzędzie](https://subs.js.org/ass-subset/) |

## Narzędzia po kolei

### Konwerter SVG na polecenia rysowania ASS

Polecenia rysowania ASS pozwalają tworzyć grafiki wprost w napisach, ale praca z nimi nie należy do przyjemnych. Kto próbował przenieść projekt z Illustratora czy Inkscape'a do pliku ASS, ten wie, jak to wygląda: SVG i ASS opisują kształty zupełnie inaczej.

To narzędzie zamienia grafiki SVG na polecenia rysowania ASS, więc możesz rysować w ulubionym edytorze wektorowym i przenosić projekt prosto do napisów. Wszystko dzieje się w przeglądarce, więc twoje pliki nie opuszczają urządzenia.

**Współtwórcy:** NickCollect, Meow P

**Linki:** [Narzędzie online](https://subs.js.org/svg-to-ass/) · [Kod źródłowy](https://github.com/MontageSubs/svg-to-ass)

### Konwerter poleceń rysowania ASS na SVG

Czasem trzeba wrócić do starego typesettingu albo szybko poprawić grafikę ukrytą głęboko w istniejących napisach. Zamiast rysować od zera, użyj tego narzędzia, by zamienić polecenia rysowania ASS z powrotem na edytowalne SVG.

Otwórz wynik w ulubionym edytorze wektorowym i kontynuuj pracę od miejsca, w którym stanęła. Konwersja odbywa się w całości w przeglądarce, nic nie jest wysyłane.

**Współtwórcy:** NickCollect

**Linki:** [Narzędzie online](https://subs.js.org/ass-to-svg/) · [Kod źródłowy](https://github.com/MontageSubs/ass-to-svg)

### Narzędzie do tworzenia podzbioru i osadzania czcionek w ASS

Czcionki mają ogromny udział w charakterze fansubu. Tyle że urządzenie widza nie musi mieć tej samej czcionki, a bez niej starannie wykonany typesetting może się rozsypać. ASS pozwala osadzać czcionki, ale wklejenie całego pliku czcionki niepotrzebnie powiększa napisy.

To narzędzie pozwala osadzić czcionki w napisach i zostawić tylko znaki, które są naprawdę używane. Potrafi też zamieniać polecenia rysowania ASS na czcionkę, dzięki czemu plik jest lżejszy, a wygląd taki sam. Całe przetwarzanie odbywa się w przeglądarce, więc plik napisów i czcionki nigdy nie trafiają na serwer.

**Współtwórcy:** Meow P, NickCollect, JULIANLEEEEE

**Linki:** [Narzędzie online](https://subs.js.org/ass-subset/) · [Kod źródłowy](https://github.com/MontageSubs/ass-subset/)

---

## Więcej od MontageSubs

Pozostałe nasze prace znajdziesz na [GitHubie](https://github.com/orgs/MontageSubs/repositories) i na [oficjalnej stronie](https://subs.js.org/), razem z innymi narzędziami i projektami, nad którymi pracujemy.

Jeśli masz pomysł, trafisz na błąd albo chcesz pomóc, chętnie o tym usłyszymy. Lubimy dzielić się tym, czego się nauczyliśmy, i robić rzeczy, dzięki którym praca nad napisami jest dla wszystkich trochę łatwiejsza.

**Miłego robienia napisów! ❤️**
