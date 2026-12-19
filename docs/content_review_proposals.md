# Propozycje dopracowania treści — moduły 1 i 2

Data przeglądu: 2026-12-19. Zakres: `modules/module-01-python-foundations/` i `modules/module-02-functions-and-tools/` (wszystkie pięć plików) oraz `docs/learning_plan.md` i `docs/glossary.md`.

Dokument zbiera uwagi z przeglądu merytorycznego. Nie zmienia jeszcze plików modułów. Każdą propozycję można wdrożyć osobno w Create mode. Przy wdrażaniu obowiązuje zasada z `content_guidelines.md`: **zachowaj identyfikatory ćwiczeń i kolejność pytań**, bo platforma mogła już zapisać do nich odpowiedzi. Nowe ćwiczenia i pytania dopisuj na końcu sekcji.

Priorytety:

- **P1** — błąd, luka w temacie bazowym albo niespójność, która może wprowadzić w błąd.
- **P2** — wyraźne wzmocnienie dydaktyczne, warte zrobienia przed modułem 3.
- **P3** — rozszerzenie „nice to have”.

---

## 1. Ocena ogólna

Pogłębienie treści się udało. Oba `module.md` mają kompletną strukturę z `AGENTS.md`, sekcje są rozwinięte, a każde zagadnienie kończy się mini-checkiem. Przykłady są bliskie pracy z narzędziami agenta (payload, `limit`, `tags`, `status: ok/error`) i budują jedną spójną historię: od normalizacji wejścia w module 1 do funkcji z kontraktem w module 2.

Sprawdziłem wszystkie bloki `python` z `module.md` i `summary.md` — uruchamiają się bez błędów (Python 3.14 lokalnie). Jedyny wyjątek jest zamierzony: `main.py` z sekcji o importach wymaga pliku `text_utils.py` obok.

Najmocniejsze strony:

- konsekwentne odróżnianie braku klucza, `None`, zera i pustej wartości;
- mutacja traktowana jako część kontraktu funkcji, nie ciekawostka;
- uczciwe wskazanie, że type hints nie walidują danych w runtime;
- rozróżnienie „brak wyników” (`status: ok`, pusta lista) od „błędne wejście” (`status: error`).

Główne obszary do poprawy:

1. **Luki w podstawach składni** — w module 1 brakuje kilku konstrukcji, które pojawią się w każdym kodzie ADK (wyrażenie warunkowe, `while` w przykładzie, `json.loads`, `try/finally`, iteratory i generatory).
2. **Sprawdzenie wiedzy jest głównie otwarte** — brakuje pytań typu „przewidź wynik” z kodem, które plan nauki wymienia wprost.
3. **Brak kluczy odpowiedzi i kryteriów samooceny** — uczący się nie ma jak sprawdzić odpowiedzi bez agenta.
4. **Kilka drobnych niespójności** między `module.md`, ćwiczeniami i mini-projektem.

---

## 2. Uwagi przekrojowe (oba moduły)

### 2.1. P1 — Brak generatorów i iteratorów w całym planie

Plan nauki wspomina tylko *generator expression*. Nigdzie nie ma `yield`, protokołu iteratora ani `for` „pod maską”. To realna luka pod ADK: runner zwraca strumień zdarzeń, który konsumuje się przez `async for event in runner.run_async(...)`. Bez zrozumienia zwykłego generatora `async for` w module 5 i 6 będzie magią.

Propozycja:

- w module 2 dodać sekcję **„12. Generatory — funkcje, które zwracają wartości po kawałku”**: `yield`, leniwe wykonanie, wyczerpanie generatora (drugi `list(gen)` daje `[]`), `next()` i `StopIteration`;
- porównanie z JS: `function*` i `yield` działają niemal identycznie, więc to łatwy most;
- przykład ADK-owy: generator zdarzeń `{"type": "tool_call", ...}`, który konsument filtruje pętlą;
- dopisać temat do `docs/learning_plan.md` w zakresie modułu 2, a w module 5 odwołać się do niego przy `async for`.

### 2.2. P1 — Sprawdzenie wiedzy bez pytań „przewidź wynik”

`learning_plan.md` mówi, że sprawdzenie wiedzy zawiera „pytania, przewidywanie wyniku, rozpoznawanie błędów”. W obu `knowledge_check.md` dominują pytania otwarte typu „wyjaśnij własnymi słowami”. Są dobre do rozmowy z agentem, ale słabo sprawdzają precyzyjne rozumienie.

