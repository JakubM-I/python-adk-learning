# Ćwiczenia — Funkcje i tools mindset

## Ćwiczenia rozgrzewkowe

### Ćwiczenie 1: Funkcja zwracająca wynik
Cel: odróżnić definicję, wywołanie, `return` i `print`.

Opis:
Napisz funkcję `normalize_query(query: str) -> str` zwracającą tekst bez spacji na brzegach i małymi literami. Przypisz rezultat wywołania do zmiennej, a dopiero później go wyświetl. Zrób również kopię funkcji, w której używasz wyłącznie `print` zamiast `return`, i porównaj zwracane wartości.

Ograniczenia / wskazówki:
- użyj metod tekstowych z modułu 1;
- wykonaj wywołania z tekstem `"  Python ADK  "` oraz pustym tekstem.

Oczekiwany efekt:
Pierwsza funkcja zwraca odpowiednio `"python adk"` i `""`. Druga wyświetla tekst, a jej wynik to `None`.

### Ćwiczenie 2: Parametry z wartościami domyślnymi
Cel: przećwiczyć argumenty wymagane, nazwane i domyślne.

Opis:
Utwórz funkcję `build_search_request(query: str, limit: int = 5, language: str = "pl") -> dict`. Ma zwracać słownik z tymi trzema polami. Pokaż wywołania z samą frazą, zmienionym limitem oraz angielskim językiem bez jawnego podania limitu.

Ograniczenia / wskazówki:
- w co najmniej jednym wywołaniu zastosuj argumenty nazwane w innej kolejności niż w definicji;
- sprawdź zachowanie przy braku obowiązkowego parametru.

Oczekiwany efekt:
Dla `build_search_request("ADK", language="en")` wynik ma limit 5, język en i frazę ADK. Brak `query` powoduje `TypeError`.

### Ćwiczenie 3: Jawne opcje konfiguracji
Cel: stosować keyword-only i odczytywać rodzaje parametrów.

Opis:
Zaprojektuj funkcję `build_export_request(path: str, *, overwrite: bool = False, format: str = "json") -> dict`. Powinna jedynie zwracać dane, bez zapisywania pliku. Zademonstruj poprawne wywołanie i niepoprawne wywołanie przekazujące flagę pozycyjnie.

Ograniczenia / wskazówki:
- nie dodawaj zapisu na dysk;
- wyjaśnij, jakie informacje czytelnik widzi w wywołaniu z `overwrite=True`.

Oczekiwany efekt:
Wywołanie z `"report.json"` i domyślnymi opcjami zwraca konfigurację bez nadpisywania. `build_export_request("report.json", True)` zgłasza `TypeError`.

### Ćwiczenie 4: Rozpakowanie argumentów
Cel: ćwiczyć rozpakowanie listy oraz słownika przy wywołaniu.

Opis:
Utwórz funkcję `query_request(query: str, limit: int) -> dict`. Następnie wywołaj ją dwukrotnie z listą `["ADK", 3]` i słownikiem `{"query": "ADK", "limit": 3}` bez osobnego pobierania elementów.

Ograniczenia / wskazówki:
- wykorzystaj `*` i `**` podczas wywołania;
- sprawdź również, co się wydarzy przy dodaniu klucza `"unknown"` do słownika.

Oczekiwany efekt:
Dwa poprawne wywołania zwracają ten sam słownik. Dodatkowy nieobsługiwany klucz wywołuje `TypeError`.

## Ćwiczenia średnie

### Ćwiczenie 5: Elastyczne zbieranie argumentów
Cel: zrozumieć postać danych w `*args` i `**kwargs`.

Opis:
Napisz funkcję `collect_steps(*steps: str, **metadata) -> dict`, która zwraca słownik z listą oczyszczonych kroków (bez pustych stringów i z usuniętymi spacjami na brzegach) oraz przekazanymi metadanymi. Przykładowe wywołanie to `collect_steps(" search ", "", "report", owner="agent", priority=2)`.

Ograniczenia / wskazówki:
- nie modyfikuj wejściowych danych;
- w komentarzu lub krótkim opisie nazwij typ otrzymywanych `steps` i `metadata`;
- wyjaśnij, kiedy zmieniłbyś zmienną sygnaturę na konkretne parametry.
- zaproponuj jawny podpis publicznego narzędzia ADK odpowiadającego tej operacji (zmienne argumenty nie pojawią się w schemacie dla modelu).

Oczekiwany efekt:
`{"steps": ["search", "report"], "metadata": {"owner": "agent", "priority": 2}}`.

### Ćwiczenie 6: Mutowalna wartość domyślna
Cel: umieć rozpoznać i naprawić współdzielony stan funkcji.

Opis:
Zacznij od kodu:

```python
def add_message(message, history=[]):
    history.append(message)
    return history
```

