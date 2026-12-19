# Ćwiczenia — Python foundations for JS developer

Rekomendowana kolejność przerabiania według trudności: 1, 2, 7, 8, 3, 4, 9, 10, 5, 11, 12, 6, 13, 14. Numeracja pozostaje stała w platformie.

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
- opcjonalnie po normalizacji usuń duplikaty, zachowując kolejność pierwszych wystąpień bez `set` (sprawdź `dict.fromkeys`).

Oczekiwany efekt:
`['api', 'adk', 'tool', 'api']`

Dla rozszerzenia oczekiwany wynik to `['api', 'adk', 'tool']`.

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
- Konkretne wartości: `a == b == [1, 2, 3, 4]`, `c == [1, 2, 3]`, `a is b` daje `True`.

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
- obsłuż brak klucza `limit` (domyślnie 5),
- `query` ma być tekstem, brak klucza lub inny typ zgłasza `ValueError`,
- limit musi być liczbą całkowitą lub tekstem możliwym do przekształcenia przez `int`; wartości `bool`, `float`, `None` lub błędny tekst zgłaszają `ValueError`.

Oczekiwany efekt:
- `clean_payload({"query": " ADK "})` → `{"query": "ADK", "limit": 5}`.
- `clean_payload({"query": "ADK", "limit": "20"})` → `{"query": "ADK", "limit": 10}`.
- `clean_payload({"query": "ADK", "limit": -1})` → `{"query": "ADK", "limit": 1}`.
- `clean_payload({"query": "ADK", "limit": "abc"})` oraz `clean_payload({})` zgłaszają `ValueError`.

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
Po uruchomieniu `python main.py` widzisz 3 znormalizowane wyniki. Dla wejść `" ADK "`, `"Python "`, `"  API"` oczekuj kolejno `adk`, `python`, `api`. Przy samym `import main` przykłady się nie wykonują.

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
`{"query": "Agent tools", "tags": ["adk", "ai", "tools"], "tag_count": 3}` dla podanego wejścia.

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
Obie wersje dla danych z ćwiczenia 5 dają identyczny wynik `{"query": "Agent tools", "tags": ["adk", "ai", "tools"], "tag_count": 3}` i zachowują wejściowy payload. Porównanie wskazuje konkretne różnice w możliwości debugowania i czytelności.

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

| Wejście | `get("limit", 5)` | `get("limit") or 5` | `"limit" in data` |
|---|---|---|---|
| `{}` | 5 | 5 | False |
| `{"limit": None}` | None | 5 | True |
| `{"limit": 0}` | 0 | 5 | True |
| `{"limit": 20}` | 20 | 20 | True |

Wyjaśnij, dlaczego `or 5` zastępuje także zero i dlaczego `get` z domyślną wartością zachowuje `None` przy istniejącym kluczu.

### Ćwiczenie 10: Kopia zagnieżdżonej konfiguracji
Cel: rozpoznać współdzielenie obiektów po płytkiej kopii i ochronić dane wejściowe.

Opis:
Masz `settings = {"tags": ["ai"], "limit": 3}`. Zrób kopię płytką i głęboką. Zmień `limit` i dopisz tag w kopii płytkiej. Porównaj oryginał oraz obie kopie. Następnie zaprojektuj nowy wynik zawierający odrębną listę tagów, bez kopiowania całej struktury rekurencyjnie.

Ograniczenia / wskazówki:
- użyj `copy()`, `deepcopy()` i `is` do obserwacji tożsamości;
- w ostatniej wersji kopiuj tylko potrzebne dane.

Oczekiwany efekt:
Kopia płytka współdzieli listę tagów z oryginałem, a kopia głęboka zachowuje początkową zawartość. W ostatniej wersji można zmienić tagi wyniku niezależnie od oryginału.

Przykładowo, po zmianie limitu kopii płytkiej na 7 i dopisaniu `"adk"`, oryginał to `{"tags": ["ai", "adk"], "limit": 3}`, płytka kopia ma `limit=7`, a głęboka kopia zachowuje `{"tags": ["ai"], "limit": 3}`. Jeżeli w rozwiązaniu użyłeś innych nowych wartości, oceń analogiczne zachowanie.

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

## Ćwiczenia praktyczne — dodatkowe zagadnienia

### Ćwiczenie 13: Odczyt i zapis JSON
Cel: połączyć deserializację, dostęp do zagnieżdżonych pól i serializację wyniku.

Opis:
Przetwórz tekst `{"query":"ADK","meta":{"source":"api"},"enabled":true}` na słownik. Przygotuj nowy wynik zawierający `query`, `source` oraz `enabled` i zapisz go jako tekst JSON. Obsłuż także brak `meta` oraz jawny `null` jako wartość `meta`, wybierając źródło `"unknown"`.

Ograniczenia / wskazówki:
- użyj `json.loads()` i `json.dumps()`;
- sprawdź typ zagnieżdżonej wartości przed pobraniem pola.

Oczekiwany efekt:
Po ponownym odczytaniu wynikowego JSON-u powstaje `{"query": "ADK", "source": "api", "enabled": True}`. Jeżeli `meta` to `null` lub brakuje klucza, `source` ma wartość `"unknown"`.

### Ćwiczenie 14: Próby wykonania operacji
Cel: świadomie użyć `while`, warunku zakończenia i ograniczenia liczby prób.

Opis:
Symuluj kolejne wyniki narzędzia jako listę `[False, False, True, False]`. Przechodź po niej za pomocą `while` do pierwszego sukcesu lub maksymalnie trzech prób. Na końcu zwróć słownik z polami `attempts`, `status` (tekst `"ok"` lub `"error"`). Sprawdź również przypadek z samymi nieudanymi próbami i pustą listę.

Ograniczenia / wskazówki:
- pętla nie może odczytywać elementu spoza listy;
- użyj wyrażenia warunkowego do wybrania statusu.

Oczekiwany efekt:
Dla podanych danych otrzymasz `{"attempts": 3, "status": "ok"}`; dla `[False, False, False, False]` → `{"attempts": 3, "status": "error"}`; dla `[]` → `{"attempts": 0, "status": "error"}`.

## Pytanie sprawdzające

W którym ćwiczeniu najłatwiej przypadkowo zmutować dane wejściowe i jak temu zapobiec?
