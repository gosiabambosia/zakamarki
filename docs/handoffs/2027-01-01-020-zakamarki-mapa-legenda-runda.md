# Handoff: Zakamarki — poprawki mapy tropu (v33) i runda styczniowa

**Data:** 2027-01-01
**Stan:** `zakamarki-v33` na `main`. Baza v5, kopia v5 (bez zmian).
**Następny krok:** jej wybór w `.drafts/makiety/runda-styczen.html`, potem wdrożenie po jednym kroku.

## Wdrożone (v33), z jej uwag z telefonu
- **Mapa tropu, „na później”:** żółty kwadrat dostaje każde hasło czekające na półce, także otwarte. Przyczyna: znak i napis miały osobne warunki; teraz decyduje `stepMark()`, z której korzystają też kropki tropów na starcie.
- **Legenda** przyklejona u góry arkusza razem z nagłówkiem. Nazwy jak na półkach: otwarte · Czytam · Przeczytane · Na później. Pytała, czy „przejrzane” to „aktualnie czytane”: nie, to ≥ 15% akapitów; bieżące hasło ma różowe tło.
- **Znak Węzłów:** gwiazda z logo.
- Przy okazji: kreski mapy na największym wcięciu nie przechodzą przez znaki; tydzień na przełomie miesięcy podpisany „30 lis–6 gru”; etykiety zakreślaczy dla czytnika ekranu zgodne z obecną paletą.
- **Porządek w repo:** CLAUDE.md i nagłówek `style.css` opisywały starą paletę; README bez Statystyk; powtórzenie w PLAN.

## Czeka na jej wybór (niewdrożone)
Makieta `runda-styczen.html`, kroki 1–5; opis wariantów w `docs/STYL.md` („Runda styczniowa”). Moje rekomendacje: 1 — A i A, 2 — A, 3 — A, 4 — A, 5 — zacząć od „Czeka na Ciebie”.
- Nazwy kolorów: zapis w magazynie `kv` (bez zmiany `DB_VERSION`), ale trzeba je dodać do kopii zapasowej i importu.
- „Dni tygodnia” zmieniłoby jednostkę z haseł na minuty.

## Węzły — jak je zobaczyć
Węzeł wymaga linków z 3 różnych rodzin tropów. Policzone `computeNodes()` na tropie z jej ekranu (dane z bieżącej Wikipedii): po dodaniu **Anthology Film Archives** i **Underground film**, każde jako osobny trop ze startu i przeczytane w ≥ 15%, węzłów jest 13 zamiast 0 (Jonas Mekas, Experimental film, Tony Conrad…).

## Sprawdzone
375 px, dzień i noc, trop z rozwidleniami, skokiem i odłożonym hasłem, konsola bez błędów. **Niesprawdzone:** prawdziwy telefon, makieta na jej kopii.

## Otwarte
- Cztery kafle Tropów (tropy, długość, kształt, mosty) odłożone — nie wdrażać bez jej słowa.
- Powtórzone tropy sprzed v30 (scalenie tylko za zgodą); ogromna tabela boczna w Treaty of Nanking.
- `.drafts/` nie jest w gicie ani nigdzie indziej: makiety istnieją tylko na tym Macu.

## Prompt dla kolejnego agenta
```
Pracujemy nad Zakamarkami: osobistym czytnikiem angielskiej Wikipedii (PWA, czysty HTML/CSS/JS, bez frameworka, GitHub Pages). Repozytorium: ~/Projekty/zakamarki (push na main = wdrożenie; hook pre-push uruchamia tools/check.mjs).

Na start:
1. Wywołaj skill task-observer (dziennik: ~/Projekty/.task-observer/observation-log.md); obserwacje OPEN stosuj, zwłaszcza O13–O39.
2. Obowiązuje NAJNOWSZY handoff w docs/handoffs (przy pisaniu tego promptu: 020). Przeczytaj go razem z CLAUDE.md, docs/STYL.md („Wygoda i ilość treści”, „Statystyki”) i docs/STATYSTYKI.md. git status, git log -5.
3. Podgląd: preview_start {name: "zakamarki"}; w karcie fetch('/README.md', {cache:'no-store'}) = 200.

Zadanie — etap 5a, ciąg dalszy:
1. Zapytaj, jak v33 działa na telefonie i czy pojawiły się Węzły. Poprawki przed nowymi rzeczami.
2. Weź mój wybór z runda-styczen.html (jeśli go nie podałam, otwórz makietę i zapytaj o kroki po kolei). Wdrażaj wybrane, każdy krok osobnym commitem: czas i dni tygodnia, znak Statystyk, „i” we wszystkich kaflach, nazwy kolorów zakreślaczy (też w kopii i imporcie).
3. Połączone statystyki z kroku 5: najpierw poprawki makiety na mojej kopii (wczytuję plik sama), wdrożenie po moim wyborze. Potem przeczytane akapity i sprawdzane słowa.
Cztery kafle Tropów są odłożone — nie wdrażaj ich bez mojego słowa.

Zasady: po polsku, krótko, wygoda używania zawsze obok wyglądu, mało tekstu i symboli naraz, jedno słowo na jeden stan. Opcje próbką, kształtem, położeniem. Makiety tylko z serwera, sprawdzone w 375 px i nocą. Uwagi z używania zapisuj jako zasady. Każdą odpowiedź kończ sekcją „Dalej”. Nigdy nie commituj moich danych ani plików kopii. Przy zmianie plików aplikacji podbij CACHE; przy zmianie schematu bazy DB_VERSION, migracja, BACKUP_VERSION i przypomnienie o kopii. Na koniec handoff z promptem, aktualizacja PLAN/STYL, commit, push; pokaż obserwacje task-observer.
```
