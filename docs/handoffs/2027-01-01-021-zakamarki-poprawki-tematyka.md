# Handoff: Zakamarki — poprawki po testach (v42), dane do tematyki

**Data:** 2027-01-01
**Stan:** `zakamarki-v42` na `main`, sprawdzone, że strona podaje tę wersję. Baza v5 i kopia v5 bez zmian. Nic niewypchniętego.
**Następny krok:** jak jej się korzysta z v42, potem jej wybór form tematyki (5c) i wdrożenie. Kafle tematyki są tylko w makiecie, nie ma ich w aplikacji.

## Wdrożone (v42, wszystkie z jej uwag)
- **Czytnik:** przypisy i źródła zwinięte na końcu hasła i poza licznikiem akapitów oraz paskiem postępu, po angielsku i po polsku. Hasło polskie otwarte wcześniej pokaże poprawioną liczbę po ponownym otwarciu.
- **Mapa tropu:** bez znaku i opisu „otwarte”; Na później = kropka w kolorze gwiazdki.
- **Główna:** tytuły na półkach .74 → .79 rem; kółko „tu jesteś” w kolorze gwiazdki, bez obrysu. Na później nie ma już osobnego znaku w kresce tropu, żeby ten sam kolor nie znaczył dwóch rzeczy.
- **Statystyki:** zakładka zostaje po odświeżeniu; pigułki wracają po lekkim ruchu w górę; mniejsze objaśnienia pod „i”; w Połączeniach reszta grafu gaśnie; w Dniach tygodnia „średnia z 7 poniedziałków”; „od 18 listopada” bez „razem”; większy odstęp godziny–akapity; trzy poziomy tekstu w Połączeniach.
- **Kolory:** Pora dnia, Dni tygodnia, Tłumaczenia (Czas i rytm = wersja B, Hasła = A). Wybrał je Claude; na koniec sesji poprosiła o wdrożenie tego, co zrobione, ale wersji nie wskazała wprost. Płatki i słupki mają dokładnie kolor gwiazdki z logo.
- Przy okazji: w grafie nazwa hasła nie leży już na linii.

## Czeka na jej wybór
**Tematyka:** `.drafts/makiety/tematyka.html`, Rodzaje (3 opcje), Epoki (3), Miejsca (2). Rekomendacja: Rodzaje A, Epoki B, Miejsca odłożyć. Ludzie i kategorie wypadły jako powtórzenia. Do ustalenia przy wdrożeniu: nazwa pigułki (dotąd „Tematyka”), jej kolory (makieta ma barwy robocze) i które hasła liczyć (makieta: wszystkie otwarte).

Kolorów plansz nie trzeba pytać drugi raz. Gdyby chciała je zmienić, wersje A, B, C są w `.drafts/makiety/kolory-plansz.html`.

Dane z Wikidaty, ich braki i sposób pobierania: `docs/PLAN.md`, „Gdzie jesteśmy”. Skrypty tylko lokalnie w `.drafts/wikidata/` (uruchamiać w tym katalogu po kolei): `wd.mjs` czyta kopię z Pobranych i pobiera fakty, `cls.mjs` ustala rodzaje z klas nadrzędnych (ok. 30 s), `mk.mjs` stosuje próg dwóch poziomów, ręczne poprawki i listę zamian krajów, po czym zapisuje dane makiety.

## Sprawdzone
375 px, dzień i noc, na jej kopii z 23 grudnia (tylko w pamięci przeglądarki na tym Macu, adres 127.0.0.1:8000); sześć haseł w dwóch językach; dymki przypisów i odnośniki do zwiniętego bloku; konsola bez błędów. **Niesprawdzone:** prawdziwy telefon.

## Otwarte
- Cztery kafle Tropów odłożone, nie wdrażać bez jej słowa.
- Powtórzone tropy sprzed v30; ogromna tabela boczna w Treaty of Nanking.
- Makiety w `.drafts/` są tylko na tym Macu i otwierać je trzeba spod 127.0.0.1:8000 (tam są dane testowe).

## Prompt dla kolejnego agenta
```
Pracujemy nad Zakamarkami: osobistym czytnikiem angielskiej Wikipedii (PWA, czysty HTML/CSS/JS, bez frameworka, GitHub Pages). Repozytorium: ~/Projekty/zakamarki (push na main = wdrożenie; hook pre-push uruchamia tools/check.mjs).

Na start:
1. Wywołaj skill task-observer (dziennik: ~/Projekty/.task-observer/observation-log.md); obserwacje OPEN stosuj, zwłaszcza O13–O52.
2. Obowiązuje NAJNOWSZY handoff w docs/handoffs (przy pisaniu tego promptu: 021). Przeczytaj go razem z CLAUDE.md, docs/DYLEMATY.md, docs/STYL.md („Wygoda i ilość treści”, „Statystyki”) i docs/PLAN.md („Gdzie jesteśmy”). git status, git log -5.
3. Podgląd: preview_start {name: "zakamarki"}; makiety z http://127.0.0.1:8000/.drafts/makiety/.

Zadanie:
1. Zapytaj, jak mi się korzysta z v42, chyba że sama już napisałam. Poprawki przed nowymi rzeczami.
2. Tematyka (5c): pokaż mi makietę tematyka.html z rekomendacją (Rodzaje A, Epoki B, Miejsca odłożyć) i wdróż to, co wybiorę. Kolory nowej planszy dobierz jako całość. Dane z Wikidaty zapisuj w pamięci podręcznej (nowy magazyn = DB_VERSION, migracja, BACKUP_VERSION według zasad w CLAUDE.md i przypomnienie o kopii).
Cztery kafle Tropów są odłożone — nie wdrażaj ich bez mojego słowa.

Zasady: po polsku, krótko; mało tekstu i symboli naraz; kontrast policzony dla każdego tekstu; kafle jednej planszy pasują do siebie kolorami; nic się nie powtarza; formy dosłowne. Makiety sprawdzone w 375 px i nocą. Każdą odpowiedź kończ sekcją „Dalej”. Nigdy nie commituj moich danych ani plików kopii. Przy zmianie plików aplikacji podbij CACHE. Na koniec handoff z promptem, aktualizacja PLAN, STYL i DYLEMATY, commit, push; pokaż obserwacje task-observer.
```
