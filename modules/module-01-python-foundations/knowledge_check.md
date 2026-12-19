# Sprawdzenie wiedzy — Python foundations for JS developer

## Pytania otwarte

1. Własnymi słowami wyjaśnij różnicę między mutacją obiektu a stworzeniem nowej wartości.
2. Dlaczego w kodzie integrującym narzędzie agenta lepiej używać `payload.get("x")` niż `payload["x"]` w wielu miejscach?
3. Kiedy comprehension poprawia kod, a kiedy już go pogarsza?
4. Jakie 2 różnice między Pythonem i JavaScriptem najbardziej wpływają na Twój styl pisania kodu?

## Krótkie scenariusze

1. Dostajesz `tags = ["AI", " ai ", "", "tools"]`. Napisz jedną linię, która da czystą listę lowercase bez pustych.
2. Funkcja modyfikuje przekazaną listę argumentem i "psuje" dane w innym miejscu aplikacji. Jak to szybko zdiagnozować?
3. W payloadzie `limit` przychodzi jako string. Jakie ryzyko niesie bezpośrednie `int(payload["limit"])` bez walidacji?

## Co by było gdyby

1. Co jeśli zamiast `list` na `tags` użyjesz od razu `set` i oddasz go z funkcji? Co zyskujesz, co tracisz?
2. Co jeśli wszystkie transformacje wrzucisz do jednej wielkiej comprehension? Jakie skutki dla czytelności i debugowania?
3. Co jeśli w kilku miejscach kodu kopiujesz słownik przez zwykłe przypisanie? Jakie to może dać trudne do wykrycia błędy?

## Typowe błędy do rozpoznania

1. `def add_tag(tag, tags=[]): ...`.
   Co jest błędem i jak poprawić?
2. `if value is "ok": ...`.
   Dlaczego to jest ryzykowne i co powinno być zamiast tego?
3. `clean = raw_tags` i później `clean.append(...)`.
   Czemu to może mutować dane wejściowe?

## Samoocena
- Co umiem dobrze
- Co jeszcze jest niejasne
- Co chcę doprecyzować

## Mini zadanie aktywne

Napisz krótką odpowiedź (5-8 zdań):
- jakie 3 zasady z modułu wdrożysz od razu w swoim kodzie,
- jaki błąd z listy pułapek jest dla Ciebie najbardziej prawdopodobny,
- jak go unikniesz w praktyce.

## Dodatkowe pytania otwarte

1. Czym różnią się `None`, `""`, `0` i brak klucza w słowniku? Jak rozpoznasz każdy z przypadków?
2. Jak zachowują się `if []` w Pythonie oraz `if ([])` w JavaScripcie? Podaj możliwy błąd podczas przenoszenia kodu.
3. Kiedy tuple będzie wygodniejsza niż list, a kiedy potrzebujesz mutowalnej kolekcji?

## Dodatkowe krótkie scenariusze

1. Dane `records = ["b", "a", "c"]` są współdzielone przez dwa kroki workflow. Jeden krok potrzebuje posortowanej listy, ale kolejność oryginału ma zostać zachowana. Jakiej operacji użyjesz?
2. Masz `a = {"config": {"limit": 5}}` oraz `b = a.copy()`. Co nastąpi po `b["config"]["limit"] = 1`? Jak uzyskasz niezależne konfiguracje?
3. Dostajesz listę nazw narzędzi z powtórzeniami. Jak usuniesz powtórzenia, jeżeli istotna jest kolejność pierwszych wystąpień?
4. Co zmieni się w `zip(names, durations, strict=True)`, jeśli lista czasów jest krótsza od listy nazw? Kiedy taki tryb jest uzasadniony?

## Dodatkowe typowe błędy do rozpoznania

1. `tags = tags.sort()`. Co po tej instrukcji wskazuje nazwa `tags` i jak zachować listę?
2. `enabled = bool("False")`. Przewidź wynik i wyjaśnij, czy to bezpieczna konwersja flagi pochodzącej z formularza.
3. Import pliku `main.py` uruchamia polecenia demonstracyjne na najwyższym poziomie. Jak odróżnisz import od bezpośredniego uruchomienia pliku?