Propozycja: dodać sekcję **„## Przewidź wynik”** (na końcu pliku, żeby nie zmieniać numeracji) z 5–6 krótkimi fragmentami kodu w każdym module. Przykłady dla modułu 1:

```python
a = {"tags": ["ai"]}
b = {**a}
b["tags"].append("adk")
print(a)
```

```python
print(-7 // 2, -7 % 2)
```

```python
data = {"limit": 0}
print(data.get("limit", 5) or 5, "limit" in data)
```

Dla modułu 2: późne wiązanie w domknięciu, `print(describe(...))`, rozpakowanie `**kwargs` z nieznanym kluczem, wywołanie dekoratora bez `return`.

### 2.3. P1 — Brak klucza odpowiedzi do samodzielnej weryfikacji

Ćwiczenia mają „Oczekiwany efekt”, ale część z nich jest opisowa („Funkcja daje stabilny, bezpieczny wynik…”). `knowledge_check.md` nie ma żadnych wskazówek. Bez agenta-recenzenta uczący się nie wie, czy odpowiedź jest dobra.

Propozycja:

- w każdym ćwiczeniu „Oczekiwany efekt” zapisywać jako **konkretne wywołanie + wynik** albo asercje (`assert clean_payload({}) == {...}`). Dotyczy szczególnie M1 ćw. 3, 5, 6 i M2 ćw. 5, 12;
- do `knowledge_check.md` dodać na końcu zwijaną sekcję **„## Kryteria dobrej odpowiedzi”** — 2–3 punkty, które powinna zawierać odpowiedź, bez gotowego tekstu. Platforma może pokazywać ją dopiero po zapisaniu odpowiedzi (patrz też propozycje UI).

### 2.4. P2 — Rozbudowa słownika pojęć

`docs/glossary.md` ma tylko listę przykładowych haseł bez definicji. Po dwóch modułach jest już ~25 pojęć, do których warto wracać: obiekt i nazwa, mutowalność, hashowalność, truthiness, iterable, comprehension, płytka/głęboka kopia, parametr/argument, keyword-only, LEGB, domknięcie, dekorator, docstring, kontrakt funkcji, funkcja czysta, skutek uboczny, Function Tool.

Propozycja: uzupełnić słownik (1–3 zdania + odnośnik do sekcji modułu). Platforma może później pokazywać definicje jako dymki.

### 2.5. P2 — Wersja Pythona

Kurs deklaruje 3.11+, a lokalnie zainstalowany jest Python 3.14. Wszystkie przykłady działają, ale warto:

- w module 1 dodać jedno zdanie, że przykłady są pisane pod 3.11, a nowsze wersje są zgodne wstecz;
- przy adnotacjach w module 2 wspomnieć (jako ciekawostkę na później), że od 3.14 adnotacje są obliczane leniwie (PEP 649) — `__annotations__` działa tak samo, ale to wyjaśni ewentualne różnice w zachowaniu narzędzi introspekcji;
- linki do dokumentacji zostawić na 3.11, ale dodać notkę, że w razie wątpliwości obowiązuje wersja, której faktycznie używasz.

### 2.6. P2 — Brak „wersji JS” w części przykładów porównawczych

Sekcje „Porównanie z JavaScript” mają dobre tabele, ale tylko po jednym parze przykładów. Najwięcej wartości dałyby porównania tam, gdzie intuicja JS **szkodzi**:

- M1: `==` w Pythonie vs `===` w JS na listach; `and`/`or` zwracające operand (jak `&&`/`||`); `//` i `%` dla liczb ujemnych (inne niż `Math.trunc` i `%` w JS); brak `undefined` — `KeyError` zamiast cichego `undefined`;
- M2: domyślny parametr `[]` (JS: świeży przy każdym wywołaniu, Python: jeden obiekt); `this` vs brak niejawnego kontekstu w funkcjach Pythona; dekorator vs HOC w React (bardzo dobra analogia dla osoby z Reacta).

### 2.7. P3 — Odnośniki do ADK

Link `https://adk.dev/tools/function-tools/` w module 2 warto zweryfikować przy następnej aktualizacji — oficjalna dokumentacja ADK była wcześniej pod `google.github.io/adk-docs`. Zgodnie z `learning_plan.md` interfejs ADK się zmienia, więc linki do ADK powinny mieć datę weryfikacji.

---

## 3. Moduł 1 — Python foundations

### 3.1. Luki w zakresie (P1)

