> Ta sama sesja ma dalszy ciąg w handoffie **019** (ekran Statystyki, v32). Prompt bierz stamtąd.

# Handoff: Zakamarki — porządek w tropach, PL/EN jako jedno hasło, zapis słów, heatmapa runda 2

**Data:** 2026-12-23
**Stan:** `zakamarki-v31` na `main` (v30 + odstęp liczb na okładkach), wdrożone. Baza **v5**, kopia **v5**. Jej kopia sprzed zmiany: 23.12, 01:50.
**Następny krok:** jej ocena pigułki Tropy (`.drafts/makiety/statystyki-tropy.html`), potem Hasła.

Sesję zaczął prompt z handoffu 016, ale stan prac był już po 017 (układ ekranu = pigułki, rozeta wybrana) — obowiązuje 017.

## Jej uwagi z czytania i co z nich wyszło
1. **Trop / PL dopiero na samej górze** → pasek pod nagłówkiem po lekkim przewinięciu w górę (`#topline`, `toggleTopline()`).
2. **PL jako odnoga** → jeden krok `{t, alt}`; chip podmienia krok i adres (`location.replace`), więc „wstecz” wychodzi do poprzedniego hasła. 4 stare pary składane raz przy pierwszym starcie (`foldVersions`, flaga `versionsFolded`) i przy imporcie kopii v1–v4.
3. **Powtórne otwarcie = nowy trop** (15 razy w jej danych) → wraca do najświeższego tropu, w którym hasło już jest (`findPlace`). Wybrane przeze mnie z dwóch rozwiązań; drugie: zawsze nowy trop z odnośnikiem do starego. Stare powtórzone tropy zostały, nie scalałam ich.
4. **Przeczytane w „Czytam”** (Treaty of Nanking) — dwie przyczyny: systemowe „wstecz” otwierało hasło na 1 s i podbijało `rec.at` (jej podejrzenie było trafne), a wersja PL przeczytana 4/4 nie liczyła się dla EN 6/25. Teraz kolejność według `rec.last` (≥ 10 s albo nowy akapit), a na półce stoi dalsza z dwóch wersji.
5. **Trop automatyczny czy ręczny** → automatyczny, ale do porządkowania: × na mapie (z cofnięciem), a „do przeczytania” = Na później przypięte do hasła, z którego je odłożyła (przytrzymanie linku → Na później, bez otwierania). Zasada: `history` surowe, `trails` edytowalne.

## Statystyki
- **`słowa`:** magazyn `words`; słowo po 2 s na ekranie (samo zakreślanie się nie liczy), fraza po „Tłumacz”.
- **Heatmapa, runda 2:** `.drafts/makiety/statystyki-heatmapa.html`; **wybrała 1 (wiersz = tydzień)**.
- **Próbnik kolorów** `.drafts/makiety/statystyki-kolory.html`: heatmapa i rozeta naraz, stuknięcie w część kafla albo pole pod nim wybiera, co się koloruje; paleta = jej kolory (kropka) i ich odmiany; cofnij, od nowa, dzień/noc, „kopiuj”. Wybór trzyma localStorage przeglądarki (`mk-stat-kolory`). Kolor tekstu dobiera się sam według kontrastu. **Wybrane kolory zapisane w STYL.**
- **Kafle uproszczone** `.drafts/makiety/statystyki-kafle.html` po jej uwadze o natłoku tekstu: tytuł, jedna liczba, forma, szczegóły pod „i”, wartości po stuknięciu. Róż od 60 min (rekord w jej danych: 35 min). Rozeta liczy już według zasad v30 (PL/EN jedno hasło, bez otwarć < 5 s), stąd 5,3 zamiast 6 w poniedziałki.
- **Układ kafli przyjęty „na razie”.** **Tropy:** pięć kafli w `statystyki-tropy.html` (formy w STYL, definicje w STATYSTYKI). Sztuczny ślad 46 tropów wbudowany w makietę (`synthTrees`). Powtórzone tropy sprzed v30 (Wabi-sabi ×2, Albert Camus ×2) liczą się osobno, tak jak na liście Tropy; scalenie tylko za jej zgodą.
- **v31:** „9/26” na karcie „Czytaj dalej” dziedziczyło −1,66 px odstępu od wielkiej litery okładki; `.lvl b` ma teraz własny odstęp +0,03 em.

## Sprawdzone
Logika tropów na jej kopii tylko w pamięci (641 usunięć, żadna rodzina się nie rozpadła; historia od nowa: 23 rodziny zamiast 38). W przeglądarce 375 px: migracja v4 → v5, chip PL i „wstecz”, pasek (dzień, noc), mapa, cofanie, zapis słów, import kopii v4. **Niesprawdzone:** prawdziwy telefon z Androidem (gest „wstecz”, przytrzymanie linku).

## Zauważone, nie ruszane
- Treaty of Nanking (EN) zaczyna się ogromną boczną tabelą „History of Hong Kong”, uciętą z prawej — `cleanArticle()` nie usuwa takich paneli.
- Odłożone przed v30 nie mają `savedMeta.from`, więc nie pojawią się na mapach.
- Półka Na później (33) jest nadal płaska; pogrupowanie jej po tropach to możliwy następny krok, gdy uzbierają się `savedMeta`.

## Prompt dla kolejnego agenta
```
Pracujemy nad Zakamarkami: osobistym czytnikiem angielskiej Wikipedii (PWA, czysty HTML/CSS/JS, bez frameworka, GitHub Pages). Repozytorium: ~/Projekty/zakamarki (push na main = wdrożenie; hook pre-push uruchamia tools/check.mjs).

Na start:
1. Wywołaj skill task-observer (dziennik: ~/Projekty/.task-observer/observation-log.md); obserwacje OPEN stosuj, zwłaszcza O13–O35.
2. Przeczytaj CLAUDE.md, docs/STYL.md (sekcja Statystyki), docs/STATYSTYKI.md i NAJNOWSZY handoff w docs/handoffs/ (przy pisaniu tego promptu: 018). git status, git log -5.
3. Podgląd: preview_start {name: "zakamarki"}; fetch('/README.md', {cache:'no-store'}) w karcie = 200.

Zadanie — etap 5a, ciąg dalszy:
1. Zapytaj, jak v30 działa na telefonie (pasek, PL, mapa z ×, Na później na mapie); poprawki przed nowymi rzeczami.
2. „Tropy”: jej ocena .drafts/makiety/statystyki-tropy.html („Czas i rytm” przyjęte, STYL). Zasada „Wygoda i ilość treści” w STYL obowiązuje na każdym ekranie.
3. Kolejne pigułki grupy 1: Hasła, Półki i zakreślenia — po jednej, w układzie z statystyki-kafle.html.
4. Znak czwartego kółka w pasku, ekran #/statystyki, CACHE +1.

Zasady: po polsku, krótko, jedna decyzja naraz, opcje próbką/kształtem/położeniem. Makiety tylko z serwera, wąski panel (~480 px). Każdą odpowiedź kończ sekcją „Dalej”. Nigdy nie commituj jej danych ani plików kopii. Na koniec handoff, aktualizacja PLAN/STYL, commit, push; pokaż obserwacje task-observer.
```
