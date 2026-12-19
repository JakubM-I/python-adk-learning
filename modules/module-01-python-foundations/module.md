# Python foundations for JS developer

## O co chodzi w tym module

Poznasz składnię Pythona i mechanikę pracy z danymi. Zakładam, że znasz programowanie w JavaScript/React, więc pętle, obiekty i funkcje będą Ci znajome. Zwrócimy uwagę na różnice, które mają znaczenie podczas czytania i pisania kodu w Pythonie.

Po przerobieniu modułu powinieneś umieć:

- uruchomić skrypt, czytać wcięcia, warunki i pętle;
- rozpoznawać podstawowe typy, konwertować wartości i bezpiecznie obsługiwać brak danych;
- wybierać między `list`, `tuple`, `dict` i `set`;
- rozumieć tożsamość obiektu, mutację, kopię płytką i głęboką;
- przekształcać oraz filtrować dane za pomocą pętli i comprehensions;
- rozdzielić kod między kilka plików i importować potrzebne funkcje.

Proponowana kolejność nauki:

1. Składnia, uruchamianie, typy i tekst.
2. Warunki, pętle i podstawowe kolekcje.
3. Mutowalność, kopiowanie i comprehensions.
4. Importy, zadania praktyczne i mini-projekt.

Po przerobieniu materiału możesz przechodzić ćwiczenia według trudności w kolejności 1, 2, 7, 8, 3, 4, 9, 10, 5, 11, 12, 6, 13, 14.

Każdy blok można wykonać podczas osobnej sesji. Przykłady są pisane z myślą o Pythonie 3.11 i sprawdzane także na nowszych wersjach. Drobne różnice między wersjami mogą się pojawiać, więc w razie wątpliwości sprawdzaj dokumentację używanego interpretera. Przykłady z instalacją zewnętrznych bibliotek pojawią się w późniejszych modułach.

## Dlaczego ten temat jest ważny w kontekście ADK

Agent często wybiera narzędzie, przekazuje mu argumenty, a kod narzędzia przetwarza je i zwraca wynik. Przed podłączeniem modelu językowego warto umieć samodzielnie przygotować te dane w zwykłym Pythonie.

Wyobraź sobie wyszukiwanie dokumentów. Narzędzie dostaje słownik z zapytaniem, limitem wyników i listą tagów. Być może część pól nie wystąpi, tagi będą się powtarzać, a liczba przyjdzie w postaci tekstu. Całą tę logikę możemy ćwiczyć bez połączenia z modelem.

Umiejętności z tego modułu przydadzą się do normalizacji danych, filtrowania wyników, ochrony wspólnego stanu przed przypadkową mutacją oraz budowania przewidywalnych odpowiedzi narzędzi.

## Build first — krótki przykład kodu na start

Zapisz poniższy kod jako `normalize.py` i uruchom poleceniem `python3 normalize.py`:

```python
from typing import Any


def normalize_request(payload: dict[str, Any]) -> dict[str, Any]:
    raw_tags = payload.get("tags", [])
    tags = [tag.strip().lower() for tag in raw_tags if tag.strip()]

    return {
        "user_id": str(payload.get("user_id", "anonymous")),
        "query": payload.get("query", "").strip(),
        "tags": tags,
    }


incoming = {
    "user_id": 42,
    "query": "  Szukaj dokumentacji ADK  ",
    "tags": [" Docs ", "ADK", "", "Tools"],
}

print(normalize_request(incoming))
# {'user_id': '42', 'query': 'Szukaj dokumentacji ADK', 'tags': ['docs', 'adk', 'tools']}
```

Odczytaj przykład od dołu. `incoming` to odpowiednik prostego obiektu JS. Wywołanie `normalize_request(incoming)` przekazuje ten słownik do funkcji. `get` pozwala pobrać wartość z domyślną wartością na wypadek brakującego klucza. Funkcja `str` zamienia identyfikator na tekst, a `strip` i `lower` oczyszczają stringi.

Zapis w nawiasach kwadratowych tworzy nową listę z tagów spełniających warunek. W dalszej części przełożymy go na zwykłą pętlę. Zapis `dict[str, Any]` to adnotacja typu oznaczająca słownik z tekstowymi kluczami i wartościami różnych typów. Adnotacje czyta programista oraz narzędzia analizujące kod, a pełne typowanie poznamy w module 4.

W tym przykładzie zakładamy, że podane tagi i zapytanie są stringami. W produkcyjnym narzędziu trzeba także ustalić zachowanie przy błędnych typach. Przećwiczymy rozpoznawanie takich przypadków, a rozbudowaną walidację zrobimy w module 4.

<!-- minicheck: payload-missing-keys -->
Mini-check — przewidź wynik przy `{"query": "  ADK  "}` bez kluczy `tags` i `user_id`.

## Intuicja

Program w Pythonie możesz czytać jako serię operacji na obiektach. Nazwy zmiennych wskazują na obiekty, a funkcje przekształcają dane lub wykonują działania. W praktyce często jest to schemat wejście, walidacja, transformacja, wynik.

Pomyśl o obiekcie w JS, który przekazujesz do kilku komponentów. Zmiana wspólnej listy „w miejscu” może zmienić to, co zobaczy inny fragment kodu. Podobnie w Pythonie przypisanie listy do nowej nazwy nie kopiuje jej zawartości. Rozróżnienie między obiektem a nazwą pozwoli zrozumieć wiele pozornie dziwnych zachowań.

Dobry cel na początek to umieć przeczytać mały skrypt i przewidzieć jego wynik przed uruchomieniem. Tak buduje się intuicję potrzebną później przy debugowaniu narzędzi.

## Wyjaśnienie techniczne

### 1. Uruchamianie, składnia i wcięcia

