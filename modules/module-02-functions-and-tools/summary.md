# Podsumowanie — Funkcje i tools mindset

## Najważniejsze pojęcia

- `def` tworzy obiekt funkcji, a wywołanie wykonuje jej ciało.
- `return` przekazuje wartość wywołującemu. Bez jawnego wyniku funkcja zwraca `None`.
- Parametry określają interfejs funkcji, a argumenty są wartościami przekazywanymi podczas wywołania.
- `*` i `/` w podpisie definiują, jak wolno przekazać dane. `*args` i `**kwargs` zbierają dodatkowe argumenty, a gwiazdki podczas wywołania rozpakowują dane.
- Funkcje mają własne zasięgi nazw. Przekazywanie mutowalnych obiektów może prowadzić do współdzielenia ich stanu.
- Funkcje można przekazywać, przechowywać i zwracać. Domknięcie zachowuje dostęp do otaczającego zasięgu, a dekorator opakowuje funkcję.
- Type hints, docstring, walidacja i przewidywalne dane wynikowe wspólnie opisują rzeczywisty kontrakt narzędzia.
- Introspekcja pozwala odczytać podpis oraz metadane funkcji; przy budowaniu schematu dla modelu wybieramy jawne parametry.
- Generator używa `yield` i przechowuje stan pomiędzy kolejnymi pobraniami elementów aż do wyczerpania.

## Ściąga

| Potrzeba | Konstrukcja |
|---|---|
| Parametr z domyślną wartością | `def f(n=5): ...` |
| Obowiązkowy argument nazwany | `def f(*, limit): ...` |
| Wyłącznie pozycyjny parametr | `def f(value, /): ...` |
| Dodatkowe argumenty pozycyjne | `def f(*args): ...` |
| Dodatkowe argumenty nazwane | `def f(**kwargs): ...` |
| Rozpakowanie argumentów | `f(*values, **options)` |
| Świeża lista jako domyślny stan | `items=None`, utworzenie listy w ciele |
| Mała funkcja klucza | `sorted(records, key=lambda r: r["score"])` |
| Zachowanie metadanych dekorowanej funkcji | `@wraps(func)` |
| Sygnalizacja błędnej wartości | `raise ValueError("...")` |
| Proste sprawdzenie oczekiwanego wyniku | `assert f(x) == expected` |
| Odczyt podpisu funkcji | `inspect.signature(f)` |
| Ustalenie części argumentów | `functools.partial(f, fixed)` |
| Generator i pobranie kolejnej wartości | `yield item`, `next(iterator)` |

## Checklista

- [ ] Potrafię zdefiniować i wywołać funkcję oraz rozumiem jej zwracaną wartość.
- [ ] Rozróżniam argumenty pozycyjne, nazwane i domyślne.
- [ ] Potrafię użyć `*args`, `**kwargs` oraz rozpakować argumenty.
- [ ] Rozumiem zasięg lokalny i otaczający oraz wpływ mutacji przekazanego obiektu.
- [ ] Umiem uniknąć pułapki mutowalnych wartości domyślnych.
- [ ] Potrafię przekazać funkcję jako callback i napisać proste domknięcie.
- [ ] Rozumiem podstawowy dekorator i rolę `wraps`.
- [ ] Potrafię zdefiniować jasny podpis i docstring narzędzia.
- [ ] Rozpoznaję przypadki poprawne i błędne, testuję je bez udziału modelu.
- [ ] Umiem wskazać części czystej logiki i operacje wpływające na stan.
- [ ] Potrafię odczytać rodzaje parametrów i wyjaśnić, które pola trafią do schematu narzędzia.
- [ ] Wiem, kiedy generator zaczyna wykonywanie, wznawia się i zostaje wyczerpany.

## Do powtórki

- Zasięgi nazw, mutowalne obiekty i moment obliczania wartości domyślnych.
- Różnica między przekazaniem funkcji i przekazaniem wyniku jej wywołania.
- Znaczenie `return` oraz zachowanie dekoratorów w kontekście sygnatury.
- Kontrakty narzędzi, typy parametrów i rozróżnianie poprawnego pustego rezultatu od błędu.

## Najczęstsze błędy

- Brak `return`, mimo że wynik ma zasilić kolejny etap.
- Zamiana poprawnej wartości 0 lub `False` na domyślną przez pochopne użycie `or`.
- Zakładanie, że przypisanie w funkcji i mutacja obiektu są tym samym.
- Przekazanie wyniku funkcji zamiast callbacka.
- Zbyt ogólna sygnatura narzędzia, z której nie wynika, jak go użyć.
- Traktowanie adnotacji typu jako automatycznej walidacji w runtime.

## Most do następnego modułu

Jeżeli kilka funkcji korzysta z tych samych danych, stanu lub konfiguracji, możesz przekazywać je jawnie w argumentach. W niektórych sytuacjach wygodniej będzie zbudować obiekt, który grupuje dane i operacje oraz kontroluje ich użycie.

Moduł 3 pokaże klasy, metody, kompozycję i dataclasses. Rozwiniemy wiedzę o referencjach oraz funkcjach, aby świadomie modelować narzędzia i stan agenta.

Pytanie na kolejny moduł — gdyby każde wywołanie wyszukiwarki musiało korzystać z własnego, wczytanego wcześniej katalogu dokumentów, w jaki sposób przechowywałbyś katalog pomiędzy wywołaniami?
