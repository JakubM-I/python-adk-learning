# Kontrakt treści dla platformy

## Cel

Ten dokument opisuje, jak materiały Markdown powinny być interpretowane przez platformę.
Nie zastępuje zasad tworzenia modułów.
Jest dodatkową warstwą, która pozwala aplikacji czytać moduły w przewidywalny sposób.

## Zasada główna

Pliki w `modules/` pozostają czytelne dla człowieka.
Kontrakt platformy nie powinien wymuszać ciężkiego formatu, który utrudni pisanie materiałów.

Jeśli platforma potrzebuje metadanych, należy dodawać je lekko i konsekwentnie.

## Identyfikacja modułu

Moduł jest wykrywany po folderze:

```text
modules/module-XX-short-name/
```

Wymagane pliki:
- `module.md`,
- `exercises.md`,
- `mini_project.md`,
- `knowledge_check.md`,
- `summary.md`.

Tytuł modułu powinien pochodzić z pierwszego nagłówka `#` w `module.md`.

## Części modułu

Platforma powinna mapować pliki na części:

```text
module.md          -> material
exercises.md       -> exercises
mini_project.md    -> mini_project
knowledge_check.md -> knowledge_check
summary.md         -> summary
```

Nazwy plików pozostają zgodne z obecnym standardem repo.

Czytnik obsługuje nagłówki, akapity, listy punktowane i numerowane (także jeden poziom zagnieżdżenia), cytaty `>`, bloki kodu z oznaczeniem języka (` ```python `, ` ```javascript `, ` ```bash `, ` ```json `), fragmenty kodu, wyróżnienia, zewnętrzne odnośniki HTTP/HTTPS oraz proste tabele Markdown.

Dodatkowe konwencje rozpoznawane przez czytnik:

- akapit zaczynający się od `Mini-check —` jest wyświetlany jako wyróżniony blok z polem na przewidywanie. Linia nad nim zawiera stały identyfikator `<!-- minicheck: id -->` (zasady w `docs/material_generation.md`). Odpowiedź trafia do `mini_checks[id]` w postępie modułu razem z brzmieniem pytania z chwili zapisu. Jeśli treść pytania później się zmieni, czytnik nadal pokaże odpowiedź i oznaczy ją jako „pytanie zmienione”. Mini-check bez identyfikatora działa, ale jego klucz powstaje z treści, więc zmiana brzmienia odłącza odpowiedź;
- pozostałe komentarze HTML (`<!-- ... -->` w osobnej linii) są pomijane przy wyświetlaniu;
- akapit zaczynający się od `W JS` lub `W JavaScript` jest wyświetlany jako ramka porównania z JavaScriptem;
- nagłówki `##` i `###` tworzą spis treści w prawym panelu, a przeczytane sekcje zapisują się w `completed_sections`.

Zawsze podawaj język bloku kodu — od niego zależy kolorowanie składni. Tabele zapisuj z pionowymi kreskami na brzegach, wierszem separatorów i pustym wierszem przed oraz po tabeli. Pozwala to czytelnie porównywać konstrukcje Pythona i JS oraz przedstawiać przypadki testowe.

## Ćwiczenia

Ćwiczenie powinno zaczynać się od nagłówka:

```markdown
### Ćwiczenie 1: Tytuł ćwiczenia
```

Zalecane sekcje w ćwiczeniu:
- `Cel:`,
- `Opis:`,
- `Ograniczenia / wskazówki:`,
- `Oczekiwany efekt:`.

Platforma może używać tych sekcji do podziału widoku.
Przykładowo:
- cel i opis są widoczne od razu,
- wskazówki mogą być zwinięte,
- oczekiwany efekt może być ukryty do momentu próby użytkownika.

## Poziom ćwiczenia

Poziom może wynikać z najbliższego nagłówka `##`:

```markdown
## Ćwiczenia rozgrzewkowe
## Ćwiczenia średnie
## Ćwiczenia praktyczne
```

Platforma może mapować je na:
- `warmup`,
- `medium`,
- `practical`.

## Knowledge check

Pytania w `knowledge_check.md` mogą być parsowane według sekcji:
- `Pytania otwarte`,
- `Krótkie scenariusze`,
- `Co by było gdyby`,
- `Typowe błędy do rozpoznania`,
- `Przewidź wynik` (krótkie fragmenty kodu z pytaniem o wynik),
- `Mini zadanie aktywne`.

W MVP wystarczy wyświetlanie sekcji Markdown.
W kolejnym etapie można rozbijać pytania numerowane na pojedyncze karty.

Kryteria samooceny zapisuj na końcu `knowledge_check.md` pod nagłówkiem `## Kryteria dobrej odpowiedzi`, w podsekcjach `### knowledge-check-N` zgodnych z globalnym identyfikatorem pytania (kolejność w pliku). Treść każdej podsekcji zawiera krótkie kryteria lub oczekiwany wynik wraz z uzasadnieniem. Parser przypisuje ją do odpowiedniego pytania. Czytnik wyświetla rozwijane kryteria po zapisaniu odpowiedzi, a agent sprawdzający otrzymuje je jako oczekiwany kontekst. Nowe pytania dopisuj przed sekcją kryteriów, zachowując istniejące identyfikatory.

## Notatki i odpowiedzi użytkownika

Notatki, odpowiedzi i postęp nie należą do plików modułu.
Powinny być zapisywane w `platform/data/`.

To rozdzielenie jest ważne:
- materiały pozostają czyste,
- odpowiedzi użytkownika można łatwo resetować,
- agent może aktualizować moduł bez ryzyka nadpisania pracy użytkownika.

## Statusy i feedback

Elementy sprawdzane przez platformę powinny używać wspólnego cyklu statusów:
- `draft` -> `W trakcie`,
- `review` -> `Do sprawdzenia`,
- `solved` -> `Rozwiązane`,
- `needs_revision` -> `Do powtórki`.

Feedback powinien być zapisany przy konkretnej odpowiedzi, a nie w osobnym polu roboczym dla agenta.
Minimalny obiekt feedbacku zawiera:
- `status`,
- `summary`,
- `comments`,
- `next_step`,
- `checked_at`.

Platforma sprawdza jeden segment naraz: materiał, ćwiczenia, mini-projekt albo sprawdzenie wiedzy.
Backendowy `ReviewContext` powinien być budowany z istniejących Markdownów i lokalnych odpowiedzi użytkownika.
Nie należy dodawać do modułów osobnych pól ani sekcji tylko po to, żeby zasilić agenta, dopóki obecny kontrakt nagłówków wystarcza.

## Metadane w przyszłości

Jeśli parser nagłówków okaże się zbyt kruchy, można dodać opcjonalny plik:

```text
modules/<module>/module.json
```

Przykład:

```json
{
  "id": "module-01-python-foundations",
  "title": "Python foundations for JS developer",
  "order": 1,
  "status": "ready",
  "estimated_time_minutes": 60
}
```

Nie należy dodawać tego pliku przedwcześnie.
Najpierw trzeba sprawdzić, czy obecna struktura Markdown wystarczy dla MVP.

## Reguły dla przyszłych modułów

Przy tworzeniu kolejnych modułów agent powinien:
- zachować wymagany zestaw pięciu plików,
- stosować stabilne nagłówki ćwiczeń,
- numerować ćwiczenia kolejno,
- nie umieszczać pełnych rozwiązań bezpośrednio w treści ćwiczenia,
- oddzielać wskazówki od oczekiwanego efektu,
- pisać pytania knowledge check tak, żeby dało się je zadawać pojedynczo.
