# Propozycje dopracowania warstwy wizualnej platformy

Data przeglądu: 2026-12-19. Analiza objęła działającą aplikację (`platform/frontend`, widok materiału, ćwiczeń i notatek) oraz kod `src/main.jsx` i `src/styles.css`.

Projekt nowego layoutu powstał w MagicPath: <https://www.magicpath.ai/files/485088560836382720>. Zawiera dwa ekrany:

- **widok materiału** (`merrily-noon-2939`),
- **tryb ćwiczeń** (`readily-evening-6363`).

To makiety interaktywne (React + Tailwind) z danymi przykładowymi z modułu 1. Nie są podłączone do API platformy.

**Status (2026-12-19):** wdrożone w `platform/frontend` — punkty 3.1–3.5 oraz kroki 1–5 planu z sekcji 4. Kod podzielono na `main.jsx` (szkielet, stan), `markdown.jsx` (parser, czytnik, kolorowanie składni) i `modes.jsx` (ćwiczenia, sprawdzenie wiedzy). Zostajemy przy zwykłym CSS ze zmiennymi. Nie wdrożono: listy przyszłych modułów „Wkrótce” (backend zwraca tylko istniejące moduły) i edytora CodeMirror (jest lekki edytor własny z numerami linii i obsługą Tab).

Dokument uzupełnia `ui_guidelines.md` i nie zmienia jego zasad: aplikacja nadal jest spokojnym narzędziem roboczym, a nie stroną marketingową.

---

## 1. Diagnoza obecnego layoutu

### Co działa

- Prosty, czytelny podział: lista modułów po lewej, treść po prawej.
- Spójna paleta (morski `#176b87`, zielony postępu) i dobry kontrast tekstu.
- Tryb ćwiczeń pokazuje jedno ćwiczenie naraz. Wskazówki i oczekiwany efekt są zwinięte, zgodnie ze specyfikacją.
- Zapisywanie stanu i statusy ćwiczeń są zrozumiałe.

### Problemy (od najważniejszych)

| # | Problem | Skutek dla nauki |
|---|---|---|
| 1 | **Brak polskich znaków w interfejsie** — „Material”, „Cwiczenia”, „Postep modulu”, „Ukonczona”, „Rozwiazane”, „Wpisz rozwiazanie”. Treść modułów ma ogonki, więc kontrast jest wyraźny. | Wygląda na niedokończone, utrudnia czytanie. |
| 2 | **Parser Markdown nie obsługuje list numerowanych** (`1. …`). Renderują się jako zwykły akapit z liniami. Brak też cytatów (`>`) i list zagnieżdżonych. | `module.md` używa list numerowanych (np. „Proponowana kolejność nauki”). Tracą strukturę. |
| 3 | **Bloki kodu bez kolorowania składni, numerów linii, etykiety języka i przycisku kopiowania.** Ciemne tło `#18232d` mocno kontrastuje z jasną stroną i męczy przy częstym przełączaniu wzroku. | Kod to główna treść kursu. Bez kolorowania trudniej czytać dłuższe przykłady. |
| 4 | **Brak spisu treści dla długiego materiału.** `module.md` ma ~650 linii i 9 podsekcji. Nie da się przeskoczyć do sekcji ani zobaczyć, gdzie się jest. | Trudno wracać do materiału po przerwie i używać go jako ściągi. |
| 5 | **Nagłówek, pasek postępu i zakładki przewijają się razem z treścią.** Po przewinięciu znika nawigacja między częściami modułu. | Przełączanie części wymaga przewinięcia do góry. |
| 6 | **Zagnieżdżone karty.** `reader-shell` → `exercise-mode` → `exercise-section` / `answer-panel` — trzy poziomy ramek. Łamie zasadę z `ui_guidelines.md` („nie budować strony z zagnieżdżonych kart”). | Szum wizualny, mało miejsca na treść przy węższym oknie. |
| 7 | **Rząd akcji w ćwiczeniu się zawija.** Poprzednie, 4 przyciski statusu i Następne w jednym wierszu. Przy ~1200 px przyciski „Rozwiązane” i „Do powtórki” spadają do drugiej linii. Status wygląda jak cztery osobne akcje, a nie wybór jednej wartości. | Nie widać, który status jest aktywny. Przycisk „Rozwiązane” jest zawsze zielony, niezależnie od stanu. |
| 8 | **Brak przeglądu ćwiczeń.** Widać tylko „Ćwiczenie 2 / 12”. Nie ma listy ze statusami, nie da się przeskoczyć do konkretnego ćwiczenia. | Trudno zaplanować sesję i wrócić do ćwiczeń „Do powtórki”. |
| 9 | **Notatki zawsze pod treścią.** Panel notatek jest na samym dole długiego materiału. | Notatki rzadko są pod ręką, gdy są potrzebne. |
| 10 | **Etykieta „Etap 6”** nad tytułem modułu to pozostałość po etapach budowy platformy. Pole „Postęp modułu” w sidebarze dubluje pasek postępu w treści. | Mylące etykiety. |
| 11 | **Pole odpowiedzi** to zwykła `textarea` bez numerów linii. Tabulator wychodzi z pola, więc nie da się nim zrobić wcięcia. | Pisanie Pythona (wcięcia!) w polu jest niewygodne. |
| 12 | **Szerokość tekstu** (`max-width: 860px`, 16 px) daje ~100 znaków w linii. Komfortowa długość dla dłuższej lektury to 65–80 znaków. | Szybsze zmęczenie przy czytaniu materiału. |