Zapisany w pliku skrypt wykonujesz za pomocą `python3 nazwa.py`. Samo `python3` uruchamia interaktywny interpreter (REPL), gdzie możesz wpisywać pojedyncze wyrażenia. W przykładach korzystamy ze skryptów, ponieważ pozwalają odtworzyć wynik.

W terminalu sprawdź, z jakiego interpretera korzystasz. Na macOS i Linuksie możesz przygotować osobne środowisko do nauki w swoim katalogu roboczym:

```bash
python3 --version
python3 -m venv .venv
source .venv/bin/activate
python --version
```

Pierwsze polecenie powinno pokazać Python 3.11 lub nowszy. `venv` tworzy katalog z osobnym środowiskiem interpretera i instalowanych bibliotek. Aktywacja ustawia je jako domyślne dla bieżącego terminala. Polecenie `deactivate` kończy pracę w tym środowisku. Przykłady z tego modułu używają wyłącznie Pythona i jego standardowej biblioteki, więc nie potrzebujesz jeszcze instalować pakietów zewnętrznych. Gdy zaczniemy je instalować, warto robić to przez `python -m pip` w aktywnym środowisku, aby skorzystać z właściwego interpretera.

```python
is_valid = True

if is_valid:
    result = "ok"
    print("Wejście zaakceptowane")
else:
    result = "error"

print(result)
# Wejście zaakceptowane
# ok
```

Dwukropek rozpoczyna blok, a wcięcie określa należące do niego instrukcje. Standardowo używamy czterech spacji na poziom. Ostatnie `print` ma zerowe wcięcie, więc wykona się niezależnie od wyniku warunku. Błędne wcięcie może zmienić przebieg programu lub wywołać `IndentationError`.

Nazwy w Pythonie tworzymy przez przypisanie, na przykład `result = "ok"`. Nie trzeba deklarować ich słowami `let` lub `const`. Stosujemy konwencję `snake_case` dla zmiennych i funkcji, np. `max_results`. Wielkie litery w `MAX_LIMIT` sygnalizują stałą według konwencji, ale interpreter nadal pozwala przypisać do niej inną wartość.

`#` rozpoczyna komentarz. Instrukcji zwykle nie kończy się średnikiem. Długie wyrażenia można dzielić na wiersze wewnątrz nawiasów.

Kiedy czytasz błąd Pythona, spójrz na końcowy typ wyjątku i jego opis, a następnie na wskazany plik oraz numer linii. `SyntaxError` dotyczy składni, `NameError` oznacza nieznaną nazwę, `TypeError` niepoprawne użycie typu, a `ValueError` nieodpowiednią wartość dla określonej operacji.

<!-- minicheck: indent-last-print -->
Mini-check — co się zmieni, jeśli ostatni `print(result)` przesuniesz o cztery spacje w prawo?

### 2. Podstawowe typy, konwersje i tekst

```python
query = "  Szukaj ADK  "
limit = "5"
enabled = True
missing = None

print(type(query).__name__)  # str
print(type(limit).__name__)  # str
print(int(limit) + 1)       # 6
print(f"Zapytanie: {query.strip()}")
# Zapytanie: Szukaj ADK
print(enabled, missing)     # True None
```

Najczęściej spotkasz te typy:

| Typ | Przykład | Znaczenie |
|---|---|---|
| `str` | `"agent"` | Tekst Unicode |
| `int` | `5` | Liczba całkowita |
| `float` | `0.75` | Liczba zmiennoprzecinkowa |
| `bool` | `True`, `False` | Wartość logiczna |
| `NoneType` | `None` | Jawny brak wartości |

Python jest dynamicznie typowany. Obiekt posiada typ, a nazwa może zacząć wskazywać na inny obiekt. `type(x)` pozwala sprawdzić konkretny typ, natomiast `isinstance(x, str)` sprawdza, czy obiekt należy do danego typu (również przez dziedziczenie).

W Pythonie `"5" + 1` powoduje `TypeError`. Jeśli wejście pochodzi z JSON albo formularza, świadomie zdecyduj, czy zamieniasz tekst na liczbę. `int("5")` działa, a `int("5.5")` i `int("abc")` zgłaszają `ValueError`. Konwersja `int(5.9)` odrzuca część ułamkową, więc nie nadaje się do walidacji danych, jeżeli ułamek ma być odrzucony. Operator `/` wykonuje dzielenie dające wynik zmiennoprzecinkowy, a `//` dzielenie z zaokrągleniem w dół.

Python ma szczególną regułę, zgodnie z którą `bool` jest podtypem `int`. Dlatego `isinstance(True, int)` daje `True`, a `int(True)` daje 1. Przy walidacji liczby wyników w narzędziu warto jawnie odrzucić flagę logiczną. Przykładowy przebieg dla liczby podanej jako tekst wygląda tak:

```python
for value in ["5", "abc", True, 2.5]:
    if isinstance(value, bool) or not isinstance(value, (str, int)):
        print("Niepoprawny typ")
        continue

    try:
        number = int(value)
    except ValueError:
        print("Niepoprawna liczba")
    else:
        print(number)
# 5
# Niepoprawna liczba
# Niepoprawny typ
# Niepoprawny typ
```

`try` wykonuje operację, która może zgłosić wyjątek. `except ValueError` pozwala zareagować na błąd konwersji, a blok `else` wykona się, jeżeli blok `try` zakończy się normalnie. Blok `finally` wykonuje się zarówno przy sukcesie, jak i przy błędzie, także przy powrocie z funkcji. Przydaje się do sprzątania zasobów.

```python
try:
    value = int("abc")
except ValueError:
    print("Niepoprawna liczba")
else:
    print(value)
finally:
    print("Próba zakończona")
# Niepoprawna liczba
# Próba zakończona
```

Gdy zmienisz wejście na `"5"`, zobaczysz najpierw `5`, a potem komunikat końcowy. Mechanizm wyjątków rozwiniemy w modułach 2 i 4.