| Brakujący temat | Dlaczego ważny | Gdzie dodać |
|---|---|---|
| Wyrażenie warunkowe `x if cond else y` | Występuje w niemal każdym kodzie normalizującym; odpowiednik `cond ? x : y`. Obecnie nie pojawia się ani razu. | Sekcja 3, po `if/elif/else` |
| Pętla `while` z przykładem | Wspomniana jednym zdaniem, bez kodu. Przyda się przy retry i paginacji. | Sekcja 3, przykład „ponawiaj do 3 prób” |
| `json.loads` i różnice JSON ↔ Python | Pokazane jest tylko `json.dumps`. Uczący się nie widzi, że `true` → `True`, `null` → `None`, a krotka staje się listą. To kluczowe dla payloadów narzędzi. | Sekcja 9 albo nowa mini-sekcja „JSON w dwie strony” |
| `try/finally` i `else` | `try/except/else` jest pokazane bez nazwania roli bloku `else`; `finally` nie ma. | Krótka wzmianka w sekcji 2, pełne omówienie w module 4 |
| Dzielenie całkowite i modulo dla liczb ujemnych | `-7 // 2 == -4` zaskakuje osoby z JS. | Sekcja 2, akapit o `/` i `//` |
| Precyzja `float` (`0.1 + 0.2`) i `round()` (zaokrąglanie bankierskie: `round(2.5) == 2`) | Klasyczna pułapka, ta sama co w JS, ale `round` działa inaczej niż `Math.round`. | Sekcja 2 |
| Dostęp do zagnieżdżonych danych | Odpowiedzi API to zagnieżdżone dicty i listy. Warto pokazać łańcuch `data.get("meta", {}).get("source")` i jego ograniczenia (brak `?.` w Pythonie). | Sekcja 5 |

### 3.2. Rozszerzenia (P2)

- **f-string — formatowanie i debug.** `f"{score:.2f}"`, `f"{name!r}"` i `f"{limit=}"` (wypisuje `limit=5`). Ten ostatni bardzo przyspiesza debugowanie i nie ma odpowiednika w JS.
- **Więcej metod tekstowych.** `startswith`, `endswith`, `replace`, operator `in` dla podciągu, `split(",")` z separatorem. Wszystkie są używane w ćwiczeniach z wyszukiwaniem, a w materiale ich brakuje.
- **`collections.Counter` i `defaultdict`.** Naturalne narzędzia do zliczania tagów i grupowania wyników. Minimum: jeden przykład i wskazanie, że to biblioteka standardowa.
- **`dict.setdefault` vs `get`.** Krótka uwaga przy sekcji 5, bo wygląda podobnie, a mutuje słownik.
- **Złożoność operacji.** Jedno zdanie: `x in list` to przeszukanie całej listy (O(n)), `x in set` / `x in dict` średnio stały czas. Uzasadnia wybór `set` do allowlisty narzędzi.
- **`sorted` z `key` na słownikach.** W module 1 sortujemy tylko proste wartości, a ćwiczenia z rekordami pojawiają się dopiero w module 2. Można dodać zapowiedź z odnośnikiem.

### 3.3. Rozszerzenia (P3)

- `match`/`case` (Python 3.10+) jako czytelny sposób rozgałęzienia po typie zdarzenia (`{"type": "tool_call", ...}`). Dobrze pasuje do modułu 6, ale można dać zapowiedź.
- Operator walrus `:=` — tylko rozpoznawanie w cudzym kodzie, np. `if (clean := value.strip()):` w comprehension.

### 3.4. Niespójności i drobne poprawki (P1/P2)

