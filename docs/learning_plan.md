# Plan nauki Pythona pod Google ADK

## Założenia

- Nauka przez pryzmat praktycznego użycia Pythona do Agent Development Kit.
- Doświadczenie w JS/React jest punktem wyjścia, a składnia, idiomy i mechanizmy specyficzne dla Pythona są wyjaśniane od podstaw.
- Kurs ma być samodzielnym źródłem wiedzy i późniejszym materiałem referencyjnym do pracy. Każdy moduł zawiera rozwinięte zagadnienia, przykłady z wynikami, typowe błędy z wyjaśnieniami, ćwiczenia i mini-projekt.
- Tempo orientacyjne to 1 godzina dziennie, 5 dni w tygodniu. Bloki są przeznaczone na wiele sesji, zależnie od tempa rozwiązania ćwiczeń.
- Docelowo powstanie spójna ścieżka od samodzielnych funkcji Pythona do przetestowanego agenta z narzędziami, stanem, integracjami i workflow.

## Jak pogłębiać materiał

W każdym bloku rozróżniamy umiejętności niezbędne na danym etapie i rozszerzenia, do których można wrócić po wykonaniu podstaw. Materiał zawiera logiczne podsekcje, aby można było odczytać go w kilku sesjach, a później wrócić do pojedynczego zagadnienia.

Dla ważnych mechanizmów pokaż:

1. problem i działający przykład, możliwy do powtórzenia;
2. intuicję oraz techniczne zasady działania;
3. kilka wariantów lub przypadków brzegowych z wynikami;
4. typowe błędy, ich przyczyny i poprawki;
5. praktyczne zastosowania, ograniczenia i porównania z JS, gdy są pomocne;
6. pytanie lub zadanie do samodzielnego przewidzenia zachowania programu.

Każdy moduł kończy się praktycznym wynikiem i sprawdzeniem wiedzy. Szczegółowe kryteria jakości znajdują się w [content_guidelines.md](content_guidelines.md).

## Główne bloki

### Moduł 1 — Python foundations for JS developer

Cel: umieć czytać małe skrypty i poprawnie transformować dane przed podłączeniem modelu.

Zakres podstawowy:

- interpreter, podstawy środowiska wirtualnego, uruchamianie skryptów, wcięcia, nazwy, komunikaty błędów;
- typy wbudowane, liczby (precyzja, dzielenie i modulo), tekst, f-stringi, konwersje, `None` i truthiness;
- warunki, wyrażenie warunkowe, operatory porównań, pętle `for` i `while`, `range`, `enumerate`, `zip`;
- `list`, `tuple`, `dict`, `set`, indeksy, slicing, dostęp do kluczy, rozpakowanie i deduplikacja;
- równość i tożsamość obiektów, mutacja, przypisanie, płytka i głęboka kopia;
- list, dict i set comprehension, generator expression oraz `sum`, `any`, `all`;
- importy, moduły, pakiety i blok `__main__`, podstawy JSON w obie strony i obsługi wyjątków.

Praktyka: preprocessor wejścia narzędzia wyszukiwania. Kryterium ukończenia: potrafię zbudować przewidywalną strukturę danych, obsłużyć podstawowe przypadki brzegowe i wyjaśnić ewentualną mutację.

### Moduł 2 — Funkcje i tools mindset

Cel: projektować funkcje, które łatwo wywołać, udokumentować, przetestować i w przyszłości udostępnić agentowi.

Zakres podstawowy:

- `def`, wywołanie, `return`, domyślne `None`, wiele wyników przez tuple oraz zakończenie funkcji;
- parametry i argumenty, pozycyjne i nazwane, wartości domyślne, `/` i `*`;
- `*args`, `**kwargs` i rozpakowanie argumentów podczas wywołania;
- zasięg nazw, LEGB, lokalne i globalne zmienne, przekazywanie obiektów, mutowalne wartości domyślne;
- funkcje jako obiekty, callbacki, `key`, podstawy `lambda`, funkcje wyższego rzędu i domknięcia;
- podstawowe dekoratory, zachowanie metadanych przez `functools.wraps`;
- introspekcja funkcji, jawne parametry narzędzi i uproszczone schematy dla modelu;
- iterowalność, iteratory, `iter`, `next`, `StopIteration`, generatory z `yield` i leniwe przetwarzanie;
- type hints w podpisie, docstringi opisujące kontrakt, walidacja, wyjątki i przewidywalne błędy;
- funkcje czyste, skutki uboczne, komponowanie przetwarzania, minimalne asercje.