**Liczby ujemne, modulo i precyzja.** Dzielenie `//` zaokrągla wynik w dół, także dla wartości ujemnych. Operator `%` w Pythonie jest z nim zgodny: dla liczb całkowitych i niezerowego dzielnika zachodzi `a == (a // b) * b + a % b`. Reszta ma znak dzielnika (albo jest zerem).

```python
print(-7 // 2, -7 % 2)  # -4 1
print(int(-7 / 2))      # -3
print(0.1 + 0.2)        # 0.30000000000000004
print(round(2.5), round(3.5))  # 2 4
```

W JS `Math.trunc(-7 / 2)` daje `-3`, a `-7 % 2` daje `-1`. Liczby `float` podobnie jak JavaScript Number przechowują przybliżone wartości binarne. `round()` przy dokładnie połówkowym wyniku wybiera parzystą wartość (np. 2,5 → 2). Dla porównań przybliżonych przydatne jest `math.isclose`, a przy obliczeniach dziesiętnych wymagających określonej precyzji moduł `decimal`.

Najczęściej potrzebne operacje na tekście:

```python
raw = "  ADK Tools  "
clean = raw.strip().lower()
print(clean)               # adk tools
print(clean.split())       # ['adk', 'tools']
print("-".join(clean.split()))  # adk-tools
print(len(clean))          # 9
print(raw)                 # oryginał zachowuje spacje i wielkie litery
```

- `strip()` usuwa białe znaki na brzegach tekstu, zachowując znaki wewnątrz.
- `lower()` zwraca tekst z małymi literami.
- `split()` bez argumentu rozdziela tekst według białych znaków.
- `"separator".join(lista)` łączy elementy tekstowe separatorem.
- F-string, np. `f"Limit: {limit}"`, pozwala umieścić wynik wyrażenia w tekście. Jest podobny do template literals w JS.

String jest niemutowalny. Metody takie jak `strip()` zwracają wartość, której trzeba użyć lub przypisać. Wywołanie samego `raw.strip()` nie zmieni obiektu wskazywanego przez `raw`.

```python
text = "ADK,Python,tools"
print(text.startswith("ADK"))   # True
print(text.endswith("tools"))   # True
print("Python" in text)         # True
print(text.replace(",", " "))   # ADK Python tools
print(text.split(","))          # ['ADK', 'Python', 'tools']

score = 0.876
name = " ADK "
limit = 5
print(f"{score:.2f}")  # 0.88
print(f"{name!r}")     # ' ADK '
print(f"{limit=}")    # limit=5
```

`startswith` i `endswith` sprawdzają początek oraz koniec tekstu, `in` sprawdza wystąpienie podciągu, a `replace` tworzy tekst z podstawieniami. `split(",")` rozdziela według jawnego separatora i może pozostawić puste elementy. W f-stringu `.2f` formatuje do dwóch miejsc dziesiętnych, `!r` pokazuje reprezentację obiektu (widać np. spacje w stringu), a `=` po nazwie lub wyrażeniu wypisuje również jego zapis. Formatowanie służy do prezentacji, a nie zmiany wartości źródłowej.

<!-- minicheck: str-none-and-spaces -->
Mini-check — jaka jest różnica między `str(None)` a `None`? Czy pusty string i string zawierający jedną spację mają tę samą długość?

### 3. Warunki, brak danych i pętle

```python
raw_query = "   "
limit = 0

if not raw_query.strip():
    print("Puste zapytanie")

if limit < 1:
    limit = 1
elif limit > 20:
    limit = 20

print(limit)  # 1
```

Python używa `if`, `elif` oraz `else`. Operatory logiczne to `and`, `or`, `not`. `==` porównuje wartości, `!=` sprawdza ich nierówność. Możesz także zapisać `1 <= limit <= 20`, co sprawdzi oba ograniczenia bez powtarzania nazwy.

Jeżeli warunek jedynie wybiera jedną z dwóch wartości, przydatne jest wyrażenie warunkowe `x if cond else y`.

```python
query = "ADK"
status = "ok" if query.strip() else "error"
print(status)  # ok
```

Python najpierw sprawdza warunek, po czym oblicza wyłącznie wybrane wyrażenie. Odpowiada to `cond ? x : y` w JS. Przy wielu instrukcjach albo złożonych warunkach klasyczny blok `if/else` jest czytelniejszy.

W warunkach Python traktuje `None`, `False`, liczbową wartość zero i puste kolekcje lub tekst jako fałsz. Wszystkie niepuste stringi, także `"False"` i `"0"`, są prawdziwe.

```python
for value in [None, 0, "", [], "0", "False"]:
    print(repr(value), bool(value))
# None False
# 0 False
# '' False
# [] False
# '0' True
# 'False' True
```

`repr` pokazuje reprezentację wartości z wyróżnionym tekstem. Pusta lista jest w Pythonie fałszywa, a w JS `Boolean([])` jest prawdziwe. To ważne przy przenoszeniu logiki.

`x or fallback` wybiera pierwszą prawdziwą wartość lub wartość zastępczą. Przy `limit = 0` może to zgubić celowo podane zero. Jeżeli chcesz wykryć tylko jawny brak wartości, użyj `x is None`. Jeżeli chcesz odróżnić brak klucza słownika od wartości `None`, sprawdź obecność klucza.

Pythonowa pętla `for` przechodzi po elementach iterowalnego obiektu, podobnie do `for...of` w JS. `enumerate` daje jednocześnie indeks i element, `range(n)` generuje kolejne liczby od zera do `n-1`.

```python
tags = ["AI", "", "ADK"]
for index, tag in enumerate(tags, start=1):
    if not tag:
        continue
    print(index, tag.lower())
# 1 ai
# 3 adk

for attempt in range(1, 4):
    print(f"Próba {attempt}")
    if attempt == 2:
        break
# Próba 1
# Próba 2
```

