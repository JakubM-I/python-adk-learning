# Słownik pojęć

Krótkie definicje najważniejszych pojęć kursu. Odnośniki prowadzą do rozdziałów z przykładami.

## Podstawy Pythona

| Pojęcie | Znaczenie i materiał |
|---|---|
| Obiekt i nazwa | Obiekt ma własny typ, wartość i tożsamość. Nazwa jest powiązaniem z obiektem; przypisanie nowej nazwy nie kopiuje automatycznie danych. [Moduł 1 — mutowalność](../modules/module-01-python-foundations/module.md#7-mutowalność-przypisanie-równość-i-kopiowanie) |
| Typ dynamiczny | Typ jest cechą obiektu, a nie deklaracją narzuconą na nazwę zmiennej. Nazwa może później wskazywać na inny obiekt. [Moduł 1 — typy](../modules/module-01-python-foundations/module.md#2-podstawowe-typy-konwersje-i-tekst) |
| Mutowalność | Możliwość zmiany istniejącego obiektu w miejscu, np. dopisania elementu do listy. Stringi i liczby są niemutowalne. [Moduł 1 — mutowalność](../modules/module-01-python-foundations/module.md#7-mutowalność-przypisanie-równość-i-kopiowanie) |
| Tożsamość i równość | `is` bada, czy odwołania wskazują na ten sam obiekt; `==` porównuje wartości według reguł typu. [Moduł 1 — mutowalność](../modules/module-01-python-foundations/module.md#7-mutowalność-przypisanie-równość-i-kopiowanie) |
| Kopia płytka | Nowy zewnętrzny pojemnik z odwołaniami do obecnych elementów; zagnieżdżone obiekty mogą być współdzielone. [Moduł 1 — mutowalność](../modules/module-01-python-foundations/module.md#7-mutowalność-przypisanie-równość-i-kopiowanie) |
| Kopia głęboka | Kopiowanie zagnieżdżonych danych rekurencyjnie, np. przez `deepcopy`, aby uzyskać niezależne mutowalne struktury typowych danych. [Moduł 1 — mutowalność](../modules/module-01-python-foundations/module.md#7-mutowalność-przypisanie-równość-i-kopiowanie) |
| Hashowalność | Obiekt ma stabilny hash zgodny z regułą równości. Takie obiekty mogą być kluczami słowników i elementami zbiorów. [Moduł 1 — dict](../modules/module-01-python-foundations/module.md#5-słowniki-dict--dane-nazwane-kluczami) |
| Truthiness | Reguła traktowania obiektów jako prawdziwych lub fałszywych w warunkach; np. `[]`, `0` i `None` są fałszywe w Pythonie. [Moduł 1 — warunki](../modules/module-01-python-foundations/module.md#3-warunki-brak-danych-i-pętle) |
| `None` | Szczególny obiekt reprezentujący jawny brak wartości. Najczęściej rozpoznajemy go przez `is None`. [Moduł 1 — typy](../modules/module-01-python-foundations/module.md#2-podstawowe-typy-konwersje-i-tekst) |
| Slicing | Wybieranie fragmentu uporządkowanej kolekcji za pomocą zakresu indeksów; koniec zakresu nie jest włączony. [Moduł 1 — listy i tuple](../modules/module-01-python-foundations/module.md#4-listy-i-tuple--dane-uporządkowane) |
| Unpacking | Rozpakowanie elementów kolekcji do nazw lub argumentów. [Moduł 1 — listy i tuple](../modules/module-01-python-foundations/module.md#4-listy-i-tuple--dane-uporządkowane) |
| Comprehension | Konstrukcja tworząca listę, słownik lub zbiór przez transformację i opcjonalne filtrowanie elementów. [Moduł 1 — comprehensions](../modules/module-01-python-foundations/module.md#8-comprehensions-i-wbudowane-funkcje-agregujące) |
| Iterable | Obiekt, po którego elementach można iterować, tworząc iterator funkcją `iter`. Przykładem jest lista. [Moduł 2 — generatory](../modules/module-02-functions-and-tools/module.md#12-iteratory-i-generatory--wartości-po-kawałku) |
| Iterator | Obiekt pozwalający pobierać kolejne wartości przez `next` i sygnalizujący wyczerpanie przez `StopIteration`. [Moduł 2 — generatory](../modules/module-02-functions-and-tools/module.md#12-iteratory-i-generatory--wartości-po-kawałku) |
| Generator | Iterator wytwarzający wartości na żądanie. Funkcja z `yield` wstrzymuje wykonanie i zachowuje stan do kolejnego pobrania. [Moduł 2 — generatory](../modules/module-02-functions-and-tools/module.md#12-iteratory-i-generatory--wartości-po-kawałku) |
| Serializacja i deserializacja | Przekształcenie obiektu na format danych, np. tekst JSON, i odtworzenie danych z tego formatu. Nie wszystkie typy Python mają bezpośredni odpowiednik w JSON. [Moduł 1 — JSON](../modules/module-01-python-foundations/module.md#9-importy-moduły-i-uruchamianie-kodu) |

## Funkcje i narzędzia

| Pojęcie | Znaczenie i materiał |
|---|---|
| Parametr i argument | Parametr to nazwa w podpisie funkcji, argument to konkretna wartość przekazana podczas wywołania. [Moduł 2 — wywołanie](../modules/module-02-functions-and-tools/module.md#1-definicja-wywołanie-i-wynik) |
| Sygnatura funkcji | Informacja o parametrach, ich rodzajach, typach i wartościach domyślnych oraz o adnotacji typu zwrotu. [Moduł 2 — kontrakt](../modules/module-02-functions-and-tools/module.md#9-podpis-typy-i-docstring-jako-kontrakt) |
| Keyword-only | Parametr, którego argument trzeba podać przez nazwę, np. `f(query, *, limit=5)`. [Moduł 2 — keyword-only](../modules/module-02-functions-and-tools/module.md#3-parametry-keyword-only-oraz-positional-only) |
| Positional-only | Parametr, którego argument należy przekazać według pozycji; w podpisie oznaczony przez `/`. [Moduł 2 — positional-only](../modules/module-02-functions-and-tools/module.md#3-parametry-keyword-only-oraz-positional-only) |
| `*args` i `**kwargs` | W podpisie zbierają dodatkowe argumenty pozycyjne do tuple i nazwane do dict; przy wywołaniu gwiazdki rozpakowują wartości. [Moduł 2 — argumenty zmienne](../modules/module-02-functions-and-tools/module.md#4-argumenty-zmienne--args-kwargs-i-rozpakowanie) |
| Zasięg LEGB | Porządek wyszukiwania nazw: lokalny, otaczającej funkcji, globalny i wbudowany. [Moduł 2 — zasięg](../modules/module-02-functions-and-tools/module.md#5-zasięg-nazw-i-przekazywanie-obiektów) |
| Callback | Funkcja przekazana do innej funkcji, aby ta mogła ją wywołać, np. `key=len` dla sortowania. [Moduł 2 — funkcje jako wartości](../modules/module-02-functions-and-tools/module.md#7-funkcje-jako-wartości-callbacki-i-domknięcia) |
| Domknięcie | Funkcja zachowująca dostęp do nazw z otaczającej funkcji także po jej zakończeniu. [Moduł 2 — funkcje jako wartości](../modules/module-02-functions-and-tools/module.md#7-funkcje-jako-wartości-callbacki-i-domknięcia) |
| Dekorator | Konstrukcja przyjmująca funkcję i zwracająca obiekt, który ją zastąpi, np. wrapper z dodatkowym logowaniem. [Moduł 2 — dekoratory](../modules/module-02-functions-and-tools/module.md#8-dekoratory-i-zachowanie-podpisu-funkcji) |
| Type hint | Adnotacja opisu oczekiwanego typu danych. Narzędzia mogą ją analizować, a interpreter standardowo nie wymusza przez nią zgodności typu podczas wywołania. [Moduł 2 — kontrakt](../modules/module-02-functions-and-tools/module.md#9-podpis-typy-i-docstring-jako-kontrakt) |
| Docstring | Dokumentujący tekst umieszczony jako pierwsza instrukcja funkcji, klasy lub modułu. Dostępny programowo jako `__doc__`. [Moduł 2 — kontrakt](../modules/module-02-functions-and-tools/module.md#9-podpis-typy-i-docstring-jako-kontrakt) |
| Introspekcja | Odczytywanie informacji o obiekcie w działającym programie, np. sygnatury i adnotacji przez `inspect.signature`. [Moduł 2 — kontrakt](../modules/module-02-functions-and-tools/module.md#9-podpis-typy-i-docstring-jako-kontrakt) |
| Kontrakt funkcji | Ustalenie dopuszczonych argumentów, znaczenia wyniku, zachowania przy błędzie i skutków ubocznych. [Moduł 2 — walidacja](../modules/module-02-functions-and-tools/module.md#10-walidacja-wyjątki-i-przewidywalne-błędy) |
| Guard clause | Warunek na początku funkcji z wczesnym wyjściem, gdy dalsze przetwarzanie nie powinno się odbyć. [Moduł 2 — walidacja](../modules/module-02-functions-and-tools/module.md#10-walidacja-wyjątki-i-przewidywalne-błędy) |
| Funkcja czysta | Dla tych samych argumentów zwraca ten sam wynik i nie zmienia obserwowalnego stanu poza funkcją. [Moduł 2 — funkcje czyste](../modules/module-02-functions-and-tools/module.md#11-funkcje-czyste-skutki-uboczne-i-komponowanie) |
| Skutek uboczny | Obserwowalna zmiana poza obliczanym wynikiem funkcji, np. zapis pliku, logowanie lub mutacja argumentu. [Moduł 2 — funkcje czyste](../modules/module-02-functions-and-tools/module.md#11-funkcje-czyste-skutki-uboczne-i-komponowanie) |
| Wyjątek | Obiekt sygnalizujący przerwanie normalnego przebiegu operacji. Można go zgłosić przez `raise` i obsłużyć w `except`. [Moduł 2 — walidacja](../modules/module-02-functions-and-tools/module.md#10-walidacja-wyjątki-i-przewidywalne-błędy) |

## ADK i dalsze moduły

| Pojęcie | Znaczenie i materiał |
|---|---|
| Tool | Konkretna operacja udostępniona agentowi, np. wyszukiwanie danych. Zdefiniowany interfejs umożliwia modelowi zaproponowanie jej wywołania, a backend wykonuje operację. [Moduł 2 — przykład](../modules/module-02-functions-and-tools/module.md#przykład-praktyczny-w-kontekście-adk) |
| Function Tool | Mechanizm ADK, który udostępnia funkcję jako narzędzie z opisem i schematem parametrów dla modelu. Jawny podpis i docstring są istotne przy budowie opisu. [Moduł 2 — kontrakt](../modules/module-02-functions-and-tools/module.md#9-podpis-typy-i-docstring-jako-kontrakt) |
| Agent | Element aplikacji, który w kontekście zadania używa modelu lub ustalonej logiki do pracy z wejściem, stanem i narzędziami. Rozwinięcie w module 6. |
| Context | Informacje dostępne dla danego wykonania, np. bieżące zapytanie, stan i parametry narzędzia. Rozwinięcie w module 6. |
| Workflow | Uporządkowana sekwencja lub sieć kroków ze zdefiniowanym przepływem danych i warunkami zakończenia. Rozwinięcie w module 7. |
| Dataclass | Mechanizm Pythona ułatwiający definiowanie klas przechowujących dane i generowanie standardowych metod. Rozwinięcie w module 3. |
| Coroutine | Obiekt wykonywany w asynchronicznym przepływie; wywołanie funkcji `async def` może utworzyć coroutine, której wykonanie koordynuje event loop i `await`. Rozwinięcie w module 5. |

Zakres kolejnych pojęć znajduje się w [planie nauki](learning_plan.md).
