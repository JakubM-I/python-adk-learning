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
