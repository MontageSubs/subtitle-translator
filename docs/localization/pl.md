# Pomóż w lokalizacji Tłumacza napisów Montage

Tłumacz napisów Montage to projekt open source, o który wspólnie dba społeczność. Wierzymy, że język nie powinien być murem między ludźmi a napisami ani między nimi a historiami z innych kultur. Niezależnie od tego, czy jesteś tłumaczem, twórcą napisów, programistą, czy po prostu miłośnikiem języków, jest tu miejsce dla ciebie. Każdy wkład, duży czy mały, sprawia, że to narzędzie jest lepsze dla wszystkich.

## Jak patrzymy na tłumaczenie

Dobra lokalizacja to nie tylko przekład słowo w słowo. Chodzi o to, żeby narzędzie było naturalne i wygodne w użyciu, w jakimkolwiek języku mówi użytkownik. Kilku zasad się trzymamy:

* **Tłumacz sens, a nie słowa.** Poświęć chwilę, żeby zrozumieć, co naprawdę robi dany przycisk czy opcja, zanim ją przetłumaczysz. Potem wyraź tę myśl jasno i naturalnie w swoim języku.
* **AI to narzędzie, nie zamiennik ludzkiej weryfikacji.** AI pomaga tłumaczyć szybko, ale łatwo myli się w tonie, niuansach i kontekście. Nie przyjmujemy tłumaczeń wykonanych wyłącznie maszynowo, bez przeczytania przez człowieka.
* **Pytaj, gdy masz wątpliwości.** Narzędzia do napisów mają sporo terminologii specjalistycznej. Jeśli nie masz pewności, co oznacza dana funkcja czy opcja, zapytaj w społeczności albo na GitHub Discussions, a wspólnie znajdziemy odpowiednie sformułowanie.
* **Konsekwentnie stosuj kody języków.** Trzymamy się standardów [ISO 639](https://pl.wikipedia.org/wiki/ISO_639) i [BCP 47](https://en.wikipedia.org/wiki/IETF_language_tag). Jeśli to możliwe, używaj dwuliterowych kodów języków, na przykład `en` dla angielskiego. Dla wariantów regionalnych używaj znaczników BCP 47, na przykład `pt-BR` dla brazylijskiego portugalskiego.
* **Znaj licencję.** Wszystkie wkłady podlegają licencji MIT. Przed rozpoczęciem przeczytaj [Kodeks postępowania](../code-of-conduct/pl.md).

---

## Jak wnieść wkład

Lokalizacja to tylko jeden z wielu sposobów zaangażowania. Lubisz bawić się słowami, pisać dokumentację albo kodować, na pewno znajdzie się coś dla ciebie. Inne sposoby znajdziesz na [stronie o wnoszeniu wkładu](../contribute/pl.md).

### 1. Interfejs użytkownika

Tłumaczenia interfejsu są zarządzane przez Weblate i Crowdin, a nie przez bezpośrednią edycję plików na GitHubie. Możesz poprawiać istniejące tłumaczenia albo dodać nowy język.

* **Gdzie pracować:** skorzystaj z jednej z poniższych platform.
    * [Weblate](https://hosted.weblate.org/projects/subtitle-translator/web-interface/)
    * [Crowdin](https://crowdin.com/project/montage-subtitle-translator)
* **Jak zacząć:** pierwszy raz na tych platformach? [Dołącz do społeczności](../community/pl.md), a pomożemy ci wystartować.
* **Nowe języki:** możesz zacząć bezpośrednio na jednej z platform albo dać nam znać przez [GitHub Issues](https://github.com/MontageSubs/subtitle-translator/issues/) lub [GitHub Discussions](https://github.com/MontageSubs/subtitle-translator/discussions).
* **Przebieg pracy:** zgłoszenie na platformie → koledzy z zespołu sprawdzają i zatwierdzają → testy w gałęzi `beta` → wydanie z gałęzi `main`.

### 2. Dokumentacja

Przewodniki i dokumenty społeczności są pisane w [Markdownie](https://pl.wikipedia.org/wiki/Markdown) i przechowywane w katalogu `docs/` repozytorium.

* **Gdzie pracować:** edytuj dokumenty bezpośrednio na GitHubie i wyślij PR.
* **Szybka edycja:** kliknij „Ulepsz tę stronę" u góry strony lub obok nagłówka, aby otworzyć odpowiedni plik na GitHubie.
    * Jeśli dokumentu nie ma jeszcze w twoim języku, link prowadzi do wersji angielskiej. Utwórz nowy plik z odpowiednim kodem języka, na przykład `pt-BR.md`.
* **Unikaj dublowania pracy:** zanim zaczniesz, zajrzyj do katalogu `docs/` w gałęzi `beta` i sprawdź, czy nikt nie pracuje już nad tym samym dokumentem.
* **Struktura plików:** nazwy katalogów, takie jak `about/`, są częścią adresu URL strony, a ścieżka jest taka sama we wszystkich językach.
* **Przebieg pracy:** wyślij PR → główni opiekunowie sprawdzają → scalenie z `main` i wydanie (niektóre dokumenty najpierw trafiają do `beta` na dopracowanie).

### 3. Metadane strony

Metadane strony znajdują się w `app/src/metadata/`, po jednym pliku na język (np. `en.json`). Pomagają ludziom zrozumieć, czym jest projekt, co potrafi i gdzie szukać informacji, czy to podczas przeglądania sieci, w mediach społecznościowych, czy w pytaniach do narzędzi AI.

Dobre metadane wymagają czegoś więcej niż dosłownego przekładu. Zastanów się, jak użytkownicy twojego języka naturalnie opisaliby projekt i jego funkcje. Dostosuj nazwę, opis i streszczenia funkcji tak, by były jasne i znajome dla lokalnych użytkowników. Używaj właściwego kodu języka ISO 639 lub BCP 47. Zmiany wysyłane są przez PR, testowane w gałęzi `beta`, a potem scalane z gałęzią `main` i wydawane.

### 4. Karty opisujące modele

Opisy poszczególnych modeli działających na urządzeniu znajdują się w `app/src/model-catalog/`. Każdy model ma własny plik [JSON](https://pl.wikipedia.org/wiki/JSON), a kody języków służą do oznaczania przetłumaczonej treści.

Możesz pomóc uczynić opis modelu jaśniejszym, edytując jego plik JSON i wysyłając PR. Chodzi o to, by możliwości i cechy każdego modelu były łatwe do zrozumienia dla użytkowników.

### 5. Obsługa napisów zależna od języka

Reguły specyficzne dla języków znajdują się w `app/src/lib/subtitle/language/`. Obejmują konwencje prezentacji napisów, zasady przetwarzania i kolejność priorytetów.

Jeśli znasz sposób robienia napisów albo normy społeczności widzów w swoim języku, bardzo prosimy o pomoc w dopracowaniu tych reguł, tak by lepiej odpowiadały rzeczywistości. Nie musisz umieć programować. Podziel się swoją wiedzą ze społecznością, a opiekunowie i programiści pomogą przełożyć ją na kod.

---

## Twórzmy razem

Jesteśmy ludźmi, którzy kochają napisy i lubią uczyć się od siebie nawzajem. Niezależnie od tego, czy jesteś doświadczonym tłumaczem, programistą zainteresowanym narzędziami do napisów, czy po prostu kimś, kto lubi starannie zrobione napisy, jesteś tu mile widziany.

Wpadnij się przywitać, podziel się pomysłami i pomóż ułatwić tłumaczenie napisów wszystkim. Inne sposoby zaangażowania znajdziesz też na [stronie o wnoszeniu wkładu](../contribute/pl.md).

* **Społeczność:** [Dołącz do społeczności](../community/pl.md)
* **Linki projektu:** [GitHub Discussions](https://github.com/MontageSubs/subtitle-translator/discussions) | [Kod źródłowy](https://github.com/MontageSubs/subtitle-translator)

**Podziękowania**

Osoby wnoszące wkład mogą być wymienione na stronie [Podziękowania](../acknowledgements/pl.md). To, czy się tam znajdziesz i pod jakim imieniem, zależy wyłącznie od ciebie: jeśli chcesz, by twoje imię się pojawiło albo wolisz pozostać w cieniu, powiedz o tym opiekunowi lub napisz w społeczności. Bez twojej zgody nigdy nie ujawnimy żadnych danych osobowych.
