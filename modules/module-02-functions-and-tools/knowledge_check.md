# Sprawdzenie wiedzy — Funkcje i tools mindset

## Pytania otwarte

1. Co tworzy instrukcja `def` i kiedy wykonuje się ciało funkcji?
2. Wyjaśnij różnicę między parametrem i argumentem oraz podaj przykład obu.
3. Czym różnią się `return` i `print` z punktu widzenia kolejnego kroku workflow?
4. Dlaczego funkcja z mutowalną wartością domyślną może zachować stan między wywołaniami?
5. Czym różnią się metadane typu (type hints) od walidacji danych w runtime?
6. Co powinno znaleźć się w docstringu funkcji, którą agent będzie mógł wywołać?

## Krótkie scenariusze

1. Dla podpisu `def f(query, limit=5, *, debug=False): ...` oceń poprawność wywołań `f("ADK", debug=True)`, `f("ADK", 2, True)` oraz `f(limit=2)`.
2. Masz `args = ["ADK", 3]` i `kwargs = {"query": "ADK", "limit": 3}`. Jak przekazać obie struktury osobno do funkcji `search(query, limit)`?
3. Co zwróci funkcja `def f(): print("ok")` i co wyświetli `print(f())`?
4. Masz `tools = {"search": search_documents}`. Jak wywołasz funkcję przechowywaną pod nazwą `"search"`? Jak różni się to od zapisania w słowniku wyniku wywołania?
5. Dla `sorted(records, key=lambda x: x["score"])` wyjaśnij rolę funkcji `lambda` i podaj odpowiednik używający zwykłej `def`.
6. Jak przekażesz do funkcji `clip(value, /, *, minimum, maximum)` wartość 25 i zakres 1–20?

## Co by było gdyby

1. Co się stanie, jeżeli funkcja otrzyma listę `tags` i wykona `tags.append("adk")`? A co jeśli wykona `tags = ["adk"]`?
2. Co jeśli dekorator wywołuje oryginalną funkcję, ale zapomni użyć `return`? Jak wpłynie to na dalszy workflow?
3. Co się zmieni, jeżeli funkcja tworząca callbacki w pętli zapisuje `lambda: name` zamiast wiązać aktualną wartość `name` przy tworzeniu funkcji?
4. Model wywołał wyszukiwanie i nie znaleziono dokumentów. W innym wywołaniu limit był niepoprawny. Jak ustrukturyzowany wynik pozwoli rozróżnić te zdarzenia?
5. Co tracimy, jeżeli wszystkie narzędzia wystawiają jedynie nieopisane `**kwargs` w miejsce jawnych parametrów?

## Typowe błędy do rozpoznania

1. `def add_item(value, items=[]): items.append(value); return items`. Wskaż problem i sposób naprawy.
2. `def bump(): count = count + 1` przy globalnym `count = 0`. Co stanie się podczas wywołania funkcji i dlaczego?
3. W funkcji przyjmującej `limit: int = 5` wywołujący przekazuje `limit="abc"`. Czy sama adnotacja przerwie wywołanie?
4. `def apply(callback, value): return callback(value)`, a wywołujący podaje `apply(str(123), 456)`. Dlaczego to wywołanie różni się od `apply(str, 456)`?
5. Dekorator bez `functools.wraps` zmienił nazwę opakowanej funkcji na `wrapper`. Jak może to utrudnić pracę narzędzia analizującego podpis funkcji?
6. Wyszukiwarka przechwytuje wszystkie wyjątki i zawsze zwraca pustą listę. Dlaczego mógłbyś pomylić awarię z poprawnym wynikiem?

## Samoocena

- Czy potrafisz samodzielnie przeczytać podpis funkcji i wymienić poprawne sposoby jej wywołania?
- Czy potrafisz przewidzieć, jak wywołanie funkcji wpłynie na przekazane mutowalne dane?
- Który element (domknięcia, argumenty zmienne, dekoratory lub kontrakty) wymaga jeszcze przećwiczenia?

## Mini zadanie aktywne

Zaprojektuj podpis i docstring narzędzia `get_document_summary`, które przyjmuje identyfikator dokumentu oraz opcjonalną maksymalną długość streszczenia. Podaj trzy poprawne przykłady wywołania i opis zwracanych danych w razie sukcesu, braku dokumentu oraz błędnego limitu. Napisz także, jak sprawdziłbyś samodzielnie funkcję bez udziału LLM.

## Przewidź wynik

1. Co zwróci i wypisze poniższy program?

```python
def describe(value):
    print(value.upper())

print(describe("adk"))
```

