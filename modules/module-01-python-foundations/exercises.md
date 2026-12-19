# Ćwiczenia — Python foundations for JS developer

## Ćwiczenia rozgrzewkowe

### Ćwiczenie 1: Normalizacja listy stringów
Cel: przećwiczyć list comprehension i podstawową obróbkę tekstu.

Opis:
Masz listę:

```python
raw = ["  API", "adk ", "", " Tool ", "API"]
```

Przygotuj nową listę z wartościami:
- bez spacji na brzegach,
- lowercase,
- bez pustych stringów.

Ograniczenia / wskazówki:
- użyj jednej list comprehension,
- nie mutuj listy `raw`.

Oczekiwany efekt:
`['api', 'adk', 'tool', 'api']`

### Ćwiczenie 2: Mutowalność w praktyce
Cel: zrozumieć różnicę między kopią referencji a kopią danych.

Opis:
Utwórz listę `a = [1, 2, 3]`, potem:
- `b = a`
- `c = a.copy()`

Dodaj `4` do `b` i sprawdź wartości `a`, `b`, `c`.

Ograniczenia / wskazówki:
- wypisz wynik i własnymi słowami opisz, co zaszło.

Oczekiwany efekt:
- `a` i `b` mają ten sam stan,
- `c` zostaje bez zmiany.

## Ćwiczenia średnie

### Ćwiczenie 3: Czyszczenie payloadu narzędzia
Cel: użyć `dict`, `.get()`, konwersji typów i walidacji.

Opis:
Napisz funkcję `clean_payload(payload: dict) -> dict`, która:
- pobiera `query` i przycina spacje,
- pobiera `limit` i konwertuje do `int`,
- jeśli `limit` < 1 ustaw 1,
- jeśli `limit` > 10 ustaw 10,
- zwraca nowy słownik.

Ograniczenia / wskazówki:
- nie mutuj wejściowego `payload`,
- obsłuż brak klucza `limit` (domyślnie 5).

Oczekiwany efekt:
Funkcja daje stabilny, bezpieczny wynik nawet dla nieidealnych danych wejściowych.

### Ćwiczenie 4: Importy i podział kodu
Cel: przećwiczyć podstawowe importy i organizację plików.

Opis:
Utwórz dwa pliki:
- `text_utils.py` z funkcją `normalize(text: str) -> str`,
- `main.py`, który importuje `normalize` i używa jej na 3 przykładach.

Ograniczenia / wskazówki:
- użyj `from text_utils import normalize`,
- w `main.py` dodaj blok `if __name__ == "__main__":`.

Oczekiwany efekt:
Po uruchomieniu `python main.py` widzisz 3 znormalizowane wyniki.

## Ćwiczenia praktyczne

### Ćwiczenie 5: Unikalne tagi do wyszukiwarki
Cel: połączyć `list`, `set`, `dict` i sortowanie.

Opis:
Masz payload:

```python
payload = {
    "query": "  Agent tools  ",
    "tags": ["AI", "tools", "ai", "", " ADK "]
}
```

Napisz funkcję, która zwraca:
- `query` bez spacji,
- `tags` jako unikalną, posortowaną listę lowercase,
- `tag_count` jako liczbę tagów po czyszczeniu.

Ograniczenia / wskazówki:
- zrób to w max 12 liniach kodu (bez pustych linii),
- użyj przynajmniej jednej comprehension.

Oczekiwany efekt:
Stabilny format wejścia gotowy pod kolejne kroki workflow agenta.

### Ćwiczenie 6: Co by było gdyby
Cel: sprawdzić rozumienie kompromisów czytelność vs skrótowość.

Opis:
Przepisz rozwiązanie z ćwiczenia 5 na dwa sposoby:
- wersja "krótka" (maksymalnie zwięzła),
- wersja "czytelna" (bardziej jawna, z krokami pośrednimi).

Ograniczenia / wskazówki:
- porównaj obie wersje w 4-6 zdaniach,
- wskaż, którą wybrał(a)byś do kodu produkcyjnego i dlaczego.

Oczekiwany efekt:
Świadoma decyzja projektowa, a nie tylko działający kod.

## Ćwiczenia rozgrzewkowe uzupełniające

### Ćwiczenie 7: Czy wartość jest pusta?
Cel: odróżniać brak danych, wartości fałszywe i niepuste wartości.

Opis:
Przewidź, a następnie uruchom kod, który dla każdej wartości z listy `[None, 0, "0", "", " ", [], [0], False]` wyświetla jej reprezentację, typ i wynik `bool()`.

Ograniczenia / wskazówki:
- wykorzystaj pętlę `for`;
- sprawdź różnicę między `value is None` a `not value`.