Praktyka: kilka samodzielnych funkcji wyszukiwania i filtrowania dokumentów z publicznym kontraktem narzędzia. Kryterium ukończenia: potrafię zaprojektować poprawny interfejs funkcji, użyć różnych form przekazywania argumentów i przewidzieć sposób zakończenia wywołania.

### Moduł 3 — Klasy, obiekty i modele

Cel: zrozumieć, kiedy wspólny stan, dane lub zachowanie wymagają modelu obiektowego.

Zakres:

- instancja, klasa, `self`, `__init__`, atrybut instancji i atrybut klasy;
- metody, kompozycja obiektów, dziedziczenie i `super()`, kontrakt publicznego interfejsu;
- metody klasowe i statyczne, `property`, podstawy protokołów takich jak `__repr__`, `__eq__`, `__len__`, `__call__` (obiekt wywoływalny);
- `dataclass`, wartości domyślne i `default_factory`, niezmienność modelu, proste metody modelu;
- porównania z klasami JS, decyzja kiedy użyć funkcji, kiedy klasy, a kiedy dataclass;
- rozszerzenia: abstrakcyjny interfejs, polimorfizm i wstrzykiwanie zależności na prostym przykładzie.

Praktyka: katalog narzędzi i obiekt konfiguracji sesji. Kryterium ukończenia: potrafię modelować oddzielne obiekty ze stanem i wyjaśnić wybór kompozycji, dziedziczenia lub prostszej struktury.

### Moduł 4 — Typowanie, modele danych i API

Cel: bezpiecznie pracować na granicy systemu, gdzie dane od użytkownika lub z API mogą być niepoprawne.

Zakres:

- adnotacje typów, typy złożone, `None`, unie, `Literal`, `TypedDict`, podstawy generyków i protokołów;
- statyczne sprawdzanie typów kontra walidacja w czasie działania, dobór `dataclass` lub Pydantic;
- JSON i jego ograniczenia, serializacja, deserializacja (`json.loads`, obsługa `JSONDecodeError`), ustawienia walidacji, pola opcjonalne;
- HTTP, metody, nagłówki, kody odpowiedzi, parametry i body, `httpx`;
- wyjątki, `try/except/else/finally`, `raise`, własny typ błędu i mapowanie błędu na przewidywalny wynik;
- klucze API w konfiguracji i zmiennych środowiskowych, timeout, limity, retry tylko dla odpowiednich operacji;
- rozszerzenia: paginacja, schemat JSON, prosty model wejścia/wyjścia FastAPI.

Praktyka: typowany klient API i narzędzie pobierające dane z jasno zdefiniowanymi błędami. Kryterium ukończenia: potrafię walidować dane przed użyciem, obsłużyć nieudaną odpowiedź i zwrócić czytelny wynik.

### Moduł 5 — Async i logging

Cel: rozumieć przepływ operacji I/O i diagnozować problemy w programie, który komunikuje się z wieloma usługami.

Zakres:

- synchroniczne i asynchroniczne I/O, coroutine, event loop, `async def`, `await`, `asyncio.run`;
- iteratory i generatory asynchroniczne, `async for` jako rozwinięcie generatorów z modułu 2;
- sekwencyjne i współbieżne zadania, `create_task`, `gather`, `TaskGroup`;
- wyjątki w zadaniach, anulowanie, timeouty, semafory, limity współbieżności i unikanie blokowania event loop;
- menedżery kontekstu, `with` i `async with`, cykl życia klienta HTTP;
- logging, poziomy, kontekst wywołania, traceback, korelacja zdarzeń i bezpieczne logowanie;
- rozszerzenia: kolejki zadań, podstawy streamingu i pomiar wydajności.

Praktyka: równoczesne pobranie danych z kilku kontrolowanych źródeł i zbiór wyników odporny na awarię części zapytań. Kryterium ukończenia: potrafię świadomie wybrać podejście sync/async i zdiagnozować zatrzymanie albo błąd zadania.

### Moduł 6 — Wprowadzenie do ADK

Cel: zbudować i rozumieć pierwszego działającego agenta, korzystając z funkcji i modeli poznanych wcześniej.

Zakres:

