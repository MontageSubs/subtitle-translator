# Przewodnik zgłaszania luk w zabezpieczeniach

Tłumacz napisów Montage to usługa publiczna, zaprojektowana tak, by można było z niej korzystać bez rejestracji i logowania, z prywatnością w samym jądrze. Skoro może z niej korzystać każdy, zasoby, na których się opiera, muszą być chronione, by pozostały sprawiedliwie dostępne dla wszystkich. Robimy to za pomocą własnej ochrony przed nadużyciami, która stosuje warstwowe kontrole, i traktujemy jej bezpieczeństwo poważnie.

Doceniamy każdego, kto poświęca czas na wyszukiwanie potencjalnych luk i zgłasza je odpowiedzialnie. Twoje starania pomagają utrzymać usługę bezpieczną i niezawodną dla całej społeczności.

Ten przewodnik wyjaśnia, jakie problemy zgłaszać, jak ujawniać je prywatnie i czego możesz się spodziewać po wysłaniu zgłoszenia.

## Co jest problemem bezpieczeństwa

Problem bezpieczeństwa to luka, która może narazić użytkowników lub usługę. Słabości w ochronie przed nadużyciami są dla nas szczególnie interesujące, bo chroni ona zasoby wspólne dla wszystkich. Przykłady:

- Uzyskanie nieautoryzowanego dostępu do systemów wewnętrznych.
- Ominięcie lub osłabienie limitów częstotliwości albo ochrony przed nadużyciami, na przykład po to, by korzystać z usługi ponad sprawiedliwy udział.
- Doprowadzenie do omyłkowego ograniczenia prawidłowych użytkowników.
- Wykorzystanie drobnych żądań do zużycia nieproporcjonalnej części wspólnych zasobów.
- Wstrzyknięcie skryptu lub innej złośliwej treści do strony, podglądu napisów lub wyniku tłumaczenia (na przykład przez cross-site scripting).
- Ujawnienie informacji wrażliwych, takich jak klucze API lub tokeny dostępu.
- Wykorzystanie błędu logicznego, który może mieć poważne skutki dla bezpieczeństwa.

Nie masz pewności, czy coś się kwalifikuje? Wolimy o tym wiedzieć. Skorzystaj po prostu z prywatnego kanału zgłoszeń opisanego poniżej.

## Jak zgłosić lukę prywatnie

Prosimy, nie ujawniaj problemów bezpieczeństwa w GitHub Issues, GitHub Discussions ani na publicznych kanałach czatu. Publiczne zgłoszenie może narazić użytkowników i usługę, zanim powstanie poprawka.

Zamiast tego [dołącz do naszej społeczności](../community/pl.md) i napisz prywatnie do głównego opiekuna albo administratora społeczności. To najszybszy sposób, by się z nami skontaktować. Nie musisz od razu podawać wszystkich szczegółów. Krótka wiadomość, że masz zastrzeżenia dotyczące bezpieczeństwa, wystarczy, by zacząć rozmowę. Gdy potwierdzą, że można rozmawiać prywatnie, możesz przesłać pełne zgłoszenie.