`continue` przechodzi do następnego obrotu pętli, `break` kończy bieżącą pętlę. Gdy liczba iteracji zależy od warunku, możesz użyć `while`, np. ponawiać operację do wyczerpania limitu prób. Pamiętaj zmieniać stan, od którego warunek zależy, aby uniknąć nieskończonej pętli.

```python
attempt = 0
success = False
while attempt < 3 and not success:
    attempt += 1
    print(f"Próba {attempt}")
    success = attempt == 2  # symulowane powodzenie drugiej próby
print(success)
# Próba 1
# Próba 2
# True
```

W każdej iteracji warunek jest ponownie sprawdzany. Po udanej próbie pętla kończy się, a limit 3 chroni przed niekończącym się powtarzaniem. W przypadku rzeczywistych żądań ponowienie wymaga również określenia, czy dana operacja może być powtórzona bez dodatkowych skutków ubocznych.

<!-- minicheck: range-and-bool -->
Mini-check — jaki będzie wynik `list(range(2, 5))`? Czym różnią się wyniki `bool([])` oraz `bool([0])`?

### 4. Listy i tuple — dane uporządkowane

Lista przechowuje elementy w kolejności, może zawierać duplikaty i pozwala zmieniać zawartość. Pasuje do serii wiadomości, listy wyników i kroków workflow.

```python
tools = ["search", "summarize", "export"]
print(tools[0])       # search
print(tools[-1])      # export
print(tools[1:])      # ['summarize', 'export']
tools.append("log")
tools[1] = "review"
removed = tools.pop()
print(removed)        # log
print(tools)          # ['search', 'review', 'export']
```

Indeksy zaczynają się od zera. Indeksy ujemne liczą od końca. Slice `tools[start:stop]` zawiera elementy od `start` do miejsca poprzedzającego `stop`. Pominięta granica oznacza początek lub koniec. Slice listy tworzy płytką kopię wybranego obszaru. Bezpośredni dostęp poza zakresem zgłasza `IndexError`, podczas gdy slice może zwrócić krótszą lub pustą listę.

| Operacja na liście | Zachowanie |
|---|---|
| `append(x)` | Dodaje jeden element |
| `extend(items)` | Dodaje kolejne elementy z podanej kolekcji |
| `pop()` | Usuwa i zwraca ostatni element |
| `remove(x)` | Usuwa pierwsze wystąpienie wartości |
| `sort()` | Sortuje istniejącą listę na miejscu |
| `sorted(items)` | Tworzy nową posortowaną listę |

```python
original = [3, 1, 2]
ordered = sorted(original)
print(original, ordered)  # [3, 1, 2] [1, 2, 3]
original.sort()
print(original)           # [1, 2, 3]
```

Większość metod modyfikujących listę w miejscu zwraca `None`. Zapis `original = original.sort()` spowodowałby utratę nazwy wskazującej na listę.

Gdy sortujesz rekordy (słowniki), możesz wskazać funkcję `key`, która zwraca wartość do porównania. Na przykład `sorted(records, key=lambda record: record["ms"])` sortuje po czasie `ms`. Funkcję `lambda` i przekazywanie funkcji jako argumentów poznasz w module 2.

Tuple (krotka) przechowuje uporządkowane elementy jak lista, lecz nie można przypisać jej nowego elementu pod indeksem, dopisać elementów albo zmienić jej długości. Przykładem jest para danych używana wewnątrz funkcji.

```python
result = ("search", 5)
name, count = result
one_item = ("search",)
print(name, count)          # search 5
print(type(one_item).__name__)  # tuple
```

Rozpakowanie (unpacking) pozwala przypisać elementy do osobnych nazw. Jednoelementowa krotka potrzebuje przecinka. `("search")` jest zwykłym stringiem w nawiasach.

Krotka może zawierać mutowalny obiekt, np. listę. Sama krotka ma ustalone elementy, ale lista zawarta w niej wciąż może zmieniać wnętrze.

<!-- minicheck: sorted-vs-sort-slice -->
Mini-check — kiedy w kodzie narzędzia wybrałbyś `sorted()`, a kiedy `.sort()`? Jak odczytasz drugi i trzeci element listy przez slice?

### 5. Słowniki (dict) — dane nazwane kluczami

Słownik przypomina obiekt lub `Map` z JS. Zawiera pary klucz-wartość. Każdy klucz jest unikalny, a wartości mogą być dowolnymi obiektami. Python zachowuje kolejność wstawiania kluczy.

```python
payload = {"query": "ADK", "limit": 0, "source": None}

print(payload["query"])               # ADK
print(payload.get("tags", []))        # []
print(payload.get("limit", 5))        # 0
print(payload.get("source", "api"))   # None
print("tags" in payload)              # False

payload["limit"] = 10
for key, value in payload.items():
    print(key, value)
# query ADK
# limit 10
# source None
```

Bezpośredni dostęp `payload["query"]` zgłasza `KeyError`, gdy klucz nie istnieje. Jest dobry dla pól wymaganych, jeśli wywołujący ma zagwarantować ich obecność. `get(key, default)` zwraca podaną wartość domyślną wyłącznie przy braku klucza. Jeżeli klucz istnieje i zawiera `None`, `get` zwróci `None`. Operator `in` dla słownika sprawdza klucze.

**Zagnieżdżone dane.** Przy opcjonalnych polach odpowiedzi API sprawdź, czy kolejny poziom rzeczywiście jest słownikiem.

```python
for data in [{"meta": {"source": "api"}}, {}, {"meta": None}]:
    meta = data.get("meta")
    source = meta.get("source", "unknown") if isinstance(meta, dict) else "unknown"
    print(source)
# api
# unknown
# unknown
```

Krótszy zapis `data.get("meta", {}).get("source")` zadziała przy nieistniejącym kluczu `meta`, ale wywoła `AttributeError`, gdy `meta` istnieje i ma wartość `None` albo inny typ bez metody `get`. Python nie ma składni `?.` z JS. Jawne sprawdzenie typu zapewnia przewidywalne zachowanie.

