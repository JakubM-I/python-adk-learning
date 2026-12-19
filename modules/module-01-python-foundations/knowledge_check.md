# Sprawdzenie wiedzy — Python foundations for JS developer

## Pytania otwarte

1. Własnymi słowami wyjaśnij różnicę między mutacją obiektu a stworzeniem nowej wartości.
2. Kiedy w kodzie narzędzia wybierzesz `payload["x"]`, a kiedy `payload.get("x", default)`? Podaj po jednym przykładzie i wyjaśnij różnicę.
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

## Przewidź wynik

1. Co wypisze poniższy kod? Wyjaśnij działanie płytkiej kopii.

```python
a = {"tags": ["ai"]}
b = {**a}
b["tags"].append("adk")
print(a)
```

2. Podaj obie wartości. Jak są związane ze sobą?

```python
print(-7 // 2, -7 % 2)
```

3. Przewidź obie wartości i wyjaśnij działanie `or` oraz `in`.

```python
data = {"limit": 0}
print(data.get("limit", 5) or 5, "limit" in data)
```

4. Wypisz wszystkie komunikaty w kolejności i wyjaśnij, kiedy wykonują się bloki `else` oraz `finally`.

```python
try:
    print(int("abc"))
except ValueError:
    print("error")
else:
    print("ok")
finally:
    print("done")
```

5. Przewidź wartości i typy po zapisie oraz odczytaniu JSON-u.

```python
import json

value = {"enabled": True, "tags": ("ai", "adk")}
decoded = json.loads(json.dumps(value))
print(decoded["enabled"], type(decoded["tags"]).__name__)
print(decoded["tags"])
```

6. Ile razy wykona się pętla i co wypisze ostatnia linia?

```python
attempt = 0
while attempt < 3:
    attempt += 1
    if attempt == 2:
        break
    print(attempt)

print("ok" if attempt == 2 else "error")
```

## Kryteria dobrej odpowiedzi

Poniższe kryteria porównuj ze swoją odpowiedzią po samodzielnej próbie. W pytaniach otwartych dopuszczalne są różne poprawne przykłady.

### knowledge-check-1
- Mutacja zmienia zawartość istniejącego obiektu, a stworzenie nowej wartości daje odrębny obiekt lub nowe powiązanie nazwy.
- Przykład dwóch nazw wskazujących na listę pokazuje konsekwencję współdzielenia.

### knowledge-check-2
- Dostęp przez `[]` jest odpowiedni przy wymaganym polu i zgłasza `KeyError` przy braku klucza.
- `get` pozwala zdefiniować wartość dla brakującego pola opcjonalnego, zachowując istniejące wartości, również `None` i zero.

### knowledge-check-3
- Prosta transformacja lub filtracja jest czytelna w comprehension.
- Kilka etapów, obsługa błędów albo skutki uboczne uzasadniają zwykłą pętlę.

### knowledge-check-4
- Dwie rzeczywiste różnice składniowe lub semantyczne z konkretnymi przykładami.
- Wyjaśnienie, jak każda wpływa na pisanie albo przenoszenie kodu.

### knowledge-check-5
- Wynik to `["ai", "ai", "tools"]`; duplikaty pozostają, kolejność jest zachowana.
- Rozwiązanie przycina spacje, filtruje puste wartości po przycięciu i zmienia litery na małe.

### knowledge-check-6
- Sprawdzenie, czy dwa odwołania wskazują na tę samą listę, np. przy pomocy `is`.
- Rozpoznanie metody mutującej i propozycja kopii lub budowy nowego wyniku.

### knowledge-check-7
- Niepoprawny tekst powoduje `ValueError`, a brak klucza – `KeyError`.
- Konwersja powinna odpowiadać określonemu kontraktowi i uwzględniać zakres limitu oraz błędne wartości.

### knowledge-check-8
- Set usuwa duplikaty i ułatwia sprawdzanie przynależności.
- Tracimy kolejność i bezpośrednią zgodność z JSON; poprawnym wynikiem zewnętrznym może być uporządkowana lista.

### knowledge-check-9
- Zagnieżdżona comprehension utrudnia odczyt i ustalenie, który etap zawiódł.
- Wskazanie sytuacji, w której pętla, nazwana funkcja lub kroki pośrednie ułatwią diagnozę.

### knowledge-check-10
- Zwykłe przypisanie pozostawia współdzielony słownik.
- Zmiana przez jedną nazwę wpływa na pozostałe, a płytka kopia nadal może współdzielić zagnieżdżone elementy.

### knowledge-check-11
- Lista domyślna powstaje podczas definiowania funkcji i jest współdzielona między wywołaniami bez argumentu.
- Wariant z `None` inicjalizuje listę w ciele funkcji.

