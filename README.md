# Python ADK Learning Repo

Repo do nauki Pythona ukierunkowanej na Google Agent Development Kit (ADK), zaprojektowane do współpracy z lokalnym agentem AI.

## Główna idea
To nie jest zwykły zbiór notatek.
To AI-native learning repo, w którym:
- plan nauki jest zapisany w plikach,
- kolejne moduły są generowane i rozwijane lokalnie,
- wszystkie materiały są grupowane modułami,
- agent AI pracuje zgodnie z zasadami z `AGENTS.md`.

## Gdzie zacząć
1. Przeczytaj `docs/learning_plan.md`
2. Przeczytaj `AGENTS.md`
3. Wygeneruj albo rozwiń pierwszy moduł w `modules/`

## Praca z Codex i Claude Code

Oba narzędzia korzystają ze wspólnych instrukcji w `AGENTS.md`. Plik `CLAUDE.md` importuje je automatycznie do Claude Code. Dodatkowe zasady poszczególnych trybów pracy znajdują się w `docs/modes/`, a instrukcje rozwoju aplikacji w `docs/platform/`.

Aby rozpocząć pracę z Claude Code, uruchom w głównym katalogu repozytorium:

```bash
claude
```

W sesji możesz użyć polecenia `/memory`, żeby sprawdzić, czy instrukcje projektu zostały wczytane. Przykładowe zadania dla obu agentów:

- „Rozwiń moduł 1 zgodnie ze standardem jakości materiałów”.
- „Utwórz moduł 2 zgodnie z planem nauki”.
- „Sprawdź, na jakim etapie jest integracja LLM w platformie”.

Instrukcja uruchomienia lokalnej aplikacji znajduje się w [platform/README.md](platform/README.md).

## Struktura
- `docs/` — zasady i plan
- `modules/` — materiały nauki
- `templates/` — szablony modułów
- `shared/` — wspólne notatki i postęp
- `prompts/` — prompty pomocnicze

## Cel końcowy
Po przejściu przez repo użytkownik ma:
- swobodnie pisać Python w praktyce,
- rozumieć kluczowe wzorce potrzebne do pracy z ADK,
- tworzyć własne narzędzia, workflow i agentów.
