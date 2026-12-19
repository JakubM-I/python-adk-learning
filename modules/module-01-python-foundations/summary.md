# Podsumowanie — Python foundations for JS developer

## Najważniejsze pojęcia

- Wcięcia w Pythonie definiują strukturę kodu.
- `list`, `tuple`, `dict`, `set` to podstawowe kolekcje do pracy z danymi.
- Mutowalność ma realny wpływ na stabilność kodu narzędzi.
- Comprehensions przyspieszają transformacje, ale wymagają umiaru.
- Importy i podział kodu na moduły ułatwiają rozwój i testowanie.

## Ściąga do pracy z kodem

| Potrzeba | Konstrukcja |
|---|---|
| Przejście po elementach listy | `for item in items` |
| Indeks i element | `enumerate(items)` |
| Pobranie pola opcjonalnego | `data.get("key", default)` |
| Sprawdzenie obecności klucza | `"key" in data` |
| Rozpoznanie jawnego braku wartości | `value is None` |
| Przefiltrowana lista | `[x for x in items if x]` |
| Nowa posortowana lista | `sorted(items)` |
| Unikalne elementy z kolejnością pierwszego wystąpienia | `list(dict.fromkeys(items))` |
| Płytka kopia listy lub słownika | `items.copy()` |
| Niezależna kopia typowej zagnieżdżonej struktury | `deepcopy(items)` z modułu `copy` |
| Uruchomienie pliku | `python3 main.py` |
| Wybór wartości na podstawie warunku | `x if condition else y` |
| Praca do spełnienia warunku | `while attempt < 3:` |
| Odczyt lub zapis tekstu JSON | `json.loads(raw)`, `json.dumps(data)` |
| Czytelne formatowanie liczby / debug | `f"{score:.2f}"`, `f"{limit=}"` |

## Checklista
- [ ] Rozumiem intuicję
- [ ] Potrafię wyjaśnić temat własnymi słowami
- [ ] Potrafię napisać prosty przykład
- [ ] Rozumiem typowe pułapki
- [ ] Widzę związek z ADK
- [ ] Potrafię znormalizować payload bez mutowania wejścia
- [ ] Potrafię użyć comprehension i ocenić, czy jest czytelna
- [ ] Rozróżniam `None`, brak klucza i puste wartości
- [ ] Potrafię wyjaśnić działanie pętli na listach i słownikach
- [ ] Wybieram pasującą kolekcję ze względu na kolejność, unikalność i mutowalność
- [ ] Potrafię przewidzieć rezultat kopii płytkiej zagnieżdżonego obiektu
- [ ] Umiem rozbić skrypt na dwa pliki i poprawnie wykonać import
- [ ] Potrafię bezpiecznie odczytać zagnieżdżone dane z JSON-u i zapisać rezultat
- [ ] Rozumiem warunek zakończenia pętli `while` i działanie `try/except/else/finally`

## Do powtórki

- Różnica: przypisanie referencji vs kopia (`copy`, `deepcopy` kiedy potrzebne).
- Bezpieczne pobieranie danych ze słownika (`get`, wartości domyślne).
- Konwersja i walidacja danych wejściowych (`str`, `int`, zakresy).

## Najczęstsze błędy

- Mutowalne argumenty domyślne.
- Nadmiernie złożone jednowierszowce.
- Zbyt późne walidowanie danych wejściowych.
- Przypadkowe nadpisywanie nazw modułów.

## Most do następnego modułu

W module 2 przechodzimy do funkcji w podejściu "tools mindset":
- jak projektować podpis funkcji pod użycie narzędziowe,
- jak pracować z argumentami (`*args`, `**kwargs`),
- jak dokumentować kontrakt funkcji (docstring) i przygotować grunt pod testy.

## Pytanie na start modułu 2

Która z funkcji, które napisałeś(-aś) w module 1, mogłaby już teraz stać się narzędziem agenta i jaki miałaby kontrakt wejścia/wyjścia?
