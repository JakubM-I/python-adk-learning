# Funkcje i tools mindset

## O co chodzi w tym module

W module 1 nauczyłeś się przetwarzać dane w Pythonie. Teraz nauczysz się zamieniać tę logikę w funkcje, które mają czytelny interfejs, dają przewidywalne odpowiedzi i można je wywoływać niezależnie od reszty aplikacji.

Po przerobieniu modułu potrafisz:

- napisać funkcję i rozróżnić jej parametry, argumenty, typy i wyniki;
- świadomie używać argumentów pozycyjnych, nazwanych, domyślnych i zmiennych;
- wyjaśnić zasięg nazw, przekazywanie obiektów, domknięcia oraz funkcje jako wartości;
- tworzyć małe funkcje wyższego rzędu i rozumieć podstawowe dekoratory;
- definiować kontrakt funkcji, sprawdzać dane wejściowe oraz sygnalizować błędy;
- zaprojektować prostą funkcję gotową do późniejszego użycia jako narzędzie ADK.

Proponowane sesje nauki obejmują kolejno podpis i wynik, argumenty i zasięg, funkcje jako obiekty i dekoratory oraz projektowanie kontraktów i ćwiczenia. Do przykładów wystarcza Python 3.11+. Korzystamy z wiedzy o kolekcjach, mutacji i importach z modułu 1.

## Dlaczego ten temat jest ważny w kontekście ADK

Agent językowy może zdecydować o wywołaniu narzędzia, np. wyszukania dokumentów według frazy. W ADK zwykła funkcja Python może być udostępniona jako Function Tool. Nazwa, dokumentacja, argumenty, ich typy i wartości domyślne pomagają frameworkowi opisać narzędzie dla modelu.

W praktyce model może zaproponować wywołanie `search_documents(query="Python", limit=3)`. To kod Pythona odpowiada za faktyczne działanie, sprawdzenie argumentów oraz zwrot danych. Jeśli funkcja ma niejednoznaczny kontrakt, model może użyć jej w nieodpowiedniej sytuacji lub otrzymać wynik, którego trudno użyć.

Dobrze zaprojektowane funkcje można testować samodzielnie przed rejestracją w ADK. Dzięki temu łatwiej odróżnić problem kodu od problemu wyboru narzędzia przez model.

## Build first — krótki przykład kodu na start

```python
def find_titles(query: str, limit: int = 5) -> dict:
    """Znajduje tytuły zawierające podaną frazę."""
    titles = ["Python basics", "ADK tools", "Python functions"]
    normalized_query = query.strip().lower()
    matches = [
        title for title in titles
        if normalized_query in title.lower()
    ]
    return {"matches": matches[:limit], "total": len(matches)}


print(find_titles("  python  ", limit=1))
# {'matches': ['Python basics'], 'total': 2}
```

`def` wprowadza definicję. `query` oraz `limit` są parametrami funkcji, `str` i `int` opisują oczekiwane typy, a `= 5` w podpisie oznacza domyślny limit. `-> dict` opisuje typ wyniku. Docstring w potrójnych cudzysłowach dokumentuje zastosowanie funkcji.

Wywołanie wiąże przekazane argumenty z parametrami. Następnie Python wykonuje ciało funkcji do `return` i przekazuje wynik wywołującemu. Model narzędziowy mógłby później podać te same argumenty, korzystając z opisu funkcji.

W tym krótkim przykładzie zakładamy poprawne dane. Co się stanie z pustym zapytaniem lub ujemnym limitem? W końcowym przykładzie modułu ustalimy zachowanie takich przypadków.

## Intuicja

Traktuj funkcję jak publiczny interfejs do konkretnej operacji. Po stronie frontendu komponent dostaje propsy i udostępnia określone zachowanie. Po stronie kodu narzędziowego funkcja dostaje nazwane dane i wykonuje operację opisaną w jej kontrakcie.

Kontrakt odpowiada na pytania:

- Co funkcja robi i w jakiej sytuacji jej użyć?
- Jakie dane przyjmuje, które są obowiązkowe i jakie mają typy?
- Co zwróci przy sukcesie, braku wyników lub błędzie?
- Czy zmieni dane podane jako argument, zapisze coś lub wywoła zewnętrzne API?

Dobrym nawykiem jest oddzielanie logiki, która daje się sprawdzić w izolacji, od funkcji komunikujących się z otoczeniem. Wyszukiwanie w lokalnej liście i decyzję o ograniczeniu liczby wyników możesz przetestować bez modelu oraz bez sieci.

## Wyjaśnienie techniczne

### 1. Definicja, wywołanie i wynik

```python
def normalize(text: str) -> str:
    return text.strip().lower()


query = "  ADK  "
result = normalize(query)
print(result)  # adk
```

