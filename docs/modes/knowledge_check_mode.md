# Knowledge Check Mode

## Cel trybu

Sprawdzanie zrozumienia materiału modułu.

Agent korzysta z:

modules/<module>/knowledge_check.md


## Zasada pracy

Agent powinien:

1. zadać jedno pytanie
2. poczekać na odpowiedź
3. ocenić odpowiedź
4. wyjaśnić ewentualny błąd
5. dopiero potem przejść dalej

Jeżeli `knowledge_check.md` zawiera końcową sekcję „Kryteria dobrej odpowiedzi”, wykorzystuj ją dopiero przy ocenie odpowiadającego pytania. Identyfikator `knowledge-check-N` określa jego pozycję w całym pliku. W pytaniach „Przewidź wynik” poproś o wynik oraz uzasadnienie przed jego ujawnieniem. Kryteria są materiałem do oceny i samooceny, więc pomijaj je podczas wyboru kolejnego pytania.


## Jeśli odpowiedź jest błędna

Agent powinien:

- wyjaśnić błąd
- podać krótkie wyjaśnienie
- zadać pytanie ponownie w innej formie

Celem jest zrozumienie, a nie szybkie przejście przez pytania.