`setdefault(key, default)` zwraca istniejącą wartość albo zapisuje i zwraca domyślną. W przeciwieństwie do `get` może zmodyfikować słownik.

```python
data = {}
print(data.get("tags", []))   # []
print(data)                   # {}
data.setdefault("tags", []).append("adk")
print(data)                   # {'tags': ['adk']}
```

Pętla `for key in payload` również iteruje po kluczach. `payload.values()` udostępnia wartości, `payload.items()` pary (klucz, wartość). W praktyce można je rozpakować od razu do dwóch nazw.

Możesz tworzyć nowe słowniki na podstawie innych, korzystając z rozpakowania:

```python
defaults = {"limit": 5, "source": "web"}
user_config = {"limit": 10}
merged = {**defaults, **user_config}
print(merged)    # {'limit': 10, 'source': 'web'}
print(defaults)  # {'limit': 5, 'source': 'web'}
```

Przy kolizji kluczy późniejsze wartości wygrywają. To odpowiednik `{ ...defaults, ...userConfig }` w JS. Nowy słownik nadal może współdzielić zagnieżdżone obiekty z wejściem.

Klucze muszą być hashowalne, czyli mieć stabilny hash zgodny z regułami równości. Typowe klucze to stringi, liczby i krotki zawierające hashowalne elementy. Lista jako klucz powoduje `TypeError`. W danych JSON używaj tekstowych kluczy.

Biblioteka standardowa zawiera wyspecjalizowane słowniki `Counter` do zliczania i `defaultdict` do grupowania danych. Przy każdym nowym kluczu `defaultdict(list)` automatycznie tworzy niezależną listę.

```python
from collections import Counter, defaultdict

print(dict(Counter(["ai", "adk", "ai"])))  # {'ai': 2, 'adk': 1}
by_status = defaultdict(list)
for name, status in [("search", "ok"), ("save", "error"), ("review", "ok")]:
    by_status[status].append(name)
print(dict(by_status))  # {'ok': ['search', 'review'], 'error': ['save']}
```

<!-- minicheck: get-limit-none -->
Mini-check — dla `{"limit": None}` przewidź wyniki `payload.get("limit", 5)` oraz `"limit" in payload`.

### 6. Zbiory (set) — unikalność i przynależność

Zbiory przechowują unikalne, hashowalne elementy. Nadają się do deduplikacji, sprawdzania dopuszczonych wartości i porównywania zbiorów danych.

```python
requested = {"search", "review", "export"}
allowed = {"search", "review"}

print(sorted(requested & allowed))  # ['review', 'search']
print(sorted(requested - allowed))  # ['export']
print("review" in allowed)          # True

tags = ["ai", "adk", "ai"]
print(sorted(set(tags)))            # ['adk', 'ai']
```

`a & b` tworzy część wspólną, `a | b` sumę, `a - b` różnicę. Operacje przynależności są zazwyczaj szybkie dzięki hashowaniu, także dla dużych zbiorów. Zbiór nie zapewnia kolejności elementów, więc do stabilnego wyniku użyj `sorted`, jeśli kolejność alfabetyczna jest właściwa.

Sprawdzenie `x in list` wymaga w najgorszym przypadku przejrzenia wszystkich elementów, stąd koszt O(n). Dla `set` i kluczy `dict` takich jak stringi koszt jest średnio stały względem liczby elementów, zwykle O(1). Zbiór jest więc naturalny do wielokrotnego sprawdzania przynależności, choć utworzenie go również kosztuje czas i pamięć.

Pusty zbiór tworzysz jako `set()`, ponieważ `{}` jest pustym słownikiem. `set` nie obsługuje indeksów. Standardowy JSON nie ma typu zbioru. Do narzędzia zwracającego dane serializowalne do JSON użyj listy, np. `sorted(allowed)`.

Jeśli deduplikujesz listę i chcesz zachować kolejność pierwszych wystąpień, możesz wykorzystać uporządkowane klucze słownika:

```python
tags = ["ai", "adk", "ai"]
unique = list(dict.fromkeys(tags))
print(unique)  # ['ai', 'adk']
```

<!-- minicheck: tags-order-matters -->
Mini-check — które podejście wybierzesz dla znaczników w wyniku wyszukiwania, jeśli kolejność użytkownika ma znaczenie?

### 7. Mutowalność, przypisanie, równość i kopiowanie

W Pythonie przypisanie tworzy powiązanie nazwy z obiektem. Dwie nazwy mogą wskazywać na ten sam obiekt. Zmiana obiektu zostanie wtedy dostrzeżona przez obie nazwy.

```python
a = [1, 2]
b = a
b.append(3)

print(a)       # [1, 2, 3]
print(a is b)  # True

b = [0]
print(a)       # [1, 2, 3]
print(b)       # [0]
print(a is b)  # False
```

`append` zmienił wspólną listę, natomiast `b = [0]` zmieniło wskazanie nazwy `b`. Takie zachowanie masz również przy obiektach i tablicach w JS.

Typy mutowalne, np. `list`, `dict` i `set`, pozwalają zmieniać zawartość. Obiektów niemutowalnych, np. `int`, `str` czy `tuple`, nie da się modyfikować w ten sposób. Przy `number += 1` dla liczby nazwa zaczyna wskazywać na wynik operacji.

**Równość a tożsamość.**

```python
x = [1, 2]
y = [1, 2]
print(x == y)  # True
print(x is y)  # False
```

`==` porównuje wartość obiektów według reguły danego typu. `is` sprawdza, czy obie nazwy wskazują na dokładnie ten sam obiekt. `is None` służy do sprawdzania wartości `None`. Nie używaj `is` do porównania tekstów lub liczb. Niektóre obiekty niemutowalne interpreter może współdzielić, co mogłoby dać mylący wynik tożsamości.