Instrukcja `def` tworzy obiekt funkcji i wiąże z nim nazwę `normalize`. Ciało wykona się dopiero po wywołaniu. Parametr to nazwa w definicji, a argument to konkretna wartość użyta w wywołaniu, czyli w przykładzie `query`.

`return` kończy bieżące wywołanie funkcji i przekazuje wartość wywołującemu. `print` wyświetla wartość na standardowym wyjściu, ale nie może zastąpić zwrotu danych.

```python
def describe(value: str) -> None:
    print(value.upper())


result = describe("adk")  # ADK
print(result)             # None
```

Brak instrukcji `return` albo instrukcja `return` bez wartości kończy funkcję wynikiem `None`. Jeżeli rezultat ma zostać przekazany następnemu krokowi workflow, zwykle potrzebujesz jawnego `return`.

Python pozwala zwrócić kilka wartości jako krotkę i rozpakować ją podczas wywołania. To nadal jeden obiekt wynikowy.

```python
def split_query(text: str) -> tuple[str, int]:
    clean = text.strip()
    return clean, len(clean)


query, length = split_query(" ADK ")
print(query, length)  # ADK 3
```

Gdy zwracasz więcej pól z publicznej funkcji, słownik z nazwanymi polami jest często czytelniejszy od dużej krotki pozycyjnej. Zwłaszcza przy toolach ważne jest, aby odbiorca wiedział, które pole oznacza którą informację.

Mini-check — co zostanie wypisane po `print(describe("python"))` i dlaczego?

### 2. Argumenty pozycyjne, nazwane i wartości domyślne

```python
def build_request(query: str, limit: int = 5, language: str = "pl") -> dict:
    return {"query": query, "limit": limit, "language": language}


print(build_request("ADK"))
# {'query': 'ADK', 'limit': 5, 'language': 'pl'}
print(build_request("ADK", language="en"))
# {'query': 'ADK', 'limit': 5, 'language': 'en'}
print(build_request(limit=2, query="API"))
# {'query': 'API', 'limit': 2, 'language': 'pl'}
```

Argumenty pozycyjne są przypisywane parametrom w kolejności z podpisu. Nazwane wiążą wartość z konkretną nazwą, więc mogą pomijać parametry opcjonalne, wykorzystując ich wartości domyślne.

Przy parametrach domyślnych zwykle najpierw umieszczamy parametry wymagane. W części pozycyjnej nie można po parametrze z wartością domyślną wstawić parametru obowiązkowego bez odpowiedniej zmiany rodzaju parametru.

Jeżeli wywołasz `build_request()` bez wymaganego argumentu, Python zgłosi `TypeError`. Ten sam błąd wystąpi przy nieznanym nazwanym argumencie lub próbie podania jednej wartości dwa razy, np. `build_request("ADK", query="Python")`.

Ważne jest rozróżnienie między pominięciem argumentu a przekazaniem `None`. Wywołanie `build_request("ADK", None)` wiąże z `limit` wartość `None`. Domyślne 5 zostanie użyte tylko wtedy, gdy argumentu zabraknie.

Mini-check — jak wywołasz funkcję z językiem angielskim i domyślnym limitem bez wpisywania wartości 5?

### 3. Parametry keyword-only oraz positional-only

Czytelność wywołania zależy od tego, co znaczy podawana wartość. Porównaj `request("ADK", True, False)` z `request("ADK", use_cache=True, debug=False)`. Nazwy informują o przeznaczeniu argumentów.

```python
def request(query: str, *, use_cache: bool = True, debug: bool = False) -> dict:
    return {"query": query, "use_cache": use_cache, "debug": debug}


print(request("ADK", debug=True))
# {'query': 'ADK', 'use_cache': True, 'debug': True}
```

Gwiazdka stojąca samodzielnie w podpisie oznacza, że parametry po niej trzeba podawać przez nazwę. `request("ADK", False)` wywoła `TypeError`. Ten mechanizm pasuje do opcji konfiguracyjnych, które mogą być mylące przy samych wartościach pozycyjnych.

Ukośnik oznacza, że parametry przed nim są wyłącznie pozycyjne.

```python
def clip(value: int, /, *, minimum: int, maximum: int) -> int:
    return min(max(value, minimum), maximum)


print(clip(30, minimum=1, maximum=20))  # 20
```

`minimum` i `maximum` to obowiązkowe parametry nazwane, `value` można przekazać tylko pozycyjnie. Taki podpis przydaje się przy niektórych wewnętrznych API. Funkcja udostępniana agentowi powinna akceptować jawne nazwane pola schematu, dlatego unikamy w publicznych toolach wymuszania argumentów pozycyjnych.

Mini-check — dlaczego `clip(value=30, minimum=1, maximum=20)` jest nieprawidłowym wywołaniem?