Jeśli czat ci nie odpowiada albo wolisz GitHub, możesz też skorzystać z [prywatnego zgłoszenia luki](https://github.com/MontageSubs/subtitle-translator/security/advisories/new). Zostaw proszę także krótką wiadomość na czacie, żebyśmy szybciej to zauważyli.

## Co zawrzeć w zgłoszeniu

Aby pomóc nam zrozumieć i zbadać problem, dołącz jak najwięcej z poniższych informacji:

- **Opis problemu:** co udało się znaleźć i dlaczego uważasz, że stanowi ryzyko dla bezpieczeństwa?
- **Kroki do odtworzenia:** podaj wyraźne kroki wraz z odpowiednimi przykładami. Jeśli potrzebny jest plik napisów lub żądanie, użyj treści własnego autorstwa, a nie cudzej.
- **Dotknięta wersja i środowisko:** bieżącą wersję sprawdzisz, klikając numer wersji u dołu aplikacji. Jeśli możesz, podaj też przeglądarkę i jej wersję.
- **Potencjalny wpływ:** co mógłby zrobić atakujący, wykorzystując ten problem?
- **Preferencje dotyczące wzmianki:** daj znać, jak chcesz zostać wymieniony, albo czy wolisz pozostać anonimowy.

Nie martw się, jeśli nie możesz podać wszystkich szczegółów. Wszystko, co możesz przekazać, pomoże w naszym dochodzeniu.

## Co się dzieje po zgłoszeniu

Jako projekt prowadzony przez społeczność nie możemy obiecać stałego czasu odpowiedzi. Dołożymy starań, by potwierdzić twoje zgłoszenie, zbadać problem i jak najszybciej pracować nad poprawką.

Gdy poprawka będzie gotowa, wydamy ją i damy ci znać. Możemy też skontaktować się z tobą, jeśli w trakcie będziemy potrzebować dodatkowych informacji lub wyjaśnień.

W międzyczasie prosimy o zachowanie luki i wszelkich szczegółów, które mogłyby ją zidentyfikować lub odtworzyć, w tajemnicy do czasu wydania poprawki.

## Ujawnienie i wzmianka

Po wydaniu poprawki możemy opublikować krótki opis luki i sposobu jej usunięcia.

Jeśli chcesz zostać wymieniony, chętnie wskażemy twój wkład w komunikacie. Zrobimy to tylko za twoją zgodą i nigdy nie opublikujemy twoich danych osobowych bez zgody. Wzmianka może też przyjąć formę miejsca na stronie [Podziękowania](../acknowledgements/pl.md), znów tylko jeśli sobie tego życzysz.

## Zasady testowania

Ogranicz testowanie do tego, co niezbędne do potwierdzenia problemu. Prosimy o unikanie działań, które mogłyby wpłynąć na innych użytkowników lub stabilność usługi.

W szczególności prosimy o niepodejmowanie następujących działań:

- Uruchamianie automatycznych skanów lub wysyłanie do usługi dużej liczby żądań, bo może to wyczerpać wspólne zasoby. Jeśli testowanie ochrony przed nadużyciami wydaje się wymagać dużej skali, opisz swoje podejście i najpierw nas zapytaj.
- Zakłócanie działania usługi lub utrudnianie korzystania z niej innym.
- Stosowanie socjotechniki wobec opiekunów lub innych członków społeczności.

Jeśli nie masz pewności, czy dany test jest w porządku, zapytaj nas prywatnie, zanim go wykonasz.

## Obsługiwane wersje

Poprawki bezpieczeństwa są wydawane dla najnowszej wersji aplikacji webowej i usługi. Nie utrzymujemy aktywnie starszych wersji, więc upewnij się, że używasz najnowszej, i sprawdź, czy problem nadal występuje, zanim wyślesz zgłoszenie.

## Poza zakresem

Poniższe kwestie nie podlegają temu procesowi ujawniania:

- Luki w usługach podmiotów trzecich, na których polegamy, w tym u dostawców hostingu, silników tłumaczących i platform społeczności. Zgłaszaj je bezpośrednio odpowiednim dostawcom.
- Wyniki zautomatyzowanych narzędzi, które nie wskazują odtwarzalnego problemu bezpieczeństwa ani istotnego wpływu.
- Ataki typu denial-of-service i inne ataki dużej skali jako takie. Słabość naszych zabezpieczeń, którą taki atak ujawnia, nadal mieści się w zakresie.
- Socjotechnika i ataki fizyczne.

---

## Dziękujemy

Bezpieczeństwo to wspólna odpowiedzialność i nie dalibyśmy rady bez ludzi, którym wystarczająco zależy, by pomagać.

Niezależnie od tego, czy chodzi o odkrycie luki, pomoc w zbadaniu problemu, czy po prostu poświęcenie czasu na zgłoszenie czegoś podejrzanego, szczerze doceniamy twój wkład.

Dziękujemy, że pomagasz uczynić Tłumacza napisów Montage bezpieczniejszym i lepszym miejscem dla wszystkich.