2. Przewidź wynik wywołania funkcji i wyjaśnij zachowanie rozpakowania.

```python
def search(query, limit=5):
    return query, limit

options = {"query": "ADK", "unknown": True}
try:
    print(search(**options))
except TypeError:
    print("TypeError")
```

3. Co zwrócą oba callbacki i dlaczego?

```python
def callbacks():
    result = []
    for name in ["search", "review"]:
        result.append(lambda: name)
    return result

print([callback() for callback in callbacks()])
```

4. Dlaczego wynik opakowanej funkcji różni się od wyniku oryginału?

```python
def announce(func):
    def wrapper(*args, **kwargs):
        print("start")
        func(*args, **kwargs)
    return wrapper

@announce
def normalize(text):
    return text.lower()

print(normalize("ADK"))
```

5. Podaj trzy linie wyniku. Dlaczego drugie i trzecie wywołanie `list` różnią się?

```python
def steps():
    yield "search"
    yield "review"

stream = steps()
print(next(stream))
print(list(stream))
print(list(stream))
```

6. Wypisz obie listy nazw parametrów. Jakie pola może sensownie udostępnić modelowi uproszczony schemat narzędzia i które są wymagane?

```python
from inspect import Parameter, signature

def search(query: str, limit: int = 5, *args, **kwargs):
    return query

parameters = signature(search).parameters
print(list(parameters))
print([
    name for name, argument in parameters.items()
    if argument.kind in (Parameter.POSITIONAL_OR_KEYWORD, Parameter.KEYWORD_ONLY)
])
```

## Kryteria dobrej odpowiedzi

Poniższe kryteria służą do samodzielnej weryfikacji po udzieleniu odpowiedzi.

### knowledge-check-1
- `def` tworzy obiekt funkcji i wiąże go z nazwą.
- Ciało standardowej funkcji wykonuje się po wywołaniu, nie przy samej definicji (generator ma dodatkowo leniwy przebieg).

### knowledge-check-2
- Parametr to nazwa w podpisie funkcji, argument to wartość przekazana podczas wywołania.
- Własny poprawny przykład definicji i jej wywołania.

### knowledge-check-3
- `return` przekazuje wartość wywołującemu i kończy funkcję.
- `print` wyświetla wartość, lecz zwraca `None`; samo logowanie nie zasili kolejnego kroku danymi.

### knowledge-check-4
- Obiekt domyślny jest tworzony przy definicji i może być współdzielony przez wywołania.
- Wzorzec z `None` i inicjalizacją wewnętrzną pozwala tworzyć niezależne obiekty.

### knowledge-check-5
- Adnotacje opisują oczekiwany typ i wspierają analizę oraz introspekcję.
- Interpreter nie odrzuca standardowego wywołania wyłącznie na podstawie adnotacji; walidacja wymaga kodu lub odpowiedniego mechanizmu.

### knowledge-check-6
- Konkretna informacja o przeznaczeniu narzędzia oraz znaczeniu i ograniczeniach parametrów.
- Opis danych zwracanych przy sukcesie, braku wyników i oczekiwanym błędzie.

### knowledge-check-7
- `f("ADK", debug=True)` jest poprawne (limit domyślny).
- Pozostałe wywołania są błędne, odpowiednio z powodu pozycyjnego przekazania `debug` oraz braku `query`.

### knowledge-check-8
- `search(*args)` przekazuje argumenty pozycyjne.
- `search(**kwargs)` przekazuje argumenty po nazwach; oba wywołania wiążą query i limit.

### knowledge-check-9
- Program wypisuje kolejno `ok` i `None`.
- Ciało funkcji wyświetla tekst, ale nie ma `return` z wartością.

### knowledge-check-10
- Przykład wywołania `tools["search"]("ADK")` przy odpowiednim podpisie.
- Słownik przechowuje obiekt funkcji, który można później wywołać; zapis wyniku wywołania przechowywałby rezultat jednego przebiegu.

### knowledge-check-11
- `key` przyjmuje funkcję zwracającą pole `score` każdego elementu.
- Nazwana funkcja `def` zwraca to samo pole i jest przekazana przez nazwę bez nawiasów.

### knowledge-check-12
- `clip(25, minimum=1, maximum=20)` przekazuje wartość pozycyjnie i granice przez nazwy.
- Wyjaśnienie roli `/` i samodzielnego `*` w podpisie.

### knowledge-check-13
- `append` mutuje przekazaną listę, co zobaczy wywołujący.
- Przypisanie do lokalnego parametru zmienia jego powiązanie z obiektem.