### 4. Argumenty zmienne — *args, **kwargs i rozpakowanie

Czasem nie znasz z góry liczby parametrów. Funkcja może przyjąć dowolną liczbę dodatkowych argumentów pozycyjnych za pomocą `*args`.

```python
def collect_titles(*titles: str) -> list[str]:
    print(type(titles).__name__)  # tuple
    return [title.strip() for title in titles if title.strip()]


print(collect_titles(" Python ", "", " ADK"))
# tuple
# ['Python', 'ADK']
```

W środku funkcji `titles` ma postać krotki. Przy `**kwargs` dodatkowe argumenty nazwane trafiają do słownika, którego kluczami są nazwy z wywołania.

```python
def describe_options(query: str, **options) -> dict:
    return {"query": query, "options": options}


print(describe_options("ADK", limit=3, cached=True))
# {'query': 'ADK', 'options': {'limit': 3, 'cached': True}}
```

Nazwy `args` i `kwargs` to konwencja. Znaczenie ma odpowiednio pojedyncza i podwójna gwiazdka. Można je łączyć z parametrami wymaganymi i opcjonalnymi. Parametry umieszczone po `*args` są przekazywane przez nazwę.

Gwiazdkami można także rozpakować już zebrane argumenty podczas wywołania. To operacja odwrotna do zbierania ich w podpisie.

```python
def search(query: str, limit: int = 5) -> dict:
    return {"query": query, "limit": limit}


args = ["ADK", 2]
kwargs = {"query": "Python", "limit": 4}

print(search(*args))     # {'query': 'ADK', 'limit': 2}
print(search(**kwargs))  # {'query': 'Python', 'limit': 4}
```

`*args` w wywołaniu rozwija wartości pozycyjne, `**kwargs` rozwija klucze i wartości słownika do nazwanych argumentów. Próba rozwinięcia słownika z nieznanym kluczem zgłosi `TypeError`, jeśli podpis nie przyjmuje dowolnych dodatkowych argumentów. Zduplikowany parametr, np. `search("ADK", **kwargs)`, również jest błędem.

Uniwersalne `**kwargs` ma sens w adapterze, który przekazuje opcje do innej funkcji. Publiczny podpis konkretnego narzędzia powinien mieć jawne nazwane parametry, ponieważ dokumentacja ADK wskazuje, że argumenty zmienne są pomijane podczas tworzenia schematu toola.

Mini-check — jaki typ ma wartość `args` w funkcji, która zbiera argumenty? Czym różnią się `search(kwargs)` oraz `search(**kwargs)`?

### 5. Zasięg nazw i przekazywanie obiektów

```python
limit = 10


def local_limit() -> int:
    limit = 3
    return limit


print(local_limit())  # 3
print(limit)          # 10
```

Nazwa przypisana wewnątrz funkcji jest zwykle lokalna. Jej wartość nie zmienia automatycznie globalnej nazwy o tym samym brzmieniu. Jeśli nazwy nie znajdziemy lokalnie, Python szuka jej w zasięgu otaczającej funkcji, później globalnym zasięgu modułu, a następnie w nazwach wbudowanych. Ten porządek jest nazywany LEGB (Local, Enclosing, Global, Built-in).

Instrukcja przypisania wewnątrz funkcji powoduje lokalne traktowanie nazwy w tej funkcji, o ile nie zadeklarujesz inaczej. Dlatego kod demonstracyjny `def bump(): count = count + 1` przy globalnym `count` zgłasza `UnboundLocalError` po wywołaniu. Python próbuje odczytać lokalną nazwę przed pierwszym przypisaniem. `global` pozwala przypisywać do nazwy w module, ale w kodzie narzędziowym najczęściej lepiej przekazać stan jawnie.

Przypomnij sobie z modułu 1, że nazwa i obiekt to dwie różne rzeczy. Przy wywołaniu parametr funkcji staje się lokalną nazwą wskazującą na przekazany obiekt.

```python
def append_tag(tags: list[str], tag: str) -> None:
    tags.append(tag)


def make_tag_list(tags: list[str], tag: str) -> list[str]:
    return [*tags, tag]


original = ["ai"]
result = make_tag_list(original, "adk")
print(original, result)  # ['ai'] ['ai', 'adk']

append_tag(original, "python")
print(original)          # ['ai', 'python']
```

`append_tag` modyfikuje przekazany obiekt. `make_tag_list` tworzy nową listę z dodatkowymi elementami. Przypisanie nowego obiektu do lokalnego parametru również nie zmieni nazwy u wywołującego.

Mutację warto traktować jako część kontraktu funkcji. Jeżeli funkcja pobiera i zwraca dane, wyraźnie określ, czy wejście zostanie zmienione podczas wywołania.