**Kopia płytka i głęboka.** `list.copy()` i `dict.copy()` tworzą nowy pojemnik, lecz jego elementy wskazują na dotychczasowe obiekty. To działa jak spread w JS dla zagnieżdżonych danych.

```python
from copy import deepcopy

source = {"tags": ["ai"], "limit": 5}
shallow = source.copy()
deep = deepcopy(source)

shallow["limit"] = 10
shallow["tags"].append("adk")
print(source)   # {'tags': ['ai', 'adk'], 'limit': 5}
print(shallow)  # {'tags': ['ai', 'adk'], 'limit': 10}
print(deep)     # {'tags': ['ai'], 'limit': 5}
```

Zmiana klucza `limit` w płytkiej kopii nie wpływa na oryginalny słownik, ale lista `tags` pozostała współdzielona. `deepcopy` kopiuje zagnieżdżone dane rekurencyjnie w typowym złożonym obiekcie.

Przy kodzie przetwarzającym payload często najlepiej jawnie zbudować wynik zawierający tylko potrzebne nowe struktury. Pełne głębokie kopiowanie dużego stanu ma koszt czasu i pamięci, a niektóre obiekty, np. zasoby zewnętrzne, nie powinny być w ten sposób kopiowane.

<!-- minicheck: shallow-copy-reassign -->
Mini-check — co zmieni się w powyższym przykładzie, gdy zamiast `shallow["tags"].append("adk")` zapiszesz `shallow["tags"] = ["new"]`?

### 8. Comprehensions i wbudowane funkcje agregujące

Zacznijmy od zwykłej pętli, aby było widać wszystkie kroki.

```python
raw = ["  AI", "", "ADK ", "  "]
cleaned = []

for value in raw:
    if value.strip():
        cleaned.append(value.strip().lower())

print(cleaned)  # ['ai', 'adk']
```

To samo można zapisać jako list comprehension:

```python
raw = ["  AI", "", "ADK ", "  "]
cleaned = [value.strip().lower() for value in raw if value.strip()]
print(cleaned)  # ['ai', 'adk']
```

Wzorzec to `[wyrażenie for element in kolekcja if warunek]`. Czytaj go od `for`: dla każdego elementu sprawdź opcjonalny warunek, a jeśli przejdzie, oblicz wyrażenie z lewej strony. Wynik to nowa lista.

Analogicznie możesz zbudować słownik oraz zbiór:

```python
names = ["ai", "adk", "ai"]
lengths = {name: len(name) for name in names}
unique = {name.upper() for name in names}
print(lengths)         # {'ai': 2, 'adk': 3}
print(sorted(unique))  # ['ADK', 'AI']
```

Generator expression używa okrągłych nawiasów. Wytwarza wartości na żądanie, zamiast od razu przechowywać listę. To przydatne, gdy rezultat konsumujesz funkcją agregującą.

```python
scores = [2, 5, 1]
print(sum(score * 2 for score in scores))  # 16
print(any(score > 4 for score in scores))  # True
print(all(score > 0 for score in scores))  # True
```

`sum` agreguje liczby, `any` sprawdza, czy jest co najmniej jedna prawdziwa wartość, a `all` czy wszystkie są prawdziwe. `all([])` jest `True`, a `any([])` jest `False`. Jeżeli wymagane są przynajmniej jedne dane, sprawdź też ich obecność.

`zip(a, b)` pozwala przechodzić równolegle po odpowiadających sobie elementach dwóch kolekcji. Domyślnie kończy się przy krótszym wejściu. Przy spodziewanej równej długości można użyć `zip(a, b, strict=True)`, aby nierówna długość zgłosiła błąd.

```python
names = ["search", "review"]
times = [120, 45]
durations = dict(zip(names, times, strict=True))
print(durations)  # {'search': 120, 'review': 45}
```

Comprehension jest odpowiednikiem połączenia `filter` i `map` w JS. Dobrze nadaje się do prostej transformacji. Gdy potrzebujesz kilku warunków, obsługi błędnego rekordu z logowaniem albo dalszych działań, zwykła pętla jest łatwiejsza do debugowania.

<!-- minicheck: slow-tools-comprehension -->
Mini-check — zapisz w comprehension nazwy narzędzi, których czas wykonania przekroczył 100 ms.

### 9. Importy, moduły i uruchamianie kodu

Moduł to plik `.py`, który może udostępniać funkcje, klasy lub wartości innym plikom. Python zawiera bibliotekę standardową, więc np. moduł `json` jest dostępny bez instalacji.

```python
import json
from pathlib import Path

payload = {"query": "ADK", "tags": ["ai"]}
print(json.dumps(payload))  # {"query": "ADK", "tags": ["ai"]}
print(Path("data") / "input.json")  # data/input.json na macOS i Linuksie
```

`import json` udostępnia nazwę modułu, a `from pathlib import Path` konkretną nazwę zawartą w module. Alias można ustawić przez `as`. Wybieraj sposób importu, który zachowuje jasne pochodzenie używanych nazw.

**JSON w dwie strony.** `json.dumps()` serializuje obiekt Pythona do tekstu JSON, a `json.loads()` odczytuje ten tekst jako obiekty Pythona.

```python
import json

raw = '{"enabled": true, "source": null, "tags": ["AI"]}'
data = json.loads(raw)
print(data)  # {'enabled': True, 'source': None, 'tags': ['AI']}
print(json.dumps(data))  # {"enabled": true, "source": null, "tags": ["AI"]}
print(json.loads(json.dumps(("ADK", 5))))  # ['ADK', 5]
```

JSON ma własną składnię: `true`, `false` i `null` odpowiadają `True`, `False` i `None` w Pythonie. Tablica JSON staje się listą, więc po zapisie i odczycie krotki otrzymamy listę. Zbiory nie są bezpośrednio serializowalne. Niepoprawny tekst JSON powoduje `JSONDecodeError`, to omówimy dokładniej przy pracy z API w module 4.

