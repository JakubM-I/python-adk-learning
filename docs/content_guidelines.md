# Content Guidelines

Ten dokument definiuje standard jakości materiałów edukacyjnych generowanych w repo.

Dotyczy przede wszystkim:
- `modules/*/module.md`
- `modules/*/exercises.md`
- `modules/*/mini_project.md`
- `modules/*/knowledge_check.md`

Agent powinien stosować te zasady przy tworzeniu i rozwijaniu materiałów.


# Ogólne zasady

Materiały mają być:

- praktyczne
- konkretne
- zrozumiałe dla osoby uczącej się
- technicznie poprawne
- zorientowane na zastosowania w ADK

Nie twórz materiałów w stylu akademickiego podręcznika.

Preferowany styl:

- wyjaśnienie
- przykład
- zastosowanie


# Preferowana struktura wyjaśnienia

Dla każdego ważnego pojęcia stosuj schemat:

1. Intuicja  
2. Przykład kodu  
3. Wyjaśnienie mechanizmu  
4. Typowe błędy  
5. Zastosowanie praktyczne

Nie zaczynaj od abstrakcyjnej definicji.


# Zasada build-first

Gdy to możliwe, materiał powinien zaczynać się od:

- krótkiego fragmentu kodu
- prostego scenariusza
- małego problemu

Dopiero potem pojawia się wyjaśnienie.


# Styl przykładów kodu

Kod powinien być:

- prosty
- czytelny
- realistyczny
- możliwy do uruchomienia

Preferowane są przykłady związane z:

- przetwarzaniem danych
- JSON
- API
- transformacją struktur danych
- małymi funkcjami narzędzi

Unikaj sztucznych przykładów typu:
```python
class Animal:
    pass

class Dog(Animal):
    pass

class Cat(Animal):
    pass
```

Jeśli to możliwe, pokazuj przykłady bliższe pracy z narzędziami i agentami.


# Porównania z JavaScript

Ponieważ użytkownik zna JavaScript/React:

- warto pokazywać różnice Python vs JS
- warto pokazywać analogie
- warto wskazywać miejsca, gdzie intuicja JS może być myląca

Nie należy jednak zamieniać materiałów w kurs porównawczy.

Porównania mają wspierać zrozumienie.


# Typowe pułapki

Dla każdego ważniejszego tematu postaraj się pokazać:

- najczęstsze błędy
- pułapki składniowe
- pułapki mutowalności
- błędne założenia przeniesione z JS


# Zastosowanie w ADK

Jeśli temat ma zastosowanie w pracy z agentami lub narzędziami, pokaż to.

Przykłady:

- transformacja payloadu
- normalizacja danych wejściowych
- przygotowanie inputu do toola
- walidacja danych
- przetwarzanie odpowiedzi z API


# Głębokość materiału

Materiały nie powinny być zbyt skrótowe.

Każdy ważny temat powinien zawierać:

- wyjaśnienie intuicyjne
- przykład
- wyjaśnienie techniczne
- pułapki

Unikaj materiałów składających się tylko z listy punktów.

Moduł ma służyć zarówno do pierwszego przerobienia tematu, jak i do późniejszego wracania po wiedzę potrzebną przy pracy z kodem. Zakłada znajomość programowania w JS/React, lecz tłumaczy od podstaw składnię i mechanizmy specyficzne dla Pythona.

Dla każdego istotnego zagadnienia w `Wyjaśnieniu technicznym`:

- wyjaśnij potrzebne wcześniej pojęcia i pokaż, jaki problem rozwiązuje dana konstrukcja;
- daj działający przykład z przewidywalnym wynikiem i omów, co dzieje się krok po kroku;
- pokaż dodatkowy przypadek, w którym zmieniają się dane, zachowanie lub wybór podejścia;
- omów typowe błędy z przyczyną i sposobem rozpoznania oraz poprawy;
- zakończ małym pytaniem albo zadaniem, które wymaga zastosowania wiedzy;
- wskaż związek z ćwiczeniem lub zastosowaniem praktycznym, jeśli pomaga to zrozumieć temat.

Jeżeli przykład używa konstrukcji z późniejszego modułu, wyjaśnij w niezbędnym zakresie, jak ją odczytać, lub użyj prostszego kodu. Przy każdym nowym temacie odróżniaj składnię, zachowanie języka i konwencje zespołowe. W porównaniach z JS pokazuj odpowiedniki na tych samych danych, a przy przykładach z ADK objaśniaj, gdzie dany mechanizm rzeczywiście jest używany.

Organizuj dłuższe rozdziały w podsekcje opisujące konkretne zagadnienia. Uzupełniaj ważne twierdzenia i przykłady odnośnikami do oficjalnej dokumentacji Pythona lub ADK, wskazując dokładny rozdział i wersję, gdy zachowanie zależy od wersji. Na końcu modułu czytelnik powinien umieć samodzielnie rozwiązać ćwiczenia, korzystając z wiedzy podanej w materiale.

Przed uznaniem materiału za gotowy sprawdź, czy wszystkie tematy z planu modułu są rzeczywiście wyjaśnione, a nie tylko wymienione. Uruchom samodzielne przykłady, sprawdź deklarowane wyniki oraz upewnij się, że nie ma niezdefiniowanych nazw lub niejawnych zależności. Fragmenty demonstrujące błędy wyraźnie oznacz. Przy rozwijaniu istniejącej treści zachowaj identyfikatory ćwiczeń i kolejność pytań, do których platforma mogła już zapisać odpowiedzi.


# Czytelność

Preferuj:

- krótkie akapity
- listy punktów
- czytelne przykłady kodu
- jasne nagłówki

Unikaj:

- bardzo długich bloków tekstu
- zbyt akademickiego stylu
- nadmiaru teorii bez przykładów
