# 6. Kvalita: rychlost, přístupnost, bezpečnost, testy

## Rozpočet výkonu

Cíle, ne naměřené hodnoty. Platí na referenčním slabém stroji: čtyřjádrový notebook kolem roku 2018 s integrovanou grafikou, 8 GB RAM, SSD, 1920×1080. Ten zatím nemáme, viz [7](07-projekt.md).

| Co | Cíl | Nepřijatelné |
|---|---|---|
| Otevření menu, první obraz | 50 ms | 120 ms |
| První výsledek hledání | 50 ms | 150 ms |
| Snímky animací stihnuté včas | 99 % | pod 95 % |
| Procesor v klidu, celé prostředí | 0,5 % | 2 % |
| **Paměť celého systému po přihlášení**, bez otevřených aplikací | 1,5 GB | 2 GB |
| Z toho naše relace i se správcem oken a službami KDE | 500 MB | 700 MB |
| Paměť shellu po přihlášení | 300 MB | 500 MB |
| Naše aplikace bez otevřeného obsahu (Obchod s obrázky 200 MB) | 120 MB | 200 MB |
| Paměť shellu po týdnu | nejvýš o 10 % víc | o 30 % |
| Od hesla po použitelnou plochu | 4 s | 8 s |
| Buzení procesoru, když se nic neděje | hodiny jednou za minutu | cokoli každou vteřinu |

**Paměť hlídá scénář `pamet`** a v celé sadě padne, když se mez překročí. Celek se počítá jako obsazená paměť bez mezipaměti disku, tu systém kdykoli uvolní. Meze ve zkoušce jsou přísnější než v tabulce, ať spotřeba neroste potichu. Po úspoře 25. 12. 2026: relace 434 MB, shell 191. První (podhodnocené) měření 25. 12. 2026 bez grafické karty: relace 395 MB, z toho shell 190 a správce oken 95; Soubory 117, Nastavení 109, Editor 105, Kalkulačka 94. Celý systém po startu změříme až s vlastním obrazem (B0), mez 1,5 GB je do té doby cíl. Co nepracuje, neběží: každá nová služba na pozadí musí mít zapsaný důvod a po práci skončit.

Vteřinový widget nebo opakované dotazování musí mít zapsaný důvod. Rozmazání se samo vypne, když grafika běží jen v softwaru.

## Přístupnost od první verze

- Vše ovladatelné klávesnicí: Tab mezi skupinami, šipky uvnitř, Escape zavírá, fokus se vrátí, kde byl.
- Každý prvek má jméno, roli a stav pro čtečku Orca. Příchozí oznámení čte.
- Kontrast podle [design systému](01-design-system.md), hlídá ho skript.
- Písmo 150 % a škálování 200 % zároveň, nic se nesmí uříznout.
- Omezit pohyb, vysoký kontrast (kryté plochy, silnější linky), větší ukazatel, lupa, jedním klikem v Nastavení a na přihlášení.
- Nic nezávisí jen na barvě, zvuku ani na přetažení. Přetažení má vždy náhradu v pravém kliku.

## Jazyky

- Čeština a angličtina od začátku, texty nikdy v kódu. Zdrojový jazyk je angličtina, aby mohli překládat i ostatní. Čeština je ale první, kterou schvalujeme.
- Čeština potřebuje tvary „1 soubor, 2 soubory, 5 souborů“. Věty se neskládají z kousků.
- Rozložení snese o 40 % delší text. Zprava doleva: psát kód tak, aby to šlo, oficiálně až později.
- Datum, čas a začátek týdne podle oblasti, ne podle jazyka.

## Bezpečnost a soukromí

- **Neodesíláme nic.** Žádná statistika, ani „anonymní“. Hlášení o pádu jen ručně, uživatel vidí celý obsah.
- Do internetu samy sahají jen: aktualizace, počasí (po přidání widgetu), zařízení mimo domov (po spárování). Každé jde vypnout a Nastavení je vyjmenuje.
- Zámek používá KWin a přihlášení PAM. Vlastní ověřování hesla nepíšeme.
- Schránka, Odkladiště a oznámení se nikdy nepíší do záznamů. Soubory s nimi mají práva jen pro uživatele.
- Aplikace z Flatpaku jdou přes portály: snímek obrazovky, kamera a soubory vždy s dotazem.
- Při sdílení obrazovky, kamery nebo mikrofonu je na panelu trvalý znak. Mikrofon a sdílení jde kliknutím ukončit. Kameru ne, cizímu programu ji bez správce vzít nejde, klik ukáže, kdo se dívá.
- Heslo správce chce jen systémové okno. Naše aplikace si o něj samy nikdy neřeknou. Okno říká, kdo o co žádá, klik vedle ho nezavře a klávesnici má jen ono.
- Bezpečnostní chyby: neveřejná adresa a odpověď do tří dnů, nejpozději s prvním vydáním.

## Testy

| Úroveň | Co | Kdy |
|---|---|---|
| Kontrola kódu | formát, lint QML, žádná barva ani rozměr mimo tokeny | před commitem |
| Jednotky | hledání, migrace nastavení, řazení ikon, převod tokenů | každá změna |
| Prostředí | shell v KWin bez obrazovky: spustí se, žádné varování QML | každá změna |
| Vzhled | snímky ve čtyřech podobách: světlá, tmavá, 100 a 150 %. Rozdíl nad 0,1 % posoudí člověk | každá změna vzhledu |
| Odolnost | zabít shell, službu zařízení, poškodit nastavení, zaplnit disk, odpojit monitor | každé vydání |
| Dlouhý běh | 7 dní s náhodnou prací, sleduje paměť a pády | každé vydání |
| Lidé | deset úkolů ze zadání, pět lidí bez Linuxu, bez nápovědy | po P1 a před vydáním |

**Virtuál neukáže** plynulost, výdrž baterie, uspání, více monitorů s různou frekvencí ani NVIDIA. Bez skutečného počítače se nesmí tvrdit, že to funguje.

**Vydání zastaví:** ztráta dat, odemčený zámek, pád v deseti úkolech, nečitelný text, překročený sloupec Nepřijatelné.
Úkol z testu s lidmi je splněný, když ho zvládnou 4 z 5. Jinak se mění návrh, ne nápověda.

## Definice hotové části

Funguje podle [chování](02-chovani.md), má všechny stavy, klávesnici, čtečku, oba motivy, oba jazyky, 150 % písma, omezený pohyb, test a snímek porovnaný s návrhem.