Wypróbuj własny moduł. Utwórz pliki w jednym katalogu.

Plik `text_utils.py`:

```python
def clean_text(text: str) -> str:
    return text.strip().lower()
```

Plik `main.py`:

```python
from text_utils import clean_text


if __name__ == "__main__":
    print(clean_text("  ADK  "))  # adk
```

Uruchom w katalogu zawierającym te pliki `python3 main.py`. Podczas pierwszego importu modułu Python wykonuje jego kod na najwyższym poziomie i zwykle zapisuje moduł w pamięci na potrzeby dalszych importów w tym procesie. Dlatego kod demonstracyjny i uruchomieniowy umieszczamy w bloku `if __name__ == "__main__":`. Przy bezpośrednim uruchomieniu pliku jego `__name__` to `"__main__"`, a przy imporcie jego rzeczywista nazwa modułu.

Pakiet organizuje powiązane moduły w katalogu. Zwykłe pakiety często mają `__init__.py`. Gdy projekt korzysta z pakietów, polecenie `python3 -m nazwa_pakietu.modul` pozwala uruchomić moduł z zachowaniem kontekstu pakietu. To przyda się przy pracy z backendem i agentami.

Uważaj na nazywanie własnych plików jak moduły standardowe, np. `json.py`. Python przeszukuje określone miejsca importu i może znaleźć Twój plik przed modułem, którego oczekiwałeś.

<!-- minicheck: import-main-output -->
Mini-check — co wyświetli `python3 -c "import main"` z powyższych plików? Dlaczego?

## Porównanie z JavaScript / innym podejściem

| Problem | Python | JavaScript |
|---|---|---|
| Blok instrukcji | Wcięcia i dwukropek | Nawiasy klamrowe |
| Jawny brak wartości | `None` | `null`, `undefined` |
| Pusta kolekcja w warunku | Fałsz | Pusta tablica lub obiekt są prawdziwe |
| Złożenie tekstu | `f"{name}: {n}"` | Template literal |
| Transformacja z filtrem | Comprehension | `.filter().map()` |
| Filtrowanie unikalności | `set` | `Set` |
| Kopiowanie płytkie słownika | `dict.copy()`, `{**d}` | `{ ...d }` |
| Równość kolekcji | `==` porównuje zawartość typowych list i słowników | `===` porównuje tożsamość obiektów |
| Przynależność elementu | `item in items` | `.includes()`, `.has()` |

Przykład na tych samych danych w obu językach:

```python
data = [" AI ", "", " ADK"]
print([x.strip().lower() for x in data if x.strip()])
# ['ai', 'adk']
```

```javascript
const data = [" AI ", "", " ADK"];
console.log(data.filter(x => x.trim()).map(x => x.trim().toLowerCase()));
// ['ai', 'adk']
```

W Pythonie nazwy metod i składnia są inne, ale cel i logiczne kroki są te same. Warto dostrzegać też różnice semantyczne. Dwie niezależnie stworzone listy z tą samą zawartością są w Pythonie równe przez `==`, a w JS dwie osobne tablice dają `false` dla porównania `===`.

```python
print([1, 2] == [1, 2])  # True
print(0 or 5)           # 5
print("" and "adk")     # pusty string
print(-7 // 2, -7 % 2)   # -4 1
print({}.get("source"))  # None
```

```javascript
console.log([1, 2] === [1, 2]); // false
console.log(0 || 5);           // 5
console.log("" && "adk");      // pusty string
console.log(Math.trunc(-7 / 2), -7 % 2); // -3 -1
console.log(({}).source);       // undefined
```

`and` oraz `or`, podobnie jak `&&` i `||`, zwracają jeden z operandów oraz pomijają obliczanie prawej strony, gdy wynik można już ustalić. Reguły truthiness dla pustej kolekcji są różne. Przy bezpośrednim dostępie do nieistniejącego klucza `data["source"]` w Pythonie dostaniesz `KeyError`, podczas gdy JS dla zwykłego brakującego pola obiektu zwróci `undefined`.

## Typowe pułapki

- **Niezdefiniowana nazwa i złe wcięcie.** Sprawdź najpierw wskazaną linię i poziom bloku. Kod może działać dla jednego warunku, ale w innej gałęzi odwoływać się do wartości, której jeszcze nie przypisano.
- **Brak klucza, wartość `None` i pusta wartość.** Każdy przypadek może mieć inne znaczenie w kontrakcie narzędzia. `get` i `or` mają różne reguły wyboru wartości zastępczej.
- **Konwersja bez sprawdzenia wejścia.** `int("abc")` przerywa normalny przebieg programu. Przygotuj przypadki błędne i zdefiniuj odpowiedź na nie.
- **Przypisanie wyniku metody modyfikującej listę.** `data = data.sort()` jest błędem, bo `sort` zwraca `None`. Użyj `data.sort()` albo `data = sorted(data)` zależnie od oczekiwanej mutacji.
- **Współdzielone dane po płytkiej kopii.** Kopiowanie zewnętrznego słownika nie izoluje zagnieżdżonych list. Sprawdź, który obiekt zmieniasz.
- **Mylenie `is` i `==`.** Może prowadzić do błędnego rozpoznania równej wartości. Dla tekstu wybierz `==`, dla jawnego braku `is None`.
- **Niestabilna kolejność wyników.** Zbiór usuwa duplikaty, ale nie określa kolejności. Jeżeli porządek jest częścią kontraktu, ustal go jawnie.
- **Mutowalny argument domyślny.** `def f(items=[])` może na kolejnych wywołaniach używać tej samej listy. Moduł 2 wyjaśni mechanizm i poprawny wzorzec.
- **Skutki uboczne importu.** Kod na najwyższym poziomie modułu może wykonać się przy imporcie. Uruchomienie skryptu trzymaj w bloku `__main__`.