Oczekiwany efekt:
`None`, `0`, pusty string, pusta lista i `False` dają fałsz w warunku. Wyjaśnij, dlaczego pozostałe wartości są prawdziwe.

### Ćwiczenie 8: Fragment kolejki narzędzi
Cel: przećwiczyć indeksowanie, slicing i metody list.

Opis:
Masz listę `["load", "search", "summarize", "save"]`. Wyświetl dwa środkowe kroki, ostatni element oraz nową kolejkę bez pierwszego kroku. Do kopii kolejki dopisz `"notify"`.

Ograniczenia / wskazówki:
- użyj indeksów, slice i `append()`;
- sprawdź stan wejściowej listy.

Oczekiwany efekt:
Środkowe kroki to `["search", "summarize"]`, ostatni to `"save"`, a wejściowa lista zachowuje cztery elementy. Kopia kolejki bez pierwszego kroku zawiera również `"notify"`.

## Ćwiczenia średnie uzupełniające

### Ćwiczenie 9: Brak limitu a zerowy limit
Cel: rozróżniać brakujący klucz, `None` oraz poprawne wartości fałszywe.

Opis:
Porównaj zachowanie `data.get("limit", 5)`, `data.get("limit") or 5` oraz `"limit" in data` dla wejść `{}`, `{"limit": None}`, `{"limit": 0}` i `{"limit": 20}`. Dla tej aplikacji tylko brak klucza ma przyjąć domyślną wartość 5.

Ograniczenia / wskazówki:
- wypisz trzy wartości dla każdego wejścia;
- wskaż, które podejście respektuje zero i `None` jako odrębne przypadki.

Oczekiwany efekt:
Potrafisz wyjaśnić, dlaczego `or 5` zastępuje także zero i dlaczego `get` z domyślną wartością zachowuje `None` przy istniejącym kluczu.

### Ćwiczenie 10: Kopia zagnieżdżonej konfiguracji
Cel: rozpoznać współdzielenie obiektów po płytkiej kopii i ochronić dane wejściowe.

Opis:
Masz `settings = {"tags": ["ai"], "limit": 3}`. Zrób kopię płytką i głęboką. Zmień `limit` i dopisz tag w kopii płytkiej. Porównaj oryginał oraz obie kopie. Następnie zaprojektuj nowy wynik zawierający odrębną listę tagów, bez kopiowania całej struktury rekurencyjnie.

Ograniczenia / wskazówki:
- użyj `copy()`, `deepcopy()` i `is` do obserwacji tożsamości;
- w ostatniej wersji kopiuj tylko potrzebne dane.

Oczekiwany efekt:
Kopia płytka współdzieli listę tagów z oryginałem, a kopia głęboka zachowuje początkową zawartość. W ostatniej wersji można zmienić tagi wyniku niezależnie od oryginału.

## Ćwiczenia praktyczne uzupełniające

### Ćwiczenie 11: Dozwolone narzędzia
Cel: przećwiczyć operacje zbiorów i świadomie ustalić kolejność danych wynikowych.

Opis:
Masz `requested = ["search", "write", "search", "review"]` i `allowed = {"search", "review", "summarize"}`. Zwróć słownik z dwoma polami, `accepted` i `rejected`, zawierającymi unikalne, posortowane listy dopuszczonych i odrzuconych nazw z `requested`.

Ograniczenia / wskazówki:
- wykorzystaj przecięcie i różnicę zbiorów;
- zachowaj format wyniku możliwy do serializacji w JSON.

Oczekiwany efekt:
`{"accepted": ["review", "search"], "rejected": ["write"]}`.

### Ćwiczenie 12: Podsumowanie wykonania narzędzi
Cel: połączyć pętlę, słowniki, list comprehension i funkcje agregujące.

Opis:
Otrzymujesz dane:

```python
runs = [
    {"name": "search", "time_ms": 120, "ok": True},
    {"name": "review", "time_ms": 80, "ok": True},
    {"name": "export", "time_ms": 200, "ok": False},
]
```

Przygotuj słownik z nazwami udanych kroków, sumą czasów wszystkich kroków i flagą informującą, czy każdy krok się udał.

Ograniczenia / wskazówki:
- zastosuj filtrowanie i funkcje `sum` oraz `all`;
- sprawdź w osobnym przypadku wejście z pustą listą i ustal, czy ma oznaczać ukończenie workflow.

Oczekiwany efekt:
Dla podanych danych otrzymasz listę `["search", "review"]`, czas `400` i flagę `False`. Wyjaśnij swoje zachowanie dla pustej listy.

## Pytanie sprawdzające

W którym ćwiczeniu najłatwiej przypadkowo zmutować dane wejściowe i jak temu zapobiec?