### knowledge-check-12
- `is` bada tożsamość obiektu; przy tekstach nie gwarantuje porównania treści.
- Do porównania wartości stosuje się `==`; typowe zastosowanie `is` to `is None`.

### knowledge-check-13
- Przypisanie `clean = raw_tags` tworzy kolejne odniesienie do tej samej listy.
- `append` mutuje obiekt; przy potrzebie niezależności należy stworzyć adekwatną kopię.

### knowledge-check-14
- Konkretne zagadnienie z modułu oraz krótki przykład samodzielnego użycia.
- Wskazanie, jaki rezultat potrafisz przewidzieć lub wyjaśnić.

### knowledge-check-15
- Wskazanie konkretnej konstrukcji lub sytuacji, która pozostaje trudna.
- Opis miejsca, w którym pojawia się wątpliwość (wynik, składnia albo mechanizm).

### knowledge-check-16
- Sformułowanie konkretnego pytania lub opis przykładu do wyjaśnienia.
- Wskazanie, jakie rozstrzygnięcie pomoże Ci pracować z kodem.

### knowledge-check-17
- Trzy konkretne zasady, z których każda wynika z materiału.
- Realistyczna pułapka i możliwa do wykonania metoda jej uniknięcia lub sprawdzenia.

### knowledge-check-18
- Rozpoznanie różnych obiektów: `None`, pustego stringa, zera i brakującego klucza.
- Użycie odpowiednich porównań i sprawdzenia obecności klucza; samo `not value` nie rozróżnia przypadków.

### knowledge-check-19
- Pusta lista jest fałszywa w Pythonie, pusta tablica prawdziwa w JS.
- Przykład błędnego wyboru wartości zastępczej lub wykonania warunku.

### knowledge-check-20
- Tuple ma ustalony zestaw elementów, a list pozwala zmieniać jej zawartość i długość.
- Praktyczny przykład obu kolekcji, z uwzględnieniem możliwej mutowalności elementów tuple.

### knowledge-check-21
- `sorted(records)` tworzy nową posortowaną listę.
- `.sort()` modyfikuje wejście w miejscu, więc nie spełnia tego kontraktu.

### knowledge-check-22
- Zagnieżdżony słownik jest współdzielony; limit w obu wyniesie 1.
- `deepcopy` lub odpowiednia jawna kopia zagnieżdżonego słownika zapewni odrębność.

### knowledge-check-23
- Przykładowe rozwiązanie to `list(dict.fromkeys(names))` dla hashowalnych elementów.
- Wyjaśnienie, dlaczego zbiór nie gwarantuje kolejności pierwszego wystąpienia.

### knowledge-check-24
- Przy konsumpcji iteratora `zip(..., strict=True)` zgłosi `ValueError`.
- Tryb ma sens tam, gdzie każda nazwa musi mieć odpowiadający jej czas.

### knowledge-check-25
- `tags.sort()` sortuje w miejscu i zwraca `None`.
- Poprawne wzorce to osobne `tags.sort()` albo `tags = sorted(tags)`, zależnie od oczekiwanej mutacji.

### knowledge-check-26
- `bool("False")` daje `True`, ponieważ string jest niepusty.
- Tekstową flagę należy rozpoznać według dozwolonych wartości zamiast ogólnej konwersji truthiness.

### knowledge-check-27
- Przy imporcie kod najwyższego poziomu modułu może się wykonać.
- Blok `if __name__ == "__main__":` uruchamia część skryptową przy bezpośrednim uruchomieniu.

### knowledge-check-28
- Wypisany wynik to `{'tags': ['ai', 'adk']}`.
- Rozpakowanie słownika utworzyło nowy zewnętrzny pojemnik, a lista tagów pozostała współdzielona.

### knowledge-check-29
- Wynik to `-4 1`.
- Dzielenie `//` idzie w dół, a reszta spełnia `-7 == (-4) * 2 + 1`.

### knowledge-check-30
- Program wypisuje `5 True`.
- `get` zwraca istniejące zero, `or` zastępuje fałszywe zero liczbą 5, a klucz istnieje.

### knowledge-check-31
- Program wypisuje kolejno `error` i `done`.
- `ValueError` przechodzi do `except`, blok `else` jest pomijany, a `finally` się wykonuje.

### knowledge-check-32
- Pierwsza linia to `True list`; druga `['ai', 'adk']`.
- JSON zachowuje wartość logiczną, lecz jego tablica zostaje odczytana jako lista zamiast tuple.

### knowledge-check-33
- Pętla wykona się dwukrotnie, na wyjściu kolejno pojawi się `1` i `ok`.
- Druga iteracja kończy pętlę przez `break`, a wyrażenie warunkowe sprawdza aktualny stan licznika.