---

## 2. Kierunek nowego layoutu

Zasada: **trzy strefy o stałej roli**.

```text
┌──────────────┬──────────────────────────────────┬───────────────┐
│ Kurs         │ Nagłówek modułu + zakładki (sticky)              │
│ (moduły,     ├──────────────────────────────────┬───────────────┤
│  postęp,     │ Treść: jedna kolumna do czytania │ Kontekst:     │
│  „wróć do”)  │ albo jedno ćwiczenie + edytor    │ spis treści / │
│              │                                  │ feedback /    │
│              │ [pasek akcji ćwiczenia — sticky] │ notatki       │
└──────────────┴──────────────────────────────────┴───────────────┘
```

- **Lewa szyna** (~270 px): logo, postęp całego kursu, przycisk „Wróć do: Ćwiczenie 5”, lista modułów z numerem i liczbą ukończonych części. Moduły jeszcze niewygenerowane są widoczne jako „Wkrótce”, żeby było widać całą ścieżkę z `learning_plan.md`. W trybie ćwiczeń szyna zamienia się w listę ćwiczeń pogrupowaną po poziomie.
- **Środek**: przyklejony nagłówek z okruszkami („Moduł 1 / Python foundations…”), stanem zapisu i zakładkami części. Zakładki mają kształt podkreślenia, nie przycisków. Każda ma znacznik ukończenia i licznik (`4/12`, `0/20`). Treść ma maksymalnie 720 px szerokości i 17 px tekstu.
- **Prawa szyna** (~280–320 px, od 1280 px): w materiale **spis treści** z zaznaczeniem aktywnej i przeczytanych sekcji. W ćwiczeniach **informacja zwrotna od recenzenta AI** i notatki w zakładkach. Notatki przestają być osobną kartą na dole strony.

Na ekranach < 1280 px prawa szyna chowa się, a spis treści i notatki otwierają się jako szuflada z przycisku w nagłówku. Poniżej 1024 px lewa szyna też staje się szufladą.

---

## 3. Szczegółowe propozycje

### 3.1. Typografia i kolory

- Tło aplikacji ciepła biel `#F6F5F1`, szyny `#FBFBF9`, karty `#FFFFFF`. Mniej „szpitalnego” błękitu niż obecne `#eef2f5`, lepiej przy długim czytaniu.
- Tekst główny `#1C2430`, tekst treści `#3A4555`, pomocniczy `#6B7585`.
- Akcent zostaje morski, lekko pogłębiony: `#1F6F78` (hover `#185A62`). Zachowuje ciągłość z obecnym `#176b87`.
- Jeden dodatkowy akcent „Python yellow” `#F2C94C` tylko dla mini-checków i znacznika języka w blokach kodu.
- Statusy: W trakcie (morski jasny), Do sprawdzenia (żółty), Rozwiązane (zielony `#2E9E62`), Do poprawy (ceglasty `#D2553F`). Te same kolory dla kropek w liście ćwiczeń i chipów.
- Materiał: 17 px / 1.75, nagłówki sekcji 30 px. UI: 13–14 px. Kod: `ui-monospace` 13,5 px / 1.7.
- Wszystkie etykiety z polskimi znakami.

### 3.2. Czytnik materiału

- **Jasne bloki kodu** (tło `#FBFBF9`, ramka) z paskiem: znacznik języka, przycisk „Kopiuj”, numery linii. Kolorowanie składni przez lekką bibliotekę (`shiki` z motywem jasnym lub `prism-react-renderer`). Linie wyniku (`# ...`) wyszarzone kursywą.
- **Mini-check jako wyróżniony blok** zamiast zwykłego akapitu: żółta ramka, ikona „?”, przycisk „Zapisz przewidywanie”, który rozwija małe pole odpowiedzi. Odpowiedź trafia do notatek modułu. To zamienia pasywne pytania w aktywne ćwiczenie bez zmiany plików Markdown, bo parser rozpoznaje akapity zaczynające się od `Mini-check —`.
- **Ramka „JS”** dla akapitów porównujących z JavaScriptem (niebieska, znacznik `JS`). Rozpoznawanie: akapit zawiera „w JS” / „JavaScript”, albo jawny znacznik w Markdown, np. `> [!JS]`.
- **Spis treści** w prawej szynie z nagłówków `###` w sekcji „Wyjaśnienie techniczne”. Aktywna sekcja przez `IntersectionObserver`, znacznik ✓ przy przeczytanych.
- **Nawigacja na dole sekcji**: „← 2. Typy i tekst”, „Przeczytane”, „4. Listy i tuple →”. Postęp liczony per sekcja, nie tylko per plik.
- Szacowany czas czytania sekcji („ok. 12 min”), liczony z liczby słów.

