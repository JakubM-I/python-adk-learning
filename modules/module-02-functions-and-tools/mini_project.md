# Mini projekt — Lokalny katalog dokumentów jako narzędzie

## Cel projektu

Zbuduj mały moduł Pythona zawierający funkcje do wyszukiwania dokumentów według frazy i tagu oraz publiczne narzędzie z czytelnym kontraktem. Przetestujesz je lokalnie i przygotujesz do przyszłego wykorzystania w ADK.

## Kontekst praktyczny

Agent, który rozmawia z użytkownikiem o Pythonie, może chcieć wyszukać materiały. Model powinien móc przekazać nazwane argumenty do narzędzia i odczytać z wyniku trafienia lub informację o błędnym wejściu. Na tym etapie symulujemy katalog w pamięci, bez zapytań HTTP i modelu językowego.

Przyjmij następujące dane testowe:

```python
documents = [
    {"id": "p1", "title": "Python basics", "tags": ["python"]},
    {"id": "a1", "title": "ADK tools", "tags": ["adk", "tools"]},
    {"id": "p2", "title": "Python functions", "tags": ["python", "tools"]},
    {"id": "a2", "title": "ADK workflow", "tags": ["adk"]},
]
```

## Wymagania

Przygotuj trzy funkcje o następujących rolach:

- funkcja pomocnicza normalizująca tekst do porównania;
- funkcja filtrująca listę dokumentów według frazy oraz opcjonalnego tagu;
- publiczna funkcja narzędzia `search_learning_documents(query: str, tag: str | None = None, limit: int = 5) -> dict`, korzystająca z dwóch poprzednich funkcji.

### Kontrakt wejścia

- `query` jest stringiem, co najmniej trzy znaki po przycięciu spacji;
- `tag` to `None` (dowolny tag) albo niepusty string. Dopasowanie tagu jest dokładne po normalizacji;
- `limit` to liczba całkowita od 1 do 20, z wykluczeniem wartości bool.

Fraza pasuje, jeśli znajduje się w tytule po zamianie obu tekstów na małe litery. Jeżeli podano tag, dokument musi jednocześnie pasować do frazy i posiadać dany tag. Zachowaj kolejność katalogu.

### Kontrakt wyjścia

Dla poprawnego wejścia:

```python
{
    "status": "ok",
    "results": [],  # ograniczona lista pasujących dokumentów
    "total": 0,     # liczba wszystkich dopasowań przed ograniczeniem
}
```

Dla błędnego wejścia:

```python
{"status": "error", "message": "Krótki opis problemu"}
```

Brak wyników jest poprawnym rezultatem. Dane wynikowe nie mogą mutować katalogu źródłowego podczas filtrowania. Zadbaj również, aby modyfikowanie zwróconych rekordów i ich list tagów przez wywołującego nie zmieniało katalogu (np. zbuduj niezależne struktury lub skopiuj zagnieżdżone dane).

Dodaj do publicznego narzędzia docstring opisujący cel oraz zasady argumentów i wyniku.

### Przypadki testowe

| Wywołanie | Oczekiwany rezultat |
|---|---|
| `search_learning_documents(" python ")` | Status ok, dokumenty p1 i p2, total 2 |
| `search_learning_documents("python", tag="TOOLS")` | Status ok, dokument p2, total 1 |
| `search_learning_documents("ADK", limit=1)` | Status ok, dokument a1, total 2 |
| `search_learning_documents("rust")` | Status ok, pusta lista, total 0 |
| `search_learning_documents("a")` | Status error (zbyt krótka fraza) |
| `search_learning_documents("python", tag="")` | Status error (pusty tag) |
| `search_learning_documents("python", limit=True)` | Status error (bool) |
| `search_learning_documents("python", limit=21)` | Status error (limit spoza zakresu) |

## Kroki realizacji

1. Utwórz lokalnie plik `document_tools.py` z danymi i funkcjami. Zacznij od działających pomocników.
2. Zaimplementuj walidację publicznego interfejsu. Zastanów się, jak opisać przewidywalny błąd bez przypadkowego ukrywania błędów w programie.
3. Wywołaj funkcję filtrującą oraz ogranicz liczbę wyników. Zaprojektuj wynik.
4. Dodaj plik `main.py` importujący publiczną funkcję. W bloku `if __name__ == "__main__":` uruchom przypadki testowe, używając prostych asercji.
5. Sprawdź odrębność danych. Pobierz wynik, zmodyfikuj tytuł i tagi jednego zwróconego rekordu, a następnie ponów wyszukiwanie i sprawdź, czy katalog nadal daje początkowe dane.
6. Wyjaśnij, jak docstring i jawne parametry pomagają przyszłemu agentowi wybrać narzędzie oraz przekazać dane.

## Rozszerzenia opcjonalne

- Dodaj parametr nazwany, `sort_by_title: bool = False`, pozwalający sortować wynik według tytułu. Ustal zachowanie także przy limicie i braku wyników.
- Dodaj dekorator informujący o uruchomieniu narzędzia, zachowując podpis przez `wraps`.
- Napisz dodatkową funkcję wyszukującą pojedynczy dokument według identyfikatora, z osobnym kontraktem dla braku dokumentu.

## Kryteria ukończenia

- Publiczna funkcja ma jawne nazwane parametry, typy i zrozumiały docstring.
- Wszystkie przypadki testowe działają, a katalog pozostaje niezależny od zwróconych struktur danych.
- Program rozróżnia brak pasujących dokumentów od niepoprawnego argumentu.
- Można zaimportować i wywołać publiczną funkcję niezależnie od skryptu demonstracyjnego.
- Potrafisz wyjaśnić rolę każdej funkcji i wskazać, która z nich byłaby udostępniona agentowi.

## Pytanie sprawdzające

Które elementy projektu chciałbyś zachować jako proste funkcje, a które należałoby przeprojektować, gdy katalog zacznie pochodzić z zewnętrznego API? Uzasadnij wybór.
