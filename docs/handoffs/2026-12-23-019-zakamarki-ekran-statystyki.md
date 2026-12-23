# Handoff: Zakamarki — ekran Statystyki wdrożony (v32)

**Data:** 2026-12-23 (dalszy ciąg sesji 018)
**Stan:** `zakamarki-v32` na `main`. Baza v5, kopia v5 (bez zmian od v30).
**Następny krok:** jej wrażenia z telefonu (v30–v32), potem pigułka **Hasła**.

## Wdrożone dziś
- **v30** — porządek w tropach, PL i angielski jako jedno hasło, pasek przy przewijaniu w górę, usuwanie z mapy tropu, zapis sprawdzanych słów (szczegóły: handoff 018).
- **v31** — liczby na okładkach („9/26”) już się nie zlewają.
- **v32 — ekran Statystyki** (`#/statystyki`, czwarte kółko w pasku):
  - *Czas i rytm:* **Czas czytania** (heatmapa, wiersz = tydzień, różowe pola od 60 min) i **Dni tygodnia** (rozeta).
  - *Tropy:* **Najdalej od początku**.
  - Stuknięcie w pole albo płatek przenosi je do dużej liczby; „jak liczone” pod „i”.

## Jej decyzje
- Heatmapa: wiersz = tydzień. Kolory z próbnika: heatmapa tło `#05094d`, stopnie `#634d38` `#93702d` `#d6a11e` `#f6b3d3`; rozeta tło `#d0472f`, płatki `#fffcf5`, wyróżniony `#d6a11e`, gwiazda `#05094d`.
- **Wygoda ponad ilość treści** — mało tekstu, liczb i symboli naraz, nagłówki zwykłymi słowami, szczegóły po stuknięciu. Obowiązuje wszędzie (`docs/STYL.md`, „Wygoda i ilość treści”).
- Układ kafli przyjęty „na razie”. Wspomniała „jeszcze poprawki”, ale ich nie podała.
- Z pięciu kafli Tropów na razie tylko „Najdalej od początku”. Pozostałe cztery (tropy, długość, kształt, mosty) **odłożone, nie odrzucone**.

## Wybrane przeze mnie, do jej potwierdzenia
- **Znak Statystyk w pasku: trzy słupki** — tymczasowy, żeby ekran był dostępny.
- W pasku pigułek tylko grupy, które mają kafle (dwie), zamiast siedmiu z przerywanym obrysem.
- Ponowne otwarcie hasła wraca do starego tropu (v30).

## Sprawdzone
Na jej kopii podstawionej w pamięci karty liczby zgadzają się z makietami (2,6 godziny; 5,3 hasła w poniedziałki; 3 kroki). 375 px, 900 px, dzień i noc, pusty ślad, zmiana czasu 25 paź, trop z 9 haseł, konsola bez błędów. **Niesprawdzone:** prawdziwy telefon.

## Otwarte
- Powtórzone tropy sprzed v30 (Wabi-sabi ×2, Albert Camus ×2) liczą się osobno; scalenie tylko za jej zgodą.
- Treaty of Nanking (EN) zaczyna się ogromną, uciętą tabelą boczną — `cleanArticle()` jej nie usuwa.
- Kolejne kafle: `STAT_GROUPS` w `app.js` (grupa → funkcje kafli), wspólny układ `statTile()`, kolory przez `--st-b/i/m/a`.

## Prompt dla kolejnego agenta
```
Pracujemy nad Zakamarkami: osobistym czytnikiem angielskiej Wikipedii (PWA, czysty HTML/CSS/JS, bez frameworka, GitHub Pages). Repozytorium: ~/Projekty/zakamarki (push na main = wdrożenie; hook pre-push uruchamia tools/check.mjs).

Na start:
1. Wywołaj skill task-observer (dziennik: ~/Projekty/.task-observer/observation-log.md); obserwacje OPEN stosuj, zwłaszcza O13–O36.
2. Sprawdź `ls docs/handoffs` — obowiązuje NAJNOWSZY handoff (przy pisaniu tego promptu: 019); jeśli jest nowszy, idź według niego i powiedz mi o tym. Przeczytaj go razem z CLAUDE.md, docs/STYL.md (sekcje „Wygoda i ilość treści” i „Statystyki”) i docs/STATYSTYKI.md. git status, git log -5.
3. Podgląd: preview_start {name: "zakamarki"}; w karcie fetch('/README.md', {cache:'no-store'}) = 200.

Zadanie — etap 5a, ciąg dalszy (po jednej decyzji naraz):
1. Zapytaj, jak v30–v32 działa na telefonie i jakie poprawki do kafli miałam na myśli. Poprawki przed nowymi rzeczami.
2. Pigułka Hasła: przeczytane akapity, zostawione w połowie, nowe hasła. Układ jak w .drafts/makiety/statystyki-kafle.html (tytuł, jedna liczba, rysunek, szczegóły pod „i”). Najpierw makieta na mojej kopii (wczytuję plik sama) i na sztucznych 10 tygodniach, wdrożenie dopiero po moim wyborze.
3. Potem Półki i zakreślenia: Na później, zakreślenia, dokąd prowadzą, sprawdzane słowa (zbierane od v30).
4. Znak czwartego kółka w pasku — trzy słupki są tymczasowe; pokaż 3–4 znaki w 24 px w prawdziwym pasku.
Cztery kafle Tropów (tropy, długość, kształt, mosty) są odłożone — nie wdrażaj ich bez mojego słowa.

Zasady: po polsku, krótko, wygoda używania zawsze obok wyglądu, mało tekstu i symboli naraz. Opcje próbką, kształtem, położeniem, bez zdań-pytań w interfejsie. Makiety tylko z serwera, sprawdzone w 375 px i nocą. Każdą odpowiedź kończ sekcją „Dalej”. Nigdy nie commituj moich danych ani plików kopii. Przy zmianie plików aplikacji podbij CACHE; przy zmianie schematu bazy DB_VERSION, migracja, BACKUP_VERSION i przypomnienie o kopii. Na koniec handoff 020 z promptem, aktualizacja PLAN/STYL, commit, push; pokaż obserwacje task-observer.
```