Wywołaj funkcję dwa razy bez argumentu `history`, z różnymi wiadomościami. Napraw funkcję tak, by każde wywołanie bez historii dostało nową listę. Jeśli jawnie podano historię, nowy wynik ma zawierać poprzednie wiadomości i nową, ale wejściowa lista ma pozostać bez zmian.

Ograniczenia / wskazówki:
- użyj domyślnego `None`;
- sprawdź zarówno dwa niezależne wywołania, jak i wywołanie z podaną listą.

Oczekiwany efekt:
`add_message("A")` zwraca `["A"]`, kolejne `add_message("B")` zwraca `["B"]`. Dla `old = ["start"]` nowy wynik ma dwa elementy, a `old` wciąż jeden.

### Ćwiczenie 7: Zasięg i kontrola mutacji
Cel: rozróżnić lokalne przypisanie, mutację przekazanego obiektu i wartości globalne.

Opis:
Uzupełnij własne obserwacje dla kodu:

```python
count = 5
items = ["search"]


def modify(count, items):
    count += 1
    items.append("review")
    return count


result = modify(count, items)
```

Przewidź `result`, globalne `count` oraz `items`. Następnie napisz wersję zwracającą oba nowe wyniki bez mutowania listy.

Ograniczenia / wskazówki:
- najpierw odpowiedz bez uruchamiania kodu;
- sprawdź wynik po uruchomieniu;
- jako zwracany typ możesz zastosować tuple.

Oczekiwany efekt:
`result == 6`, globalne `count == 5`, lista zawiera dwa elementy. W poprawionej wersji wejściowa lista pozostaje jednoelementowa, a nowa ma dwa elementy.

### Ćwiczenie 8: Callback do sortowania
Cel: przekazać funkcję jako argument innej funkcji.

Opis:
Masz trzy słowniki z czasami operacji:

```python
runs = [
    {"name": "search", "ms": 120},
    {"name": "review", "ms": 40},
    {"name": "export", "ms": 90},
]
```

Posortuj je rosnąco po `ms`, korzystając z nowej listy. Zrób to dwukrotnie, raz z osobną funkcją `def` i raz z wyrażeniem `lambda`.

Ograniczenia / wskazówki:
- przekaż funkcję jako `key` do `sorted`;
- sprawdź, czy kolejność wejścia nie została zmieniona.

Oczekiwany efekt:
Oba rozwiązania zwracają rekordy w kolejności review, export, search. Oryginał zachowuje kolejność.

### Ćwiczenie 9: Fabryka funkcji
Cel: przećwiczyć domknięcie i funkcję zwracaną z innej funkcji.

Opis:
Napisz funkcję `make_threshold(min_score: int)`, która zwróci inną funkcję. Ta druga przyjmuje wynik liczbowy i zwraca wartość logiczną informującą, czy osiągnął on zadaną wartość progową. Utwórz dwie funkcje z progami 5 i 10, przetestuj je na wartościach 4, 7 oraz 12.

Ograniczenia / wskazówki:
- funkcja wewnętrzna może używać parametru funkcji zewnętrznej;
- nie zapisuj progu w zmiennej globalnej.

Oczekiwany efekt:
Dla progu 5 wyniki to `False, True, True`. Dla progu 10 to `False, False, True`. Wyjaśnij, jak obie funkcje pamiętają własne wartości progowe.

### Ćwiczenie 10: Dekorator rejestrujący wykonanie
Cel: opakować funkcję bez utraty zwracanej wartości i informacji o jej podpisie.

Opis:
Napisz dekorator `trace_call`, który wypisze nazwę funkcji przed jej wykonaniem, wywoła funkcję z wszystkimi argumentami i zwróci wynik. Użyj go na funkcji `multiply(a: int, b: int = 2) -> int` z docstringiem.

Ograniczenia / wskazówki:
- użyj `functools.wraps`;
- sprawdź zwykłe i nazwane argumenty;
- porównaj nazwę, docstring i rezultat dekorowanej funkcji.

Oczekiwany efekt:
Wywołania `multiply(3)` oraz `multiply(a=3, b=4)` wypisują nazwę funkcji, zwracają odpowiednio 6 i 12. Nazwa pozostaje `multiply`, a docstring pozostaje dostępny.

## Ćwiczenia praktyczne

### Ćwiczenie 11: Walidacja parametrów narzędzia
Cel: rozróżnić poprawne argumenty, zły typ oraz wartości spoza zakresu.

Opis:
Zaimplementuj funkcję `validate_limit(limit: int, maximum: int = 20) -> int`, która przyjmuje limit jako liczbę całkowitą i dodatnie maksimum. Jeżeli parametr nie ma właściwego typu (w tym bool), zgłoś `TypeError`. Jeżeli limit wychodzi poza zakres od 1 do maksimum lub maksimum jest mniejsze niż 1, zgłoś `ValueError`.