Mini-check — co zobaczy wywołujący po wykonaniu funkcji, której jedyna instrukcja to `tags = []`? A co po funkcji wykonującej `tags.clear()`?

### 6. Pułapka mutowalnych wartości domyślnych

W Pythonie wyrażenia wartości domyślnych są obliczane podczas tworzenia funkcji. Obiekt domyślny może zostać użyty ponownie podczas późniejszych wywołań.

```python
# Przykład celowo pokazuje niepożądane współdzielenie listy.
def add_tag(tag: str, tags: list[str] = []) -> list[str]:
    tags.append(tag)
    return tags


print(add_tag("ai"))   # ['ai']
print(add_tag("adk"))  # ['ai', 'adk']
```

Jeżeli z założenia każde wywołanie powinno mieć świeżą listę, użyj `None` jako wartości domyślnej i zbuduj listę wewnątrz funkcji.

```python
def add_tag(tag: str, tags: list[str] | None = None) -> list[str]:
    if tags is None:
        tags = []
    return [*tags, tag]


print(add_tag("ai"))   # ['ai']
print(add_tag("adk"))  # ['adk']
```

Typ `list[str] | None` sygnalizuje, że parametr może być listą stringów albo brakiem wartości. Reguła dotyczy także słowników, zbiorów i innych mutowalnych obiektów. Niemutowalne liczby i stringi są typowymi bezpiecznymi wartościami domyślnymi.

W powyższej poprawce tworzymy nową listę, więc nawet jawne przekazanie listy nie spowoduje mutacji tej listy. Gdy kontrakt wymaga mutacji podanej listy, można wybrać `append`, ale nadal należy tworzyć nową listę, gdy argumentu zabrakło.

Mini-check — dlaczego `if not tags` może być nieodpowiednim zastępstwem dla `if tags is None`?

### 7. Funkcje jako wartości, callbacki i domknięcia

Tak jak w JS, funkcja jest obiektem, który można przekazać, zachować w strukturze lub zwrócić z innej funkcji.

```python
def normalize(text: str) -> str:
    return text.strip().lower()


transform = normalize
tools = {"normalize": normalize}
print(transform(" AI "))            # ai
print(tools["normalize"](" ADK "))  # adk
```

Sama nazwa `normalize` oznacza obiekt funkcji. Nawiasy w `normalize(" AI ")` powodują wywołanie. Gdy przekazujesz funkcję do innej funkcji, zwykle podajesz nazwę bez nawiasów.

Funkcja wyższego rzędu przyjmuje inną funkcję lub zwraca funkcję. Typowym przykładem jest `sorted` z parametrem `key`. Podajesz funkcję zwracającą wartość, według której Python ma sortować każdy element.

```python
titles = ["ADK", "Python functions", "AI"]
print(sorted(titles, key=len))  # ['AI', 'ADK', 'Python functions']
```

`lambda` pozwala zdefiniować małą funkcję składającą się z jednego wyrażenia. Przy bardziej złożonej logice warto użyć nazwanej `def` i docstringa.

```python
runs = [{"name": "search", "ms": 120}, {"name": "review", "ms": 50}]
ordered = sorted(runs, key=lambda run: run["ms"])
print([run["name"] for run in ordered])  # ['review', 'search']
```

Domknięcie (closure) to funkcja zachowująca dostęp do nazw z otaczającej funkcji. Możesz dzięki temu utworzyć funkcję z wcześniej ustaloną konfiguracją.

```python
def make_prefixer(prefix: str):
    def prefix_text(text: str) -> str:
        return f"{prefix}: {text}"

    return prefix_text


tool_log = make_prefixer("tool")
agent_log = make_prefixer("agent")
print(tool_log("started"))    # tool: started
print(agent_log("finished"))  # agent: finished
```

Po zakończeniu `make_prefixer` zwrócona funkcja nadal ma dostęp do swojej wartości `prefix`. `nonlocal` pozwala przypisać do nazwy z najbliższego otaczającego zasięgu funkcji. Do przechowywania zmiennego stanu w większym projekcie często bardziej czytelna będzie jawna klasa lub struktura stanu (moduł 3).

Uważaj przy budowaniu funkcji w pętli. Domknięcie wiąże się z nazwą, której wartość może zmienić się do czasu wywołania.

```python
def make_labels():
    callbacks = []
    for name in ["search", "review"]:
        callbacks.append(lambda: name)
    return callbacks


print([callback() for callback in make_labels()])  # ['review', 'review']
```

Zamiast tego możesz utworzyć funkcję przez osobne wywołanie fabryki lub świadomie związać bieżącą wartość jako argument domyślny, np. `lambda name=name: name`.

Mini-check — dlaczego `sorted(titles, key=len)` działa, a zapis `key=len(titles)` nie przekazuje funkcji klucza?

