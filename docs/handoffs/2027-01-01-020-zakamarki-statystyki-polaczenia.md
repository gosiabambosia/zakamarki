# Handoff: Zakamarki — statystyki 5a gotowe, graf połączeń (v41)

**Data:** 2027-01-01
**Stan:** `zakamarki-v41` na `main`. Baza v5, kopia v5 (doszło pole `hlNames`; starsze pliki wczytują się bez zmian).
**Następny krok:** zapytać, jak jej się korzysta z v33–v41. Potem etap 5c, tematyka haseł (Wikidata).

## Wdrożone (v33–v41)
- **Mapa tropu:** żółty kwadrat dla każdego hasła z Na później, legenda przyklejona u góry, nazwy stanów jak na półkach.
- **Pasek ekranów:** dom (strona główna), cudzysłów, gwiazda (Węzły), koło z wycinkiem (Statystyki). Wszystkie pełne.
- **Nazwy kolorów zakreślaczy:** Zakreślenia → „Nazwy kolorów”; też w pasku zaznaczenia i w kopii.
- **Statystyki, cztery pigułki:**
  - *Czas i rytm:* Czas czytania (kafelek = dzień, godziny i akapity), Pora dnia (przeciętny dzień), Dni tygodnia.
  - *Hasła:* Nowe hasła w tygodniach, Tłumaczenia.
  - *Tropy:* Najdalej od początku.
  - *Połączenia:* graf przeczytanych haseł z kolorami grup (`netTile()`), liczba nowych haseł jako zdanie.
- „i” podpisuje rysunek; wspólne słupki `barSvg()`; kontrast kafli pilnowany w `tools/check.mjs`.

## Jej decyzje i zasady
Zebrane w `docs/DYLEMATY.md` (problemy i rozwiązania), `CLAUDE.md` („Jak prowadzić rundę”) i `docs/STYL.md`. Stan planu i test powtórzeń: `docs/PLAN.md`, „Gdzie jesteśmy”.

## Sprawdzone
375 px, dzień i noc; graf na 18, 60 i 250 hasłach (komplet nazw przy każdym haśle, brak samotnych punktów); nazwy kolorów po przeładowaniu i po połączeniu z kopią; konsola bez błędów. **Niesprawdzone:** prawdziwy telefon, zwłaszcza szybkość grafu i klawiatura przy wpisywaniu nazw kolorów.

## Otwarte
- Ciemniejsza czerwień „Dni tygodnia” (`#ad331e`, dla kontrastu) — zapytać, czy jej pasuje.
- Węzły wymagają linków z trzech osobnych tropów. Podpowiedziane do przeczytania ze startu: Anthology Film Archives i Underground film (13 węzłów zamiast 0).
- Cztery kafle Tropów (tropy, długość, kształt, mosty) odłożone — nie wdrażać bez jej słowa.
- Powtórzone tropy sprzed v30 (scalenie tylko za zgodą); ogromna tabela boczna w Treaty of Nanking.
- `.drafts/` (makiety, inspiracje) jest tylko na tym Macu.

## Prompt dla kolejnego agenta
```
Pracujemy nad Zakamarkami: osobistym czytnikiem angielskiej Wikipedii (PWA, czysty HTML/CSS/JS, bez frameworka, GitHub Pages). Repozytorium: ~/Projekty/zakamarki (push na main = wdrożenie; hook pre-push uruchamia tools/check.mjs).

Na start:
1. Wywołaj skill task-observer (dziennik: ~/Projekty/.task-observer/observation-log.md); obserwacje OPEN stosuj, zwłaszcza O13–O48.
2. Obowiązuje NAJNOWSZY handoff w docs/handoffs (przy pisaniu tego promptu: 020). Przeczytaj go razem z CLAUDE.md, docs/DYLEMATY.md, docs/STYL.md („Wygoda i ilość treści”, „Statystyki”) i docs/PLAN.md („Gdzie jesteśmy”). git status, git log -5.
3. Podgląd: preview_start {name: "zakamarki"}; w karcie fetch('/README.md', {cache:'no-store'}) = 200. Serwer bywa zatrzymywany po przerwie, wtedy uruchom go ponownie.

Zadanie:
1. Zacznij od pytania, jak mi się korzysta z v33–v41 (graf połączeń, statystyki, nazwy kolorów, nowe ikony), chyba że sama już o tym napisałam. Poprawki przed nowymi rzeczami.
2. Etap 5c, tematyka (Wikidata): epoki, miejsca, rodzaje haseł, ludzie. Najpierw wyjaśnij krótko, czym jest Wikidata i co z niej weźmiemy. Sprawdź na prawdziwych hasłach, jakie dane tam są i ilu hasłom ich brakuje. Zrób test powtórzeń.
3. Potem kilka opcji na każdą pozycję (skill dataviz), na danych dzisiejszych i kilka razy większych, z informacją, skąd to w planie i dlaczego ta forma. Wdrożenie po moim wyborze.
Cztery kafle Tropów są odłożone — nie wdrażaj ich bez mojego słowa.

Zasady: po polsku, krótko; mało tekstu i symboli naraz; kontrast policzony dla każdego tekstu; nic się nie powtarza; formy dosłowne, bez metafor do rozszyfrowania; nowy kafel spójny z poprzednimi i w innym kolorze niż sąsiad. Makiety tylko z serwera, sprawdzone w 375 px i nocą. Każdą odpowiedź kończ sekcją „Dalej”. Nigdy nie commituj moich danych ani plików kopii. Przy zmianie plików aplikacji podbij CACHE; przy zmianie schematu bazy DB_VERSION, migracja, BACKUP_VERSION i przypomnienie o kopii. Na koniec handoff z promptem, aktualizacja PLAN, STYL i DYLEMATY, commit, push; pokaż obserwacje task-observer.
```