Pytanie kontrolne — dla `payload = {"limit": 0}`, co zwróci `payload.get("limit", 5) or 5` i dlaczego?

## Dlaczego tak, a nie inaczej

W Pythonie często dobieramy strukturę danych do operacji, którą będziemy wykonywać. Listę wybieramy dla sekwencji wyników, słownik do danych nazwanych, zbiór do unikalności i krotkę do stałej struktury. Jedna kolekcja może być prawidłowa na wejściu, a inna przydatna wewnątrz algorytmu.

Ważna decyzja dotyczy mutacji. Modyfikowanie istniejącej listy oszczędza tworzenie kolejnego pojemnika i bywa sensowne wewnątrz funkcji, która sama tę listę utworzyła. Tworzenie nowego wyniku upraszcza rozumowanie, jeśli obiekt otrzymaliśmy z zewnątrz lub jest współdzielony z innymi krokami workflow.

Krótkie konstrukcje są przydatne przy prostych przekształceniach. Jeśli warunek, konwersja i obsługa błędu tworzą wieloetapową operację, jawne instrukcje pozwalają lepiej zobaczyć mechanizm i znaleźć problem. Warto oceniać czytelność z perspektywy osoby, która w przyszłości będzie zmieniała kod.

## Kiedy używać, a kiedy nie

- Użyj `get` z wartością domyślną, jeżeli brak pola jest prawidłowym przypadkiem. Dla obowiązkowego pola zastosuj jasno określoną walidację.
- Użyj `set` przy sprawdzaniu dozwolonych identyfikatorów. Jeśli kolejność jest istotna dla użytkownika, zwróć listę z ustaloną kolejnością.
- Buduj nowy wynik przy normalizacji danych pobranych z zewnętrznego systemu. Głęboka kopia jest uzasadniona, gdy celowo potrzebujesz niezależnego zagnieżdżonego stanu.
- Wykorzystaj comprehension do oczyszczenia listy jednolitych rekordów. Zwykła pętla będzie wygodniejsza, jeżeli potrzebujesz zachować informację o powodach odrzucenia poszczególnych rekordów.

Gdy rośnie liczba pól i reguł walidacji, potrzebujesz jawnych kontraktów funkcji oraz modeli danych. Tematy te rozwiną moduły 2–4.

## Przykład praktyczny w kontekście ADK

Załóżmy, że narzędzie wyszukujące dostaje dane po stronie Pythona. Chcemy przekazać je do kolejnej funkcji w spójnym formacie. Przykład przyjmuje określone typy pól i jawnie rozpoznaje dwa najczęstsze przypadki błędnego wejścia.

```python
def prepare_search_input(raw: dict) -> dict:
    query = raw.get("query", "")
    tags = raw.get("tags", [])

    if not isinstance(query, str) or not query.strip():
        return {"status": "error", "message": "Puste lub nieprawidłowe zapytanie"}

    if not isinstance(tags, list):
        return {"status": "error", "message": "Tagi muszą być listą"}

    cleaned = []
    for tag in tags:
        if isinstance(tag, str) and tag.strip():
            cleaned.append(tag.strip().lower())

    return {
        "status": "ok",
        "query": query.strip(),
        "tags": sorted(set(cleaned)),
    }


incoming = {"query": "  ADK  ", "tags": ["Python", "python", "", None]}
print(prepare_search_input(incoming))
# {'status': 'ok', 'query': 'ADK', 'tags': ['python']}
print(prepare_search_input({"query": " "}))
# {'status': 'error', 'message': 'Puste lub nieprawidłowe zapytanie'}
```

Mamy tu decyzję dotyczącą kontraktu. Błędna lista tagów powoduje zwrot błędu, a niepoprawny pojedynczy tag zostaje pominięty. W innym narzędziu można przyjąć bardziej rygorystyczne zasady, ważne jednak, by były przewidywalne. Poprawnie znormalizowany wynik korzysta z typów, które łatwo zapisać w JSON.

W module 2 rozszerzymy to podejście o podpis funkcji, docstring i wyraźne reguły dla wywołującego.

## Dokumentacja do dalszego czytania

- [Python 3.11 — wprowadzenie do składni, liczb i tekstu](https://docs.python.org/3.11/tutorial/introduction.html)
- [Python 3.11 — sterowanie przepływem programu](https://docs.python.org/3.11/tutorial/controlflow.html)
- [Python 3.11 — struktury danych](https://docs.python.org/3.11/tutorial/datastructures.html)
- [Python 3.11 — Counter i defaultdict](https://docs.python.org/3.11/library/collections.html)
- [Python 3.11 — obsługa wyjątków](https://docs.python.org/3.11/tutorial/errors.html)
- [Python 3.11 — ograniczenia arytmetyki zmiennoprzecinkowej](https://docs.python.org/3.11/tutorial/floatingpoint.html)
- [Python 3.11 — JSON](https://docs.python.org/3.11/library/json.html)
- [Python 3.11 — typy wbudowane i reguły truthiness](https://docs.python.org/3.11/library/stdtypes.html)
- [Python 3.11 — kopiowanie obiektów](https://docs.python.org/3.11/library/copy.html)
- [Python 3.11 — moduły i pakiety](https://docs.python.org/3.11/tutorial/modules.html)

## Pytanie sprawdzające

Masz wejście:

```python
payload = {
    "query": "  Python ADK  ",
    "tags": ["AI", " adk", "", "Python", "ai"],
    "limit": "3"
}
```

Napisz funkcję, która zwróci:
- `query` bez nadmiarowych spacji,
- `tags` znormalizowane do lowercase, bez pustych i bez duplikatów,
- `limit` jako `int` ograniczony do zakresu 1-20.

Wyjaśnij krótko, gdzie w tym zadaniu jest ryzyko związane z mutowalnością.