Ograniczenia / wskazówki:
- typy sprawdź za pomocą `isinstance`;
- przetestuj wszystkie podane przypadki, przechwytując oczekiwane wyjątki;
- opisz zachowanie funkcji przez krótki docstring.

Oczekiwany efekt:
`validate_limit(4)` zwraca 4, `validate_limit(0)` i `validate_limit(21)` zgłaszają `ValueError`, a `validate_limit("4")` i `validate_limit(True)` zgłaszają `TypeError`.

### Ćwiczenie 12: Narzędzie rekomendujące wyniki
Cel: przygotować jasny interfejs funkcji, skomponować pomocniki i zbudować przewidywalny wynik.

Opis:
Utwórz funkcję `recommend_tools(query: str, limit: int = 3) -> dict`, która filtruje lokalny katalog nazw `["search_documents", "search_web", "summarize", "save_report"]`. Wyszukiwanie ignoruje wielkość liter, ogranicza wynik do `limit` i zwraca dodatkowo liczbę wszystkich dopasowań. Zapytanie przyjmuje dowolną niepustą frazę tekstową po `strip()`, również jednoznakową, ponieważ wyszukujemy nazwy techniczne. Niepoprawny typ, puste zapytanie lub niepoprawny limit ma dawać słownik ze statusem `error` i komunikatem. Limit musi być liczbą całkowitą, od 1 do 20, z wykluczeniem bool.

Użyj pól `status`, `results`, `total` dla poprawnego wyniku, a `status` i `message` dla błędu.

Ograniczenia / wskazówki:
- wydziel co najmniej jedną sensowną funkcję pomocniczą;
- użyj jawnej sygnatury i docstringa opisującego kontrakt wejścia i wyjścia;
- sprawdź przypadek poprawny, pusty wynik, wartość graniczną i niepoprawne dane.

Oczekiwany efekt:
- `recommend_tools(" SEARCH ", 1)` → `{"status": "ok", "results": ["search_documents"], "total": 2}`.
- `recommend_tools("unknown")` → `{"status": "ok", "results": [], "total": 0}`.
- `recommend_tools("", 3)` i `recommend_tools("search", 0)` zwracają status `error` z komunikatem.
- `recommend_tools("w")` → `{"status": "ok", "results": ["search_web"], "total": 1}`.

### Ćwiczenie 13: Strumień zdarzeń
Cel: stworzyć zwykły generator oraz konsumować go stopniowo.

Opis:
Napisz funkcję generatorową `generate_results(names: list[str])`, która dla każdej nazwy zwraca przez `yield` osobny słownik `{"name": nazwa, "status": "ok"}`. Utwórz generator dla `['search', 'review', 'save']`, pobierz pierwszy element przez `next`, a pozostałe za pomocą listy. Spróbuj utworzyć listę z tego generatora ponownie.

Ograniczenia / wskazówki:
- użyj `yield` zamiast tworzenia listy w środku funkcji;
- sprawdź, czym różni się ponowne wywołanie funkcji od ponownego użycia jej generatora.

Oczekiwany efekt:
Pierwszy element to `{"name": "search", "status": "ok"}`. Pozostałe rekordy mają nazwy `review` i `save`. Drugie `list(generator)` zwraca `[]`. Nowe wywołanie generatora zwróci wszystkie trzy rekordy.

### Ćwiczenie 14: Od podpisu funkcji do opisu narzędzia
Cel: utrwalić introspekcję, metadane parametrów i rozróżnienie wymaganego pola od opcjonalnego.

Opis:
Masz funkcję `def search(query: str, limit: int = 5, *args, **kwargs): ...`. Za pomocą `inspect.signature` odczytaj wszystkie nazwy i rodzaje parametrów. Przygotuj opis do wykorzystania przez model z polami `properties` i `required`, przeznaczony dla jawnych nazwanych parametrów. Następnie dodaj argument flagi nazwanej `cached: bool = True` (po `*args`, przed `**kwargs`) i powtórz odczyt.

Ograniczenia / wskazówki:
- użyj `inspect.Parameter` i słownika prostych typów;
- w opisie publicznym pomijaj argumenty zmienne;
- sprawdzaj brak wartości domyślnej przy użyciu `Parameter.empty`.

Oczekiwany efekt:
Introspekcja pokazuje `query`, `limit`, `args`, `kwargs`. Opis narzędzia zawiera tylko `query` i `limit`, a lista wymaganych to `["query"]`. Po dodaniu `cached` pole pojawia się w `properties` jako `boolean`, ale pozostaje opcjonalne.

## Pytanie sprawdzające

Wybierz funkcję z ćwiczeń, którą udostępniłbyś agentowi. Jakie informacje o funkcji powinny być widoczne w sygnaturze i docstringu, aby model mógł ją poprawnie wywołać?