### 8. Dekoratory i zachowanie podpisu funkcji

Dekorator przyjmuje funkcję i zwraca funkcję lub inny obiekt, który zastąpi dotychczasowe powiązanie nazwy. Zastosowania obejmują pomiar czasu, logowanie i dodawanie wspólnej logiki wokół wielu funkcji.

```python
from functools import wraps


def announce(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        print(f"Start {func.__name__}")
        result = func(*args, **kwargs)
        print(f"Koniec {func.__name__}")
        return result

    return wrapper


@announce
def normalize(text: str) -> str:
    """Oczyszcza tekst."""
    return text.strip().lower()


print(normalize(" AI "))
# Start normalize
# Koniec normalize
# ai
```

`@announce` nad definicją jest skrótem dla przypisania `normalize = announce(normalize)` po utworzeniu funkcji. `announce` dostaje funkcję oryginalną. Zwrócony `wrapper` przechwytuje argumenty, wykonuje dodatkowy kod przed i po wywołaniu, a następnie zwraca wynik.

Ważne są trzy mechanizmy z wcześniejszych sekcji: funkcja jako argument, domknięcie przechowujące `func` i przekazanie `*args, **kwargs` do właściwego wywołania.

`functools.wraps` przenosi ważne metadane oryginalnego obiektu, w tym nazwę, docstring i informację o funkcji opakowywanej. Narzędzia introspekcji mogą dzięki temu odczytać oryginalną sygnaturę. To szczególnie istotne w narzędziach ADK, które korzystają z informacji o podpisie.

```python
from functools import wraps
from inspect import signature


def passthrough(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        return func(*args, **kwargs)
    return wrapper


@passthrough
def search(query: str, limit: int = 5) -> dict:
    """Wyszukuje dokumenty."""
    return {"query": query, "limit": limit}


print(search.__name__)          # search
print(search.__doc__)           # Wyszukuje dokumenty.
print(signature(search))        # (query: str, limit: int = 5) -> dict
```

Jeżeli funkcja oryginalna zgłosi wyjątek, w pierwszym dekoratorze instrukcja wypisująca koniec się nie wykona. Przy pomiarach również dla błędów użyj odpowiedniej obsługi wyjątków. Dekoratory, które zmieniają parametry lub typ wyniku, wymagają aktualizacji kontraktu również dla odbiorcy narzędzia.

Mini-check — co stanie się z wynikiem wywołania `normalize`, jeśli usuniesz `return result` z wrappera?

### 9. Podpis, typy i docstring jako kontrakt

```python
def search_documents(query: str, limit: int = 5) -> dict:
    """Wyszukuje dokumenty według frazy w tytule.

    Args:
        query: Fraza do wyszukania, minimum trzy znaki po usunięciu spacji.
        limit: Maksymalna liczba zwróconych dokumentów, od 1 do 20.

    Returns:
        Słownik zawierający status i listę wyników albo opis błędu.
    """
    return {"status": "ok", "results": []}


print(search_documents.__name__)  # search_documents
print(search_documents.__annotations__)
# {'query': <class 'str'>, 'limit': <class 'int'>, 'return': <class 'dict'>}
```

Docstring jest pierwszym wyrażeniem tekstowym w ciele funkcji, może mieć wiele linii i jest dostępny m.in. przez `.__doc__` oraz `help(funkcja)`. Nazwa i krótki opis mówią, jaki problem rozwiązuje funkcja. Sekcja argumentów precyzuje wartości, a opis wyniku informuje, jak dalej użyć danych.

Type hints w Pythonie opisują oczekiwane typy i są dostępne dla narzędzi statycznych oraz frameworków. Interpreter sam nie odrzuca wywołania tylko dlatego, że argument jest innego typu niż adnotacja. Zobacz:

```python
def identity(value: int) -> int:
    return value


print(identity("ADK"))  # ADK
```

Kolejne etapy kursu pokażą, jak analizować kod pod kątem typów i jak sprawdzać dane w czasie działania. Na tym etapie pilnuj zgodności typów w swoim kodzie i jawnie sprawdzaj przypadki, które mają znaczenie dla kontraktu.

Im bardziej zewnętrzny jest odbiorca funkcji, tym większe znaczenie mają konkretna nazwa parametru, oczekiwane wartości i opis błędów. W ADK opis narzędzia pomaga modelowi zdecydować o użyciu funkcji. Dobry docstring może to wspierać, lecz walidacja w kodzie nadal odpowiada za faktyczne zachowanie.

Mini-check — czy sam podpis `limit: int = 5` gwarantuje, że liczba zawsze należy do zakresu 1–20?

### 10. Walidacja, wyjątki i przewidywalne błędy

