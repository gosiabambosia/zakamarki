# Handoff: Zakamarki — mapa tropu (v33), dzienny czas czytania i nazwy kolorów (v34), znak Statystyk (v35), Pora dnia (v36)

**Data:** 2027-01-01
**Stan:** `zakamarki-v36` na `main`. Baza v5, kopia v5 (doszło pole `hlNames`; starsze pliki wczytują się bez zmian).
**Następny krok:** jej wybór w `.drafts/makiety/hasla-opcje.html`.

## Wdrożone (v33), z jej uwag z telefonu
- **Mapa tropu, „na później”:** żółty kwadrat dostaje każde hasło czekające na półce, także otwarte. Przyczyna: znak i napis miały osobne warunki; teraz decyduje `stepMark()`, z której korzystają też kropki tropów na starcie.
- **Legenda** przyklejona u góry arkusza razem z nagłówkiem. Nazwy jak na półkach: otwarte · Czytam · Przeczytane · Na później. Pytała, czy „przejrzane” to „aktualnie czytane”: nie, to ≥ 15% akapitów; bieżące hasło ma różowe tło.
- **Znak Węzłów:** gwiazda z logo.
- Przy okazji: kreski mapy na największym wcięciu nie przechodzą przez znaki; tydzień na przełomie miesięcy podpisany „30 lis–6 gru”; etykiety zakreślaczy dla czytnika ekranu zgodne z obecną paletą.
- **Porządek w repo:** CLAUDE.md i nagłówek `style.css` opisywały starą paletę; README bez Statystyk; powtórzenie w PLAN.

## Wdrożone (v34), jej wybór z pierwszej rundy
- **Czas czytania:** kafelek = jeden dzień (`heatTile()`).
- **„i” we wszystkich kaflach:** podpis na rysunku (`callout()` w SVG, `.st-pill` w HTML), reszta przygaszona, pod spodem „od kiedy”.
- **Nazwy kolorów zakreślaczy:** ekran Zakreślenia → „Nazwy kolorów”; widać je w pasku zaznaczenia, filtrze i statystykach. Klucz `hlNames` w `kv`; w kopii i imporcie (tutejsza nazwa wygrywa).
- **Kafel Zakreślenia** (usunięty w v36, powtarzał zakładkę): paski kolorów, po stuknięciu cele linków ze znakiem stanu.

## Odrzucone
„Czeka na Ciebie” i słoje „Nowe hasła”: „nieczytelne, niejasne i przekombinowane, przerost formy nad treścią”. Dni tygodnia jako kropki lub szerokie pola. Znaki: rozeta, rosnące kropki.

## Druga runda
- **Znak Statystyk:** A3, wdrożony (v35), wybrany pomiarem na jej prośbę.
- **Dni tygodnia z porami:** wszystkie cztery odrzucone; chciała średniej, nie konkretnego dnia tygodnia.

## Wdrożone (v36)
- **Pora dnia** (`hourTile()`): przeciętny dzień, słupki co 3 godziny; wizyta przez granicę pasma dzieli się na oba.
- Kafel Zakreślenia usunięty. Ikona Biblioteki pełna, jak reszta paska. Podpis „i” na rozecie nie zasłania już środka.

## Czeka na jej wybór
`.drafts/makiety/hasla-opcje.html`: (1) Nowe hasła A–D, (2) Zostawione w połowie A–D, (3) akapity w Czasie czytania A–C. Polecam A, A, A. `hasla.html` to wcześniejsza, odrzucona wersja z jedną formą na pozycję. Zasady z jej briefu: `docs/STYL.md`, „System statystyk”.

## Węzły — jak je zobaczyć
Węzeł wymaga linków z 3 różnych rodzin tropów. Policzone `computeNodes()` na tropie z jej ekranu (dane z bieżącej Wikipedii): po dodaniu **Anthology Film Archives** i **Underground film**, każde jako osobny trop ze startu i przeczytane w ≥ 15%, węzłów jest 13 zamiast 0 (Jonas Mekas, Experimental film, Tony Conrad…).

## Sprawdzone
375 px, dzień i noc, trop z rozwidleniami, skokiem i odłożonym hasłem; nazwy po przeładowaniu, w pasku i po połączeniu z kopią; konsola bez błędów. **Niesprawdzone:** prawdziwy telefon (zwłaszcza klawiatura przy wpisywaniu nazw), makiety na jej kopii.

## Otwarte
- Cztery kafle Tropów (tropy, długość, kształt, mosty) odłożone — nie wdrażać bez jej słowa.
- Powtórzone tropy sprzed v30 (scalenie tylko za zgodą); ogromna tabela boczna w Treaty of Nanking.
- `.drafts/` nie jest w gicie ani nigdzie indziej: makiety istnieją tylko na tym Macu.

## Prompt dla kolejnego agenta
```
Pracujemy nad Zakamarkami: osobistym czytnikiem angielskiej Wikipedii (PWA, czysty HTML/CSS/JS, bez frameworka, GitHub Pages). Repozytorium: ~/Projekty/zakamarki (push na main = wdrożenie; hook pre-push uruchamia tools/check.mjs).

Na start:
1. Wywołaj skill task-observer (dziennik: ~/Projekty/.task-observer/observation-log.md); obserwacje OPEN stosuj, zwłaszcza O13–O43.
2. Obowiązuje NAJNOWSZY handoff w docs/handoffs (przy pisaniu tego promptu: 020). Przeczytaj go razem z CLAUDE.md, docs/STYL.md („Wygoda i ilość treści”, „Statystyki”) i docs/STATYSTYKI.md. git status, git log -5.
3. Podgląd: preview_start {name: "zakamarki"}; w karcie fetch('/README.md', {cache:'no-store'}) = 200.

Zadanie — etap 5a, ciąg dalszy:
1. Zapytaj, jak v33–v36 działają na telefonie i czy pojawiły się Węzły. Poprawki przed nowymi rzeczami.
2. Weź mój wybór z hasla-opcje.html (jeśli go nie podałam, otwórz makietę i zapytaj) i wdroż pigułkę Hasła. Stuknięcie w „Zostawione w połowie” otwiera hasło w miejscu, w którym skończyłam.
3. Następna pigułka: Na później i sprawdzane słowa, według „Systemu statystyk” w docs/STYL.md. Sprawdź najpierw, czy nie powtarza innego ekranu. Kilka opcji na każdą pozycję (skill dataviz), z informacją, skąd to w planie i dlaczego ta forma. Makieta na mojej kopii (wczytuję plik sama), wdrożenie po moim wyborze. Aktualizuj „Gdzie jesteśmy” w docs/PLAN.md.
Cztery kafle Tropów są odłożone — nie wdrażaj ich bez mojego słowa.

Zasady: po polsku, krótko, wygoda używania zawsze obok wyglądu, mało tekstu i symboli naraz, jedno słowo na jeden stan. Opcje próbką, kształtem, położeniem. Makiety tylko z serwera, sprawdzone w 375 px i nocą. Uwagi z używania zapisuj jako zasady. Każdą odpowiedź kończ sekcją „Dalej”. Nigdy nie commituj moich danych ani plików kopii. Przy zmianie plików aplikacji podbij CACHE; przy zmianie schematu bazy DB_VERSION, migracja, BACKUP_VERSION i przypomnienie o kopii. Na koniec handoff z promptem, aktualizacja PLAN/STYL, commit, push; pokaż obserwacje task-observer.
```
