# Uwagi i sugestie

Natrafiasz na błąd albo masz pomysł, jak ulepszyć narzędzie? Daj nam znać.

<div align="center">

| [Zgłoś błąd](https://github.com/MontageSubs/subtitle-translator/issues/) | [Dołącz do dyskusji](https://github.com/MontageSubs/subtitle-translator/discussions/) |
| :---: | :---: |

</div>

Poniższe sekcje opisują typowe sytuacje i to, co warto dołączyć do zgłoszenia.

---

## Problemy z tłumaczeniem

Problemy z tłumaczeniem zwykle dzielą się na dwie grupy.

**1. Tłumaczenie czyta się niezręcznie**

Sztywne sformułowania, nietrafione słownictwo czy błędy gramatyczne zależą zazwyczaj od silnika tłumaczącego i od kontekstu, jaki otrzymuje. Możesz spróbować kilku rzeczy:

- **Glosariusz**: ustal z góry, jak tłumaczyć nazwy własne i terminy, żeby były spójne w całym pliku. Dostosowaliśmy tę funkcję tak, by działała z różnymi silnikami tłumaczącymi.
- **Wykryj nazwy własne**: dla obsługiwanych języków wbudowany model wyodrębnia imiona postaci i tworzy dla ciebie glosariusz, dzięki czemu nazwy pozostają spójne. (Uwaga: między językami używającymi alfabetu łacińskiego nazwy własne zwykle się nie zmieniają, więc dla takich par języków funkcja nie jest dostępna.)
- **Kontekst**: opisz scenę lub temat rozmowy jako tło dla silnika tłumaczącego (na przykład: „To historia o miłości matki i o akcji ratunkowej. Rachel robi wszystko, by uratować syna."). To pole służy do podania tła, a nie do wydawania poleceń AI. Nie wpisuj tam instrukcji w stylu „tłumacz bardziej naturalnie".
- **Odstęp między scenami (tłumaczenie scena po scenie)**: silniki tłumaczące potrafią zapominać wcześniejsze szczegóły przy długich tekstach. Dlatego tłumaczymy scena po scenie, dzieląc napisy na fragmenty według wartości Odstęp między scenami (domyślnie 30 sekund). Przy odcinkach z mniej niż 500 liniami dialogu obniżenie do 15 sekund często daje lepszy efekt. Możesz ustawić wartość od 0 do 99 999 sekund. Przy 0 każda linia napisów jest tłumaczona osobno, więc tłumaczenie łatwo staje się poszarpane. Jeśli odstęp jest za duży, silnik może zgubić ostrość i jakość spada.
- **Zmień silnik tłumaczący**: może inny lepiej radzi sobie z danym językiem lub stylem.

**2. Tłumaczenie się psuje**

Jeśli tekst oryginalny przedostaje się do tłumaczenia, interpunkcja ląduje w złych miejscach albo niektóre linie zostają nieprzetłumaczone, problem może leżeć w naszym kodzie.

Przed tłumaczeniem łączymy powiązane linie napisów w pełne zdania, a potem dzielimy przetłumaczony tekst z powrotem na oryginalne fragmenty napisów. Różne struktury zdań i formaty napisów czasem sprawiają, że ten etap zawodzi.

Nie przechowujemy plików napisów ani przetłumaczonej treści na serwerze, więc do odtworzenia problemu potrzebujemy oryginalnego pliku napisów. Zgłaszając błąd, dołącz proszę:

- Oryginalny plik napisów.
- Język docelowy i zrzut ekranu ustawień.
- Log tłumaczenia pod przyciskiem pobierania.
- Problematyczne linie i wynik, jakiego się spodziewasz.

**O logu tłumaczenia:** obszar logu zawiera informacje diagnostyczne bieżącego tłumaczenia. Ze względu na prywatność log jest wysyłany bezpośrednio z silnika tłumaczącego do twojej przeglądarki i zespół programistów go nie widzi. Dołączenie go do zgłoszenia bardzo ułatwia nam szukanie przyczyny.

Log nie jest przechowywany na stałe. Odświeżenie strony lub rozpoczęcie nowego tłumaczenia go usuwa, więc skopiuj go lub zapisz wcześniej.

**Gdy część treści nie zostaje przetłumaczona**

Jeśli oryginalne napisy zawierają kilka języków naraz, silnik tłumaczący może mieć kłopot z rozpoznaniem języka wejściowego i pominąć część treści.

Na przykład przy tłumaczeniu na francuski dialogu przeskakującego między angielskim a hiszpańskim nawet „Wykryj automatycznie (online)" może nie odróżnić tych dwóch języków. Silnik rozumie jeden język, a drugi pomija, zostawiając nieprzetłumaczone linie.

Próbowaliśmy wielu sposobów, ale gdy języki zmieniają się bez przerwy, problem nadal może się pojawiać. Zmniejszenie wartości Odstęp między scenami i jednoczesne użycie „Wykryj automatycznie (online)" może pomóc. Zbyt niski odstęp utrudnia jednak silnikowi śledzenie przebiegu rozmowy.

**Wskazówka:** silniki projektowane głównie z myślą o angielskim często słabo radzą sobie z innymi językami, a te zaprojektowane dla innych języków zwykle rozumieją angielski. Jeśli twoje napisy zawierają angielski i inny język (np. angielski i hiszpański), spróbuj ustawić język wejściowy na ten drugi (np. hiszpański). Silnik może wtedy lepiej poradzić sobie z obydwoma.

## Problemy z połączeniem z usługą

Niektórzy użytkownicy zgłaszają, że nie mogą wejść na stronę lub korzystać z usługi. Przyczyna zwykle tkwi w jednej z dwóch rzeczy.

Pierwsza to sieć. Możesz natrafić na przekroczenie czasu połączenia albo brak dostępu do naszych serwerów. Staraliśmy się ograniczyć ilość przesyłanych danych i opóźnienia połączenia, ale warunki sieciowe w niektórych miejscach nadal mogą utrudniać korzystanie.

Druga to blokery reklam i filtry DNS. Niektóre z nich błędnie blokują subdomeny używane przez nasz serwer zaplecza, przez co usługa przestaje działać.

Jeśli nie możesz się połączyć, kroki naprawcze znajdziesz w [Brak dostępu do usługi? Przyczyną może być filtr DNS](../service-access/pl.md).

## Interfejs i funkcje

Jeśli coś nie działa tak, jak powinno, albo przycisk nie reaguje, daj nam znać.

Podgląd napisów to w rzeczywistości mały [edytor](../subtitle-editor/pl.md) działający w przeglądarce, który w czasie rzeczywistym obsługuje konwersję formatów i zgodność napisów. Zanim zgłosisz błąd, upewnij się, że używasz najnowszej wersji: kliknij numer wersji u dołu strony i poczekaj kilka sekund na sprawdzenie aktualizacji. Błąd mógł już zostać naprawiony w nowszej wersji. Jeśli nadal występuje, dołącz do zgłoszenia numer wersji.

## Luki w zabezpieczeniach

Jeśli odkryjesz lukę w zabezpieczeniach albo poważny błąd logiczny, skontaktuj się prywatnie z głównymi programistami. Nie publikuj tego w GitHub Issues ani na publicznych kanałach społeczności, żebyśmy mieli czas to zbadać i naprawić, zanim szczegóły się rozejdą. Szczegóły są w [Przewodniku zgłaszania luk w zabezpieczeniach](../security/pl.md).

---

## Gdzie zgłaszać?

**GitHub Issues**

[GitHub Issues](https://github.com/MontageSubs/subtitle-translator/issues/) to główny kanał zgłaszania błędów i śledzenia poprawek.

**Platformy społeczności**

Jeśli nie masz konta na GitHubie, możesz skontaktować się z nami przez czaty społeczności. Zobacz [Dołącz do społeczności](../community/pl.md).

**GitHub Discussions**

Użyj [GitHub Discussions](https://github.com/MontageSubs/subtitle-translator/discussions/), by dzielić się doświadczeniami, wymieniać pomysłami i proponować usprawnienia. Zgłoszenia błędów kieruj do Issues.

Jeśli planujesz działać w społeczności, poświęć chwilę na przeczytanie [Kodeksu postępowania](../code-of-conduct/pl.md).

---

## Dziękujemy za pomoc

Dziękujemy, że poświęcasz czas na zgłaszanie problemów i pomaganie w ulepszaniu projektu.

Każdy naprawiony błąd i każda sugestia popychają projekt do przodu. Ta praca nie spoczywa wyłącznie na opiekunach. Użytkownicy, którzy zgłaszają problemy, dzielą się doświadczeniami i podsuwają pomysły, współtworzą to narzędzie. To właśnie sprawia, że projekt open source jest dziełem całej społeczności.