- **P1 — `knowledge_check.md`, pytanie otwarte 2:** „Dlaczego … lepiej używać `payload.get("x")` niż `payload["x"]` w wielu miejscach?” sugeruje, że `get` jest zawsze lepsze. `module.md` (sekcja 5 i „Kiedy używać”) uczy czegoś innego: `[]` dla pól wymaganych, `get` dla opcjonalnych. Proponowane brzmienie: „Kiedy w kodzie narzędzia wybierzesz `payload["x"]`, a kiedy `payload.get("x", default)`? Podaj po jednym przykładzie.”
- **P1 — Ćwiczenie 3 (`clean_payload`):** nie definiuje zachowania dla `limit="abc"` i brakującego `query`, a „Oczekiwany efekt” jest opisowy. Dopisać 3–4 konkretne przypadki wejście → wynik i zaznaczyć, czy błędny limit ma zgłosić `ValueError`, czy przyjąć wartość domyślną.
- **P2 — Kolejność sekcji w `exercises.md`:** po ćwiczeniach praktycznych 5–6 następują znowu „rozgrzewkowe uzupełniające” 7–8. Krzywa trudności spada w połowie pliku. Bez zmiany numerów można: (a) przenieść całe bloki tak, żeby kolejność nagłówków `##` była rozgrzewka → średnie → praktyczne, a numery ćwiczeń zostały, albo (b) dodać na początku pliku rekomendowaną kolejność przerabiania (1, 2, 7, 8, 3, 4, 9, 10, 5, 11, 12, 6). Opcja (b) jest bezpieczniejsza dla zapisanych postępów.
- **P2 — Ćwiczenie 1** jest prawie identyczne z przykładem w `module.md` (sekcja 8). Można dodać utrudnienie: zachować kolejność i usunąć duplikaty bez `set` (powtórka z `dict.fromkeys`).
- **P2 — Mini-projekt vs przykład ADK:** mini-projekt każe zgłaszać `ValueError`, a „Przykład praktyczny w kontekście ADK” zwraca słownik `{"status": "error"}`. Oba podejścia są poprawne, ale uczący się może nie wiedzieć, dlaczego tu jest inaczej. Wystarczy jedno zdanie w mini-projekcie: „Tutaj funkcja jest wewnętrznym pomocnikiem, więc zgłasza wyjątek. W module 2 zobaczysz, jak publiczne narzędzie zamienia go na ustrukturyzowany błąd.”
- **P2 — Mini-projekt, `limit`:** doprecyzować przypadki brzegowe: `" 7 "` (spacje — `int` je akceptuje), `"-3"` (obcięcie do 1 czy błąd?), `"5.0"` (błąd). Dodać je do tabeli przypadków.
- **P3 — Sekcja 7:** zdanie „To działa jak spread w JS dla zagnieżdżonych danych” warto uzupełnić o `structuredClone` jako odpowiednik `deepcopy` — domyka analogię.

---

## 4. Moduł 2 — Funkcje i tools mindset

### 4.1. Luki w zakresie (P1)

- **Generatory i `yield`** — patrz 2.1. Najważniejsza luka całego kursu na tym etapie.
- **Jak ADK zamienia funkcję na narzędzie — konkretny schemat.** Moduł dobrze mówi, że „nazwa, docstring, typy pomagają frameworkowi opisać narzędzie”, ale nie pokazuje, **jak** ten opis wygląda. Propozycja: dodać mały przykład budujący uproszczony schemat z `inspect.signature` i `__doc__`:

  ```python
  from inspect import signature

  def describe_tool(func) -> dict:
      params = {}
      for name, param in signature(func).parameters.items():
          params[name] = {
              "type": getattr(param.annotation, "__name__", str(param.annotation)),
              "required": param.default is param.empty,
          }
      return {"name": func.__name__, "description": (func.__doc__ or "").strip().splitlines()[0], "parameters": params}
  ```

  Uczący się zobaczy na własne oczy, dlaczego `**kwargs` znika ze schematu, dlaczego zgubione `wraps` psuje opis i dlaczego wartość domyślna czyni parametr opcjonalnym. To spina sekcje 4, 8 i 9 w jedną intuicję.
- **Typ wyniku narzędzia.** Warto dodać jedno zdanie (z odnośnikiem do dokumentacji ADK), że Function Tool w ADK preferuje zwracanie słownika, a wynik innego typu jest opakowywany. Uzasadnia to konwencję `{"status": ..., ...}` stosowaną w całym module.
- **Wczesny `return` (guard clauses).** Przykład `search_documents` stosuje ten wzorzec, ale nigdzie nie jest nazwany. Krótki akapit w sekcji 1 lub 10: walidacja na górze, wcześniejsze wyjście, „szczęśliwa ścieżka” na dole bez zagnieżdżeń.

### 4.2. Rozszerzenia (P2)