### 3.3. Tryb ćwiczeń

- **Lista ćwiczeń w lewej szynie**, pogrupowana: Rozgrzewka / Średnie / Praktyczne. Kropka statusu przy każdym. Kolejność według trudności, numery z pliku zostają (to rozwiązuje też problem kolejności sekcji w `exercises.md` modułu 1 — patrz `docs/content_review_proposals.md`, punkt 3.4).
- **Treść ćwiczenia bez kart**: Cel i Zadanie jako dwukolumnowa lista definicji. Wskazówki jako jeden zwijany wiersz z licznikiem.
- **Edytor rozwiązania**: pasek z nazwą pliku `solution.py` i stanem zapisu, numery linii, monospace, obsługa Tab/Shift+Tab jako wcięcie 4 spacjami. Docelowo można podmienić na CodeMirror 6 z trybem Python (lekki, bez zależności od backendu). Pod spodem opcjonalne pole „Opis rozumowania”.
- **Oczekiwany efekt zablokowany do pierwszego zapisu** odpowiedzi (ikona kłódki). To realizuje zasadę „oczekiwany efekt nie powinien zastępować samodzielnej próby” mocniej niż samo zwinięcie.
- **Przyklejony pasek akcji** na dole: Poprzednie · przełącznik statusu (segmented control, jedna aktywna wartość) · „Sprawdź z AI” · Następne. Nie zawija się do szerokości ~1000 px.
- **Feedback recenzenta w prawej szynie** zamiast pod formularzem: chip werdyktu, „Co działa”, „Do poprawy”, „Następny krok”, profil recenzenta. W trakcie sprawdzania szkielet ładowania.
- Skróty klawiszowe J/K (następne/poprzednie) i ⌘↵ (zapisz i wyślij do sprawdzenia), podpowiedź w stopce szyny.

### 3.4. Sprawdzenie wiedzy

Ten sam układ co ćwiczenia, z różnicami:

- grupowanie pytań po sekcjach pliku (Pytania otwarte, Krótkie scenariusze, Co by było gdyby, Typowe błędy);
- pole odpowiedzi tekstowe (nie kod), chyba że pytanie zawiera blok kodu — wtedy z prawej podgląd kodu;
- po zapisaniu odpowiedzi odblokowanie sekcji „Kryteria dobrej odpowiedzi”, jeśli zostanie dodana do plików (propozycja 2.3 w `content_review_proposals.md`).

### 3.5. Drobne poprawki do zrobienia od razu

- Usunąć etykietę „Etap 6”.
- Polskie znaki we wszystkich etykietach (`MODULE_PARTS`, `EXERCISE_STATUS_LABELS`, placeholdery, `aria-label`).
- Listy numerowane w `parseMarkdown` (`/^\d+\.\s+(.*)$/` → `<ol>`).
- Jasny motyw bloków kodu i `max-width: 720px` dla `.markdown-reader`.
- Przyklejony `.topbar` + `.part-tabs` (`position: sticky; top: 0`).
- Status ćwiczenia jako `role="radiogroup"` z wyraźnym stanem aktywnym.
- `:focus-visible` dla wszystkich przycisków (obecnie tylko pola tekstowe mają obrys fokusu).

---

## 4. Plan wdrożenia

1. **Szybkie poprawki** z punktu 3.5. Mały diff w `main.jsx` i `styles.css`, bez zmiany architektury.
2. **Nowy szkielet layoutu**: trzy strefy, przyklejony nagłówek, zakładki-podkreślenia. Rozbić `main.jsx` (1600 linii) na komponenty: `Sidebar`, `ModuleHeader`, `MarkdownReader`, `ExerciseMode`, `KnowledgeCheckMode`, `ContextPanel`.
3. **Czytnik**: kolorowanie składni, mini-check jako blok, spis treści, postęp per sekcja. Postęp per sekcja wymaga rozszerzenia `progress.json` o `completed_sections` (zachować kompatybilność wstecz).
4. **Ćwiczenia**: lista w szynie, edytor z numerami linii, pasek akcji, feedback w prawej szynie, blokada oczekiwanego efektu.
5. **Responsywność i dostępność**: szuflady < 1280 px i < 1024 px, skróty klawiszowe, kontrola kontrastu.

Decyzja do podjęcia przed krokiem 2: czy przejść z ręcznego CSS na Tailwind (makiety MagicPath są w Tailwindzie, co ułatwia przenoszenie), czy przepisać style makiety na obecne klasy CSS. Rekomendacja: zostać przy zwykłym CSS z zmiennymi (`--color-accent` itd.), bo projekt jest mały, a `ui_guidelines.md` stawia na prostotę.
