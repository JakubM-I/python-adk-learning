# Mini projekt — Python foundations for JS developer

## Cel projektu

Zbudować mały "Input Preprocessor" do narzędzia agenta, który:
- czyści dane wejściowe użytkownika,
- normalizuje strukturę,
- zwraca przewidywalny format gotowy do dalszego workflow.

## Kontekst praktyczny

W realnym ADK tool dostaje dane z promptu, UI lub API.
Te dane często są niepełne, niespójne albo mają zły typ.
Ten mini-projekt symuluje pierwszy krok pipeline'u: "brudne wejście" -> "czyste wejście".

## Wymagania

Napisz funkcję:

```python
def preprocess_tool_input(payload: dict) -> dict:
    ...
```

Wynik ma zawierać pola:
- `user_id`: zawsze jako `str`, domyślnie `"anonymous"`,
- `query`: przycięte spacje, minimalna długość 3 znaki,
- `tags`: lista lowercase, bez pustych, bez duplikatów, posortowana,
- `limit`: `int` w zakresie 1-20 (domyślnie 5),
- `metadata`: słownik z `source` (domyślnie `"unknown"`).

### Reguły dla danych niepełnych i błędnych

Przyjmij następujący kontrakt na potrzeby projektu:

- `query` musi być stringiem o długości co najmniej 3 po `strip()`. Przy braku lub niepoprawnej wartości zgłoś błąd `ValueError` z krótkim komunikatem. W Pythonie `raise ValueError("Niepoprawne zapytanie")` sygnalizuje taki błąd.
- Brak `user_id` daje `"anonymous"`. Jeżeli klucz istnieje, przekształć jego wartość funkcją `str`.
- `tags` domyślnie jest pustą listą. W przypadku elementów innych niż stringi pomiń je. Niepoprawny typ całej listy zgłasza `ValueError`.
- Brak `limit` daje 5. Przyjmij liczbę całkowitą lub string reprezentujący liczbę całkowitą, ogranicz wynik do 1–20. Spacje na brzegach tekstu są akceptowane przez `int`, liczby ujemne obcinamy do 1. Błędne wartości (w tym bool, float i tekst `"5.0"`) zgłaszają `ValueError`.
- `metadata` domyślnie jest pustym słownikiem. Niepoprawny typ zgłasza `ValueError`. Pole `source`, jeśli podane, musi być stringiem.

### Przykładowe przypadki do sprawdzenia

| Wejście | Oczekiwane zachowanie |
|---|---|
| `{"query": "  ADK  "}` | `query="ADK"`, `limit=5`, pusta lista tagów i domyślne pola |
| `{"query": " Tools ", "tags": ["AI", "ai", "", "ADK"], "limit": "50"}` | Tagi `["adk", "ai"]`, limit równy 20 |
| `{"query": "AI"}` | `ValueError`, zbyt krótkie zapytanie |
| `{"query": "Agent", "limit": "abc"}` | `ValueError`, niepoprawny limit |
| `{"query": "Agent", "limit": " 7 "}` | limit równy 7 |
| `{"query": "Agent", "limit": "-3"}` | limit równy 1 |
| `{"query": "Agent", "limit": "5.0"}` | `ValueError`, tekst nie reprezentuje liczby całkowitej |

Zachowanie błędnych przypadków możesz sprawdzić przez uruchomienie ich osobno. Tutaj funkcja jest wewnętrznym pomocnikiem i zgłasza wyjątek. W module 2 zobaczysz, jak publiczne narzędzie może zamienić oczekiwany błąd na ustrukturyzowany wynik ze statusem `error`. Obsługę wyjątków poznamy szerzej w modułach 2 i 4.

## Kroki realizacji

1. Zdefiniuj 2-3 przykładowe payloady testowe (poprawne i błędne).
2. Zaimplementuj funkcję krok po kroku (najpierw `query`, potem `tags`, potem `limit`).
3. Upewnij się, że nie mutujesz wejściowego `payload`.
4. Dodaj prosty blok uruchomieniowy (`if __name__ == "__main__":`) i wydrukuj wynik dla każdego payloadu.
5. Dla jednego przypadku dodaj krótki komentarz: "co by się zepsuło bez normalizacji".

## Rozszerzenia opcjonalne

- Dodaj pole `warnings` z listą ostrzeżeń (np. "limit obcięty do 20").
- Rozbij kod na małe funkcje pomocnicze (`normalize_tags`, `normalize_limit`).
- Dodaj type hints do wszystkich funkcji.

## Kryteria ukończenia

- Poprawne dane dają spójny format wyniku, a błędne są odrzucane według określonego kontraktu.
- Kod jest czytelny i łatwy do testowania.
- Wykorzystujesz elementy z modułu: `dict`, `list`, `set`, mutowalność, importy.
- Potrafisz wyjaśnić, które decyzje poprawiają bezpieczeństwo i przewidywalność toola.

## Pytanie sprawdzające

Którą część projektu najłatwiej "przekombinować" i jak uprościć ją bez utraty jakości?