- **Dekorator z argumentami** (`@retry(times=3)`) — trzy poziomy funkcji. Pojawi się w ADK i bibliotekach (np. `@app.get("/")` z FastAPI, którego platforma używa). Wystarczy rozpoznanie i jeden przykład.
- **`functools.partial`** jako alternatywa dla domknięcia przy „funkcji z ustaloną konfiguracją”. Ważne: `partial` zachowuje czytelny podpis dla introspekcji lepiej niż `lambda`.
- **Przesłanianie nazw wbudowanych.** Ćwiczenie 3 ma parametr `format`, a sekcja LEGB wspomina nazwy wbudowane bez przykładu. Dobry moment na pokazanie, że `list = [1, 2]` psuje późniejsze `list(...)`. Można dodać to jako pułapkę.
- **Analogia dekorator ↔ Higher-Order Component w React.** Dla osoby z Reacta to najszybsza droga do intuicji: obie konstrukcje biorą „coś wykonywalnego”, opakowują i zwracają wersję z dodatkowym zachowaniem.
- **`raise ... from error`.** Sekcja 10 zamienia wyjątek na wynik, ale gdy trzeba zgłosić własny wyjątek z zachowaniem przyczyny, przyda się `from`. Krótka zapowiedź przed modułem 4.

### 4.3. Rozszerzenia (P3)

- Rekurencja na przykładzie przechodzenia po zagnieżdżonym JSON (np. zebranie wszystkich kluczy `id`). Praktyczna i bliska odpowiedziom API.
- `typing.Callable` do adnotowania callbacków (`key: Callable[[dict], int]`). Obecnie `make_prefixer` i `announce` nie mają typów — można je dodać z komentarzem, że pełne typowanie przyjdzie w module 4.

### 4.4. Niespójności i drobne poprawki

- **P2 — Ćwiczenie 5 (`collect_steps`):** dobrze ćwiczy `*args/**kwargs`, ale nie ma informacji, że taka funkcja **nie nadaje się na publiczne narzędzie ADK** (argumenty zmienne są pomijane w schemacie). Warto dopisać pytanie: „Jak zmienisz podpis, jeśli funkcja ma być narzędziem?”.
- **P2 — Ćwiczenie 12 (`recommend_tools`):** „Puste zapytanie” nie ma zdefiniowanej minimalnej długości, w przeciwieństwie do `search_documents` (min. 3 znaki). Ujednolicić albo świadomie zostawić różnicę i to zaznaczyć.
- **P2 — Sekcja 6 (mutowalna wartość domyślna):** przykład poprawiony zwraca `[*tags, tag]`, więc zmienia kontrakt (przestaje mutować). Tekst to wyjaśnia, ale warto pokazać obie poprawne wersje obok siebie — „zawsze nowa lista” i „mutuję podaną, tworzę nową tylko przy braku” — bo ćwiczenie 6 wymaga pierwszej, a w praktyce spotyka się obie.
- **P3 — Sekcja 9:** `print(search_documents.__annotations__)` pokazuje surowy słownik. Można dodać `help(search_documents)` — ładniejsze wyjście i to samo, co zobaczy autor narzędzia w REPL.

---

## 5. Propozycje dla planu nauki i kolejnych modułów

- **P1** — dopisać generatory (`yield`) do zakresu modułu 2 w `learning_plan.md` (patrz 2.1).
- **P2** — w module 3 przewidzieć `__call__` (obiekt wywoływalny jak funkcja) — domyka temat „funkcje jako obiekty” i bywa używany do narzędzi z konfiguracją.
- **P2** — w module 4 zaplanować `json.loads` z niepoprawnym JSON-em (`json.JSONDecodeError`) jako typowy błąd granicy systemu.
- **P2** — dodać do każdego modułu krótki plik albo sekcję **„Szybka ściąga”** w `summary.md` z najważniejszymi wzorcami kodu do skopiowania. Moduł 2 ma już taką tabelę — moduł 1 jej nie ma.
- **P3** — rozważyć `shared/snippets/` jako miejsce na sprawdzone fragmenty z modułów (normalizacja payloadu, walidacja limitu, szkielet narzędzia), do których odwołują się późniejsze moduły.

---

## 6. Proponowana kolejność wdrożenia

1. Poprawki P1 w istniejących plikach: pytanie 2 w KC modułu 1, doprecyzowanie ćwiczenia 3 modułu 1, kolejność przerabiania ćwiczeń modułu 1.
2. Sekcje „Przewidź wynik” i „Kryteria dobrej odpowiedzi” w obu `knowledge_check.md`.
3. Luki składniowe w module 1 (wyrażenie warunkowe, `while`, `json.loads`, zagnieżdżony dostęp).
4. Sekcja o generatorach w module 2 i przykład `describe_tool` z introspekcją.
5. Rozszerzenia P2, słownik pojęć, aktualizacja `learning_plan.md`.
6. Rozszerzenia P3 przy okazji prac nad modułami 3–4.