Podczas projektowania funkcji zdefiniuj zachowanie poprawnych i błędnych danych. Przykład walidatora może zwracać poprawny limit, a wejście spoza kontraktu zgłaszać wyjątkiem.

```python
def validate_limit(limit: int) -> int:
    if isinstance(limit, bool) or not isinstance(limit, int):
        raise TypeError("Limit musi być liczbą całkowitą")
    if not 1 <= limit <= 20:
        raise ValueError("Limit musi należeć do zakresu 1–20")
    return limit


for value in [4, 0, "4", True]:
    try:
        print(validate_limit(value))
    except (TypeError, ValueError) as error:
        print(f"Błąd: {error}")
# 4
# Błąd: Limit musi należeć do zakresu 1–20
# Błąd: Limit musi być liczbą całkowitą
# Błąd: Limit musi być liczbą całkowitą
```

`raise` zgłasza wyjątek i przerywa normalny przebieg bieżącej funkcji. `try` pozwala wykonać operację, która może się nie udać, a `except` przechwytuje podane typy błędów. Nazwa `error` wskazuje na obiekt wyjątku. `TypeError` jest naturalny dla nieodpowiedniego typu argumentu, a `ValueError` dla nieprawidłowej wartości poprawnego typu.

Python traktuje `bool` jako podtyp `int`, więc `isinstance(True, int)` jest prawdziwe. W kontrakcie limitu liczba 1 i flaga `True` oznaczają inne rzeczy, stąd osobne sprawdzenie.

W publicznym narzędziu przy oczekiwanym błędzie można zamienić wyjątek z walidacji na ustrukturyzowany wynik. Daje to wywołującemu możliwość zrozumienia i poprawienia danych. Niespodziewany błąd kodu powinien zachować diagnostykę, aby programista mógł ustalić jego przyczynę.

```python
def normalize_limit_tool(limit: int = 5) -> dict:
    if isinstance(limit, bool) or not isinstance(limit, int):
        return {"status": "error", "message": "Podaj liczbę całkowitą"}
    return {"status": "ok", "limit": min(max(limit, 1), 20)}


print(normalize_limit_tool(50))
# {'status': 'ok', 'limit': 20}
print(normalize_limit_tool("50"))
# {'status': 'error', 'message': 'Podaj liczbę całkowitą'}
```

W tym drugim kontrakcie świadomie obcinamy limit do dopuszczalnego zakresu. Pierwszy przykład odrzucał takie dane. Obie strategie są uzasadnione, jeśli jasno opisują je oczekiwania funkcji.

Mini-check — w publicznym narzędziu wyszukiwarki czy brak pasujących dokumentów powinien być błędem? Jak może wyglądać wynik pustego, lecz poprawnego wyszukiwania?

### 11. Funkcje czyste, skutki uboczne i komponowanie

Funkcję nazywamy czystą, jeżeli dla tych samych argumentów zwraca ten sam wynik, a wywołanie nie zmienia obserwowalnego stanu poza funkcją. Zwykle takie funkcje są wygodne do samodzielnego testowania.

```python
def normalize_query(query: str) -> str:
    return query.strip().lower()


def find_matches(titles: list[str], query: str) -> list[str]:
    clean_query = normalize_query(query)
    return [title for title in titles if clean_query in title.lower()]


titles = ["Python Tools", "ADK", "Python API"]
matches = find_matches(titles, " python ")
assert matches == ["Python Tools", "Python API"]
assert titles == ["Python Tools", "ADK", "Python API"]
print(matches)  # ['Python Tools', 'Python API']
```

`assert` sprawdza założenie podczas wykonywania programu. Gdy wyrażenie jest fałszywe, zgłasza `AssertionError`. W tym kursie użyjemy asercji jako prostego sposobu sprawdzenia przykładów. Nie są odpowiednikiem walidacji publicznego wejścia, ponieważ Python może wyłączyć asercje w trybie optymalizacji.

Zapis pliku, zmiana wspólnego stanu, odpytywanie API, logowanie czy odczyt zmiennego czasu to przykłady operacji ze skutkami ubocznymi lub zależnościami od otoczenia. Narzędzia często ich potrzebują. Wydzielenie logiki obliczania wyniku do małej funkcji pozwala testować ją niezależnie.

W kodzie złożonej funkcji dla agenta przydatny jest przepływ walidacja, przetworzenie danych, ograniczenie liczby wyników oraz zbudowanie odpowiedzi. Każdy logiczny etap można wydzielić jako osobną funkcję, jeśli zwiększa to czytelność lub umożliwia niezależne testowanie.

Mini-check — jak odróżniłbyś w narzędziu wyszukującym dokumenty część odpowiedzialną za żądanie HTTP od części filtrującej poprawną odpowiedź?