### knowledge-check-14
- Funkcja oryginalna może wykonać się poprawnie, ale wrapper zwróci `None`.
- Dekorator musi przekazać wynik, jeśli kontrakt opakowywanej funkcji ma zostać zachowany.

### knowledge-check-15
- Domknięcie odczytuje nazwę z otaczającego zasięgu podczas wywołania, więc callbacki mogą zwrócić ostatnią wartość.
- Wskazanie związania wartości argumentem domyślnym lub osobnej fabryki funkcji.

### knowledge-check-16
- Brak dopasowań to poprawny stan, np. `status: ok` i pusta lista.
- Błędny limit to `status: error` z komunikatem przyczyny.

### knowledge-check-17
- Nieopisane argumenty utrudniają poznanie wymaganych nazw i typów.
- ADK nie wystawia parametrów zmiennych w schemacie dla modelu, dlatego potrzebne są jawne pola.

### knowledge-check-18
- Domyślna lista pozostaje współdzielona podczas wywołań bez argumentu.
- Poprawka: `None` i nowa lista przy braku argumentu, jawna decyzja o mutowaniu lub kopiowaniu przekazanej listy.

### knowledge-check-19
- Zapis sprawia, że Python traktuje `count` jako nazwę lokalną.
- Próba odczytania przed przypisaniem zgłasza `UnboundLocalError`; można przekazać i zwrócić stan jawnie.

### knowledge-check-20
- Sama adnotacja nie przerwie wywołania z tekstem.
- Sprawdzenie typu i zakresu należy do funkcji lub mechanizmu walidacji.

### knowledge-check-21
- `str(123)` zwraca string przed wejściem do `apply`, więc jego próba wywołania powoduje `TypeError`.
- `apply(str, 456)` przekazuje funkcję i zwraca `"456"`.

### knowledge-check-22
- Wrapper może przesłonić nazwę, docstring i podpis funkcji.
- `functools.wraps` zachowuje metadane oraz informację o oryginalnej funkcji ważną dla introspekcji.

### knowledge-check-23
- Pusta lista oznaczałaby zarówno poprawny brak danych, jak i awarię.
- Oczekiwany błąd trzeba odróżnić od wyniku, a niespodziewany wyjątek powinien zachować diagnostykę.

### knowledge-check-24
- Wskazanie konkretnego podpisu i co najmniej dwóch poprawnych form jego wywołania.
- Rozpoznanie parametrów wymaganych, domyślnych i takich, które muszą być przekazane po nazwach.

### knowledge-check-25
- Podanie przykładu mutacji danych podczas wywołania, wraz z przewidywanym stanem wejścia.
- Wskazanie sposobu utworzenia niezależnego wyniku, jeżeli kontrakt nie przewiduje mutacji.

### knowledge-check-26
- Wskazanie jednego obszaru, w którym nadal potrzebujesz praktyki, z konkretnym przykładem.
- Opis zadania lub ćwiczenia, które pozwoli sprawdzić zrozumienie.

### knowledge-check-27
- Jawna sygnatura oraz docstring opisujący parametry, opcjonalność i reguły walidacji.
- Trzy poprawne przykłady wywołania i przewidywalne formaty zwracanych danych.
- Sposób samodzielnej weryfikacji sukcesu, braku dokumentu i błędnego wejścia.

### knowledge-check-28
- Wynik to kolejno `ADK` i `None`.
- `print` wewnątrz samej funkcji nie oznacza zwrócenia tekstu.

### knowledge-check-29
- Program wypisuje `TypeError`.
- `**options` przekazuje nazwane argumenty, a funkcja nie przyjmuje klucza `unknown`.

### knowledge-check-30
- Wynik to `['review', 'review']`.
- Callbacki odczytują tę samą nazwę z otaczającego zasięgu po zakończeniu pętli.

### knowledge-check-31
- Program wypisuje `start` i `None`.
- Wrapper wywołuje oryginalną funkcję, ale ignoruje jej wynik i nie ma własnego `return`.

### knowledge-check-32
- Program wypisuje kolejno `search`, `['review']` oraz `[]`.
- `next` konsumuje pierwszą wartość, pierwsze `list` pozostałą, a generator jest już wyczerpany.

### knowledge-check-33
- Pierwsza lista to `['query', 'limit', 'args', 'kwargs']`, druga `['query', 'limit']`.
- Jawne nazwane pola trafiają do opisu dla modelu, `query` jest wymagane, `limit` ma wartość domyślną, a parametry zmienne są pomijane.
