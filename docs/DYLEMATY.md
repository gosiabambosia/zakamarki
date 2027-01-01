# Zakamarki — problemy, dylematy i rozwiązania

Lista na jej prośbę (2027-01-01): co się nie udało, dlaczego i co zadziałało. Czytaj przed projektowaniem nowego ekranu lub kafla; dopisuj po każdej sesji. Szczegóły wyglądu: `STYL.md`, stan planu: `PLAN.md`.

## Jak pracujemy
| Problem | Rozwiązanie |
|---|---|
| Nowe rzeczy, zanim wiadomo, jak działają stare | **Sesję zaczynaj od pytania, jak jej się z tego korzysta**, chyba że sama o tym napisze. Poprawki przed nowościami. |
| Jedna gotowa wersja do przyjęcia albo odrzucenia | Kilka opcji na każdą pozycję, z rekomendacją i powodem. |
| „Co my właściwie robimy i czemu?” | Zawsze: miejsce w planie, skąd pomysł, dlaczego ta forma. Tabela „Gdzie jesteśmy” w `PLAN.md`. |
| „Więcej opcji” zrozumiane jako nowe pomysły | To warianty tego, co już lubi, a nie coś innego. |
| Inspiracje zastosowane nie do tej rzeczy | Powiedzieć, do czego je odnoszę; wybranej formy nie przebudowywać. |

## Statystyki
| Problem | Rozwiązanie |
|---|---|
| Kafle powtarzające inny ekran (zakreślenia, zostawione w połowie, na później) | Test przed makietą: „gdzie to już widać?”. Jeśli gdziekolwiek, odpada. |
| Osobny kafel na jedną liczbę | Dołączyć do pokrewnego (akapity przy godzinach, nowe hasła jako zdanie w połączeniach). |
| Jedna długa noc wypełniała skalę tygodnia | Kafelek = jeden dzień; noc należy do dnia, w którym się zaczęła. |
| „Średnio” pokazane jako dzień tygodnia × pora | Najpierw zdanie: co na co dzielone i po czym uśredniane. Dopiero potem wykres. |
| Metafory do rozszyfrowania (słoje, przegródki, dzielone płatki) | Formy dosłowne: siatka dni, słupki, paski z nazwą i liczbą. |
| Wykres powtarzający liczbę (18 z 24 jako pigułki) | Wykres pokazuje to, czego liczba nie powie. |
| Liczba o całości, wykres o częściach, niejasny podpis | Tytuł, liczba i wykres o tym samym; podpis jako pełny sens. |
| Objaśnienia „i” w innych kategoriach na każdym kaflu | Podpis na samym rysunku, pod spodem tylko „od kiedy”. |

## Czytelność
| Problem | Rozwiązanie |
|---|---|
| Blade podpisy, słabe wyróżnienia (zgłoszone dwa razy) | Tekst i podpisy co najmniej 6:1, elementy 3:1, podpis w kolorze tekstu. Pilnuje `tools/check.mjs`. |
| Ciemne słupki na nasyconym średnim tle, „za ciemno” | Jasne tło z mocnym słupkiem albo granat z jasnymi kształtami. |
| Dwa kafle w tym samym kolorze obok siebie | Mapa kolorów w `STYL.md`. |
| Ten sam stan pod dwiema nazwami („przejrzane” / „Czytam”) | Jedno słowo na jeden stan, wszędzie. |
| Legenda na dole, po przewinięciu | Legenda zawsze widoczna razem z rysunkiem. |

## Połączenia haseł (graf)
- **Dylemat:** pokazać całość czy jedno hasło? Całość była nieczytelna, samo jedno hasło wyglądałoby dziwnie przy wielu powiązaniach. **Rozwiązanie:** oba. W widoku ogólnym tylko nazwy głównych haseł i dwie najmocniejsze linie na hasło; po stuknięciu wyłącznie wybrane hasło i połączone z nim, po 8 z nazwami, reszta pod „jeszcze…”.
- **Kropki w tle, których nie da się stuknąć:** nie rysować niczego, co nie reaguje. Hasła bez połączeń też nie są rysowane.
- **Dużo grup w przyszłości:** pięć barw dla największych grup, reszta neutralna; kolorów nie przybywa. Barwa idzie za najstarszym hasłem grupy, więc nie przeskakuje.
- **Dużo haseł:** najwyżej 60 na rysunku, z dopiskiem, ile jest wszystkich. Sprawdzone na 18, 60 i 250.
- **Atlas (5b)** ma rozwinąć ten graf, nie powtórzyć go.

## Ikony paska
- Mieszały się kreska i wypełnienie. Wszystkie znaki mają być **pełne**, o powierzchni ok. 200–270 px² i wysokości ok. 19–20 px (gwiazda wyższa, bo ma cienkie ramiona). Mierzyć, nie oceniać na oko.
- Szczegóły wewnątrz (paski na grzbietach) w 25 px robią bałagan. Trzy równe pionowe kształty wyglądają jak wykres słupkowy.