## Porównanie z JavaScript / innym podejściem

| Mechanizm | Python | JavaScript |
|---|---|---|
| Definicja | `def f(x): ...` | `function f(x) { ... }` |
| Brak zwracanej wartości | `None` | `undefined` |
| Wywołanie nazwane | `f(query="ADK")` | Zwykle funkcja przyjmująca obiekt opcji |
| Zbieranie pozycyjnych argumentów | `*args` jako tuple | `...args` jako Array |
| Zbieranie nazwanych argumentów | `**kwargs` jako dict | Opcjonalne pola obiektu lub object rest |
| Anonimowa funkcja | `lambda x: x + 1` | `x => x + 1` |
| Typy funkcji | Adnotacje, analiza typów | TypeScript, analiza typów |
| Domknięcia | Zasięgi otaczających funkcji | Lexical scope |
| Mutowalna domyślna wartość | Obliczana podczas definiowania funkcji | Domyślny parametr obliczany przy wywołaniu |

```python
def create_request(query: str, *, cached: bool = True) -> dict:
    return {"query": query, "cached": cached}


print(create_request("ADK", cached=False))
```

```javascript
function createRequest(query, { cached = true } = {}) {
  return { query, cached };
}
console.log(createRequest("ADK", { cached: false }));
```

W obu podejściach miejsce wywołania pozostaje czytelne i ujawnia znaczenie wartości. Python ma nazwane argumenty jako część mechanizmu wywoływania funkcji, a JS często posługuje się w tym celu obiektem parametrów.

Różnica w obliczaniu wartości domyślnych jest szczególnie ważna. Znany z JS wzorzec domyślnego pustego obiektu lub tablicy może w Pythonie spowodować współdzielenie mutowalnego obiektu między wywołaniami.

## Typowe pułapki

- **Mylenie `print` i `return`.** Program wyświetla właściwy tekst, a następny etap otrzymuje `None`. Sprawdź wartość przypisaną z wywołania.
- **Przekazanie błędnych argumentów.** Literówka w nazwie, brak parametru albo dwie wartości tego samego parametru powodują `TypeError`. Czytaj podpis przed wywołaniem.
- **Mutowalna wartość domyślna.** Lista pozostaje w funkcji między wywołaniami, co może mieszać dane sesji. Użyj `None` i stwórz nową listę wewnątrz.
- **Modyfikacja przekazanego obiektu.** Lokalna nazwa wskazuje na obiekt udostępniony przez wywołującego. Przy operacji modyfikującej przeanalizuj, czy mutacja jest elementem kontraktu.
- **`**kwargs` bez udokumentowania kluczy.** Trudniej wykryć literówki i ustalić interfejs. Publiczne narzędzie powinno opisywać jawne parametry.
- **Późne odczytanie zmiennej w domknięciu.** Funkcje stworzone w pętli mogą odczytać końcową wartość zmiennej. Zwiąż konkretną wartość podczas tworzenia funkcji.
- **Dekorator gubi wynik lub metadane.** Brak `return` w wrapperze daje `None`. Używaj `wraps` i sprawdzaj zachowanie podpisu oraz wyniku.
- **Wiara, że type hint waliduje wszystkie argumenty.** Python może wykonać funkcję z argumentem innego typu. Wymaganą kontrolę wykonaj w kodzie lub przez model walidujący.
- **Przechwycenie wszystkich błędów i zwrócenie pustej listy.** Awaria może zostać odczytana jako prawidłowy brak wyników. Odróżniaj oczekiwane błędy danych od problemów technicznych.

## Dlaczego tak, a nie inaczej

Jasna sygnatura dostarcza informacji zarówno użytkownikowi funkcji, jak i narzędziom, które analizują kod. `search_documents(query, limit)` jest prostym kontraktem. `search_documents(**options)` daje większą elastyczność, ale nie wiadomo z niego, jakie pola mają znaczenie. W publicznych funkcjach preferujemy konkretne parametry.

Funkcja może mieć kilka odpowiedzialności, ale gdy logika walidacji i transformacji rośnie, wydzielenie pomocników ułatwia testowanie i ponowne użycie. Nie trzeba dzielić każdej krótkiej instrukcji na funkcję. Kryterium jest wspólne znaczenie operacji i czytelność.

Dekorator pozwala scentralizować wspólne zachowanie w wielu funkcjach, np. pomiary. Wprowadza jednak pośrednie wywołanie, które trzeba rozumieć podczas diagnostyki. Dla jednego prostego przypadku zwykłe jawne instrukcje mogą być wystarczające.

## Kiedy używać, a kiedy nie