- elementy projektu ADK, instalacja, środowisko, konfiguracja modelu i lokalne uruchomienie;
- model językowy, instrukcje, agent, narzędzie i kontrakt function calling;
- zwykła funkcja jako tool, typy i docstring, rejestr narzędzi, przekazywanie oczekiwanych parametrów;
- runner, sesja, zdarzenia i przebieg pojedynczej interakcji;
- kontekst, stan sesji, różnica między stanem, historią a pamięcią;
- podstawy callbacków i kontrola działań narzędzia, obsługa błędów, ręczna weryfikacja jakości odpowiedzi;
- rozszerzenia: konfiguracja alternatywnego modelu i lokalna diagnostyka agentów.

Praktyka: agent wyszukujący i porządkujący dokumenty przy użyciu własnych tools. Kryterium ukończenia: umiem wyjaśnić drogę od pytania użytkownika do wywołania funkcji i odpowiedzi agenta.

### Moduł 7 — Workflow i orkiestracja

Cel: projektować przewidywalną pracę wielu kroków lub agentów oraz ocenić, kiedy automatyzacja agentowa wnosi wartość.

Zakres:

- jawne kroki workflow, przepływ i transformacja stanu, warunki zakończenia, przekazywanie kontekstu;
- wykonanie sekwencyjne, równoległe i iteracyjne, składanie agentów i przekazywanie odpowiedzialności;
- współdzielenie wyników, konflikty zmian stanu, ponowne próby i idempotencja w praktyce;
- decyzja, kiedy użyć zwykłej funkcji, reguły deterministycznej lub decyzji modelu;
- mechanizmy ADK do orkiestracji, integracje narzędzi, pamięć i kontrola zasobów;
- rozszerzenia: human-in-the-loop, przerwanie i wznowienie workflow, MCP oraz obserwowalność kilku kroków.

Praktyka: workflow składający wyszukiwanie, analizę i przygotowanie raportu z możliwością wykrycia niepowodzenia. Kryterium ukończenia: potrafię określić odpowiedzialność każdego kroku i przewidzieć stan po błędzie.

### Moduł 8 — Testy, produkcja i projekt końcowy

Cel: przejść od działającego przykładu do projektu, który można bezpiecznie utrzymywać i rozwijać.

Zakres:

- organizacja projektu, środowiska wirtualne, zależności, reprodukowalność, `pyproject.toml`, uruchamianie i konfiguracja;
- testy jednostkowe, przypadki brzegowe, pytest, parametrizacja, fixtures, mocki, testy asynchroniczne;
- testy integracji i kontraktów narzędzi, testy regresji, podstawy ewaluacji odpowiedzi agenta;
- zarządzanie sekretami, logi, timeouty, błędy i koszty, bezpieczeństwo wywołań narzędzi;
- lokalne API lub uruchomienie serwisowe, konfiguracja środowiskowa i diagnostyka wdrożenia;
- rozszerzenia: CI, monitoring, wersjonowanie oraz zestaw scenariuszy ewaluacyjnych agenta.

Praktyka: finalny projekt agenta rozwijający mini-projekty kursu, z kilkoma tools, workflow, zapisem wymaganych danych, testami i instrukcją uruchomienia. Kryterium ukończenia: inna osoba może uruchomić projekt, zrozumieć jego architekturę i zweryfikować kluczowe zachowania.

## Zależności i kamienie milowe

| Po modułach | Osiągnięcie |
|---|---|
| 1–2 | Samodzielne, udokumentowane funkcje i przetwarzanie danych |
| 3–4 | Obiektowe modele, typowane kontrakty i integracje API |
| 5 | Współbieżne I/O i diagnostyka błędów |
| 6–7 | Działający agent, własne tools i workflow |
| 8 | Utrzymywalny projekt z testami oraz ewaluacją |

Zakres modułów 6–8 wymaga weryfikacji aktualnej dokumentacji ADK przy opracowywaniu materiałów, ponieważ interfejs SDK może się zmieniać. Przykłady z wcześniejszych modułów pozostają przy składni Pythona 3.11+.

## Forma materiałów modułu

Każdy moduł zawiera:

- materiał główny z przykładami i linkami do oficjalnej dokumentacji,
- ćwiczenia rozgrzewkowe, średnie i praktyczne,
- mini-projekt z kontraktem wejścia i wyjścia oraz przypadkami do sprawdzenia,
- sprawdzenie wiedzy (pytania, przewidywanie wyniku, rozpoznawanie błędów),
- podsumowanie, checklistę umiejętności i most do kolejnego modułu.

Zasady tworzenia i format plików definiują `docs/material_generation.md`, `docs/content_guidelines.md` oraz kontrakt platformy `docs/platform/content_contract.md`.