- Parametry nazwane i keyword-only są dobre dla opcji, których sens jest trudny do rozpoznania z samej wartości.
- `*args` i `**kwargs` są wygodne w ogólnych wrapperach i adapterach. W publicznym toolu preferuj jawny podpis z określonymi polami.
- `lambda` sprawdza się jako lokalna funkcja klucza dla sortowania. Bardziej złożony algorytm warto nazwać przez `def`.
- Domknięcie pozwala tworzyć wiele prostych funkcji o tej samej logice i różnych konfiguracjach. Większy zmienny stan może wygodniej reprezentować klasa.
- Dekorator pasuje do powtarzalnej logiki, np. pomiaru czasu. Nie powinien ukrywać kluczowych zasad działania narzędzia.
- Funkcje czyste nadają się do transformacji danych, a operacje wejścia/wyjścia pozostają jawnymi częściami kodu odpowiedzialnymi za integrację.

## Przykład praktyczny w kontekście ADK

Zbudujmy funkcję, którą później można udostępnić agentowi jako narzędzie. Na tym etapie dane są lokalne, dzięki czemu możemy jednoznacznie przewidzieć rezultat.

```python
def search_catalog(titles: list[str], query: str) -> list[str]:
    clean_query = query.strip().lower()
    return [title for title in titles if clean_query in title.lower()]


def search_documents(query: str, limit: int = 5) -> dict:
    """Wyszukuje lokalne dokumenty po fragmencie tytułu.

    Args:
        query: Fraza mająca co najmniej trzy znaki po usunięciu spacji.
        limit: Maksymalna liczba zwracanych tytułów, od 1 do 20.

    Returns:
        Słownik ze statusem, listą wyników i ich całkowitą liczbą,
        albo ze statusem error i komunikatem przy błędnych argumentach.
    """
    if not isinstance(query, str) or len(query.strip()) < 3:
        return {"status": "error", "message": "Podaj co najmniej trzy znaki"}

    if isinstance(limit, bool) or not isinstance(limit, int) or not 1 <= limit <= 20:
        return {"status": "error", "message": "Limit musi być liczbą od 1 do 20"}

    titles = ["Python basics", "ADK tools", "Python functions", "API integration"]
    matches = search_catalog(titles, query)
    return {
        "status": "ok",
        "results": matches[:limit],
        "total": len(matches),
    }


print(search_documents("python", 1))
# {'status': 'ok', 'results': ['Python basics'], 'total': 2}
print(search_documents("rust"))
# {'status': 'ok', 'results': [], 'total': 0}
print(search_documents("py"))
# {'status': 'error', 'message': 'Podaj co najmniej trzy znaki'}

assert search_documents(" ADK ")["results"] == ["ADK tools"]
assert search_documents("python", 0)["status"] == "error"
```

Wynik jest słownikiem, który łatwo przekazać do systemu agentowego. Brak wyników ma status `ok` i pustą listę, więc odbiorca rozpoznaje prawidłowe, lecz bezowocne wyszukiwanie. Błędny argument ma status `error` z konkretnym powodem. Filtrowanie tytułów korzysta z osobnej funkcji, którą można sprawdzić niezależnie.

Po przejściu modułów 3–5 wrócimy do narzędzi z modelami danych, obsługą API, asynchronicznością i logowaniem. W module 6 udostępnimy funkcję w ADK jako Function Tool i zobaczymy ją w pełnym przepływie z modelem.

## Dokumentacja do dalszego czytania

- [Python 3.11 — definiowanie funkcji i rodzaje argumentów](https://docs.python.org/3.11/tutorial/controlflow.html#defining-functions)
- [Python 3.11 — zasięgi i przestrzenie nazw](https://docs.python.org/3.11/tutorial/classes.html#python-scopes-and-namespaces)
- [Python 3.11 — functools.wraps](https://docs.python.org/3.11/library/functools.html#functools.wraps)
- [Python 3.11 — błędy i wyjątki](https://docs.python.org/3.11/tutorial/errors.html)
- [Google ADK — Function Tools](https://adk.dev/tools/function-tools/)

## Pytanie sprawdzające

Zaprojektuj funkcję `filter_events(events: list[dict], *, status: str, limit: int = 10) -> dict`. Ma przyjmować listę zdarzeń ze stringowym polem `status`, wybrać zdarzenia o podanym statusie, zachować ich kolejność i zwrócić liczbę wszystkich dopasowań oraz maksymalnie `limit` wyników. Przyjmij, że `limit` musi być liczbą całkowitą z zakresu 1–100, a `status` należy do `"ok"` lub `"error"`. Nie mutuj przekazanej listy.

Napisz kod i docstring. Wyjaśnij:

- dlaczego po `*` parametry muszą być nazwane i jak prawidłowo wywołać funkcję;
- która część sprawdza kontrakt, a która przetwarza dane;
- jak odróżnisz brak pasujących zdarzeń od niepoprawnego argumentu.
