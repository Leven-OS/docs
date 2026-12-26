# 9. Design jazyk aplikací

Podle tohohle vypadá a chová se každá naše aplikace. Hodnoty jsou v [tokens.json](tokens.json), základní pravidla v [1. Design systém](01-design-system.md). Co tu není, řeší se stejně jako v aplikaci Nastavení, nevymýšlí se nové.

## Charakter

Nástroj, ne hračka. Klidná plocha, přesné zarovnání, jeden akcent. Profesionální dojem dělá to, že nic není navíc:

- **Jednolité plochy.** Jedna lišta nebo panel má jeden podklad. Nedělí se na různě barevné bloky.
- **Zelená je vybraná, zapnutá nebo hlavní věc.** Nic jiného.
- **Jedno zaoblení** všude, i u prvku uvnitř prvku.
- **Jedna osa.** Texty pod sebou začínají na stejné svislici, i když mají různé ikony.
- **Data mají přednost.** Ovládání ustupuje obsahu: u videa a PDF se schová, u souborů je ztlumené.
- **Žádné ozdoby:** přechody jako dekorace, barevné ikony funkcí, velké prázdné dlaždice, uvítací obrázky, emoji.

## Stavba okna

```
┌ rám 42 px: název uprostřed, Skrýt · Zvětšit · Zavřít ───────┐
├ lišta nástrojů 48 px ───────────────────────────────────────┤
│ bok 208 px │ obsah (bok jde až nahoru, vedle lišty)         │
│            │                                                │
├────────────┴ stavový řádek 32 px (jen když má co říct) ─────┤
```

| Část | Podklad | Pravidlo |
|---|---|---|
| Lišta nástrojů | `pruh` | vlevo pohyb (zpět, vpřed), uprostřed kde jsem, vpravo hledání a „Další“. Nejvýš sedm prvků |
| Bok | `bokPlocha`, světlejší, přes celou výšku okna | navigace. Pod 720 px šířky se schová a otevře ho tlačítko |
| Obsah | `plochaHorni`, téměř krytý | seznamy, stránky, obrázky. Čitelnost nesmí záviset na tapetě |
| Stavový řádek | `pruh` | počet, vybráno, průběh. Nikdy tlačítka |
| Karta nad obsahem | `zvednute` | nabídka, dialog, hledání v dokumentu |

Nejmenší okno 640 × 420. Aplikace si pamatuje velikost okna a poslední volby zobrazení, nikdy ne polohu (řídí ji KWin).

## Prvky

Všechny jsou ve společné knihovně, seznam je v [1. Design systém](01-design-system.md#společná-knihovna). Hlavní tlačítko je v okně jen jedno. Nabídka má nejvýš deset položek, ničivá je poslední a oddělená mezerou.

## Chování

- **Otevření:** okno se ukáže hned s kostrou, obsah doteče. Čekání nad 300 ms má průběh, nad 5 s i „Zrušit“.
- **Dlouhá práce nikdy v kreslicím vlákně.** Kopírování 10 GB ani PDF s tisíci stranami okno nezmrazí.
- **Vrátit zpět** místo ptaní. Ptáme se jen na to, co vrátit nejde (smazat natrvalo, přepsat).
- **Chyba** řekne co se nepovedlo, proč a co teď. Ukáže se tam, kde vznikla, a zůstane, dokud ji člověk nezavře.
- **Prázdný stav:** jedna věta a jedna akce, vlevo nahoře v obsahu, bez obrázku.
- **Výběr:** klik vybere, dvojklik otevře, Ctrl přidá, Shift rozsah, tažení v prázdnu výběrový obdélník.
- **Celá obrazovka** (video, prezentace): ovládání zmizí po 2 s bez pohybu myši.
- **Přetahování** mezi aplikacemi funguje všude, kde je soubor vidět.

## Společné zkratky

| Zkratka | Co udělá |
|---|---|
| Ctrl+O, Ctrl+W, Ctrl+Q | otevřít, zavřít okno, ukončit |
| Ctrl+F, Esc | hledat, zavřít hledání nebo nabídku |
| Ctrl+Z, Ctrl+Shift+Z | zpět, znovu |
| Ctrl+plus, minus, 0 | přiblížit, oddálit, výchozí |
| F11 | celá obrazovka |
| Alt+šipky | zpět a vpřed v historii |
| Menu nebo Shift+F10 | nabídka pravého tlačítka |

Každá akce jde provést klávesnicí a má jméno pro čtečku. Fokus je vidět jen při ovládání klávesnicí.

## Z čeho se aplikace staví

- **Jádro v Rustu**, vzhled v QML modulu `Vzhled`, spojení přes knihovnu `cxx` a tenký most v C++. (CXX-Qt zamítnuto: pro CMake potřebuje další nástroje mimo Ubuntu a crates.io a svázalo by jádro s verzí Qt.) Aplikace pak vypadají stejně jako zbytek prostředí a mění se s Nastavením za běhu, a přitom je práce se soubory a daty rychlá a bezpečná.
- Zamítnuto: Slint, iced a GTK. Každé by znamenalo psát celý vzhled podruhé a neuměly by rozmazané okno ani společné prvky.
- Nestavíme od nuly, co už linuxový svět umí dobře: video přehrává **mpv** (libmpv), PDF kreslí **Poppler**, náhledy, koš, připojené disky a výchozí aplikace jdou přes standardy freedesktop.
- Každá aplikace je vlastní program ve složce `aplikace/<jméno>`: `jadro/` (Rust bez Qt, s testy), `src/` (most do QML), `qml/`, `preklady/`.
- Texty zdrojově anglicky, čeština v `preklady/*_cs.ts`. Barvy, mezery a písma jen z `Tokeny`.
- Rozpočet: okno do 400 ms, v klidu 0 % procesoru, do 120 MB paměti bez otevřeného obsahu. Jsou to cíle, neměřené.

## Soubory

```
│ ‹ › ↑ │ Domů › Dokumenty › Smlouvy          │ ⌕ │ ▦ ☰ │ ⋯ │
│ Domů        │ Název            Změněno       Velikost     │
│ Plocha      │ 📁 Smlouvy       včera 14:20   3 položky     │
│ Dokumenty…  │ 📄 nájem.pdf     12. 12. 2026  240 kB        │
│ Koš         │                                              │
│ Disky       │                                              │
├─────────────┴ 24 položek, vybráno 2 (1,2 MB) ──────────────┤
```

- Cesta jsou klikací díly, klik do prázdna (nebo Ctrl+L) ji změní na text. Zobrazení: seznam a mřížka, pamatuje se pro složku.
- Přejmenování na místě (F2), nová složka, kopírovat, vyjmout, vložit, koš, vrátit zpět. Konflikt nabídne Nahradit, Přeskočit, Nechat oba.
- Kopírování má průběh ve stavovém řádku a jde zrušit. Rozepsaný soubor se nikdy netváří jako hotový: píše se stranou a přejmenuje až na konci.
- Složka se sama obnoví, když se v ní něco změní. Skryté soubory Ctrl+H.

## Přehrávač

```
│                       obraz nebo obal alba                 │
│                                                            │
│ 01:12 ━━━━━━━━●───────────────────────────────── 04:35     │
│ název, umělec      ⏮  ⏯  ⏭        🔊━━●──  titulky ⋯  ⛶   │
```

- Jedna aplikace na video i hudbu. Ovládání leží přes obraz na průsvitné ploše a mizí.
- Mezerník pauza, šipky 5 s, nahoru a dolů hlasitost, F celá obrazovka, M ztlumit, dvojklik na obraz celá obrazovka.
- Fronta z otevřené složky, titulky a zvuková stopa v nabídce, rychlost 0,5 až 2. Pokračuje tam, kde se skončilo.
- Ovládá se i zvenku přes MPRIS, aby ho uměl boční panel a klávesy na klávesnici.

## PDF

```
│ ☰ │  strana 3 z 48  │  −  110 %  +  ↔ │        ⌕ │ ⋯ │
│ náhledy  │                                                 │
│  1       │            strana na neutrálním podkladu        │
│ [2]      │                                                 │
```

- Plynulé posouvání celým dokumentem, kreslí se jen viditelné strany a jejich okolí. Přiblížení Ctrl+kolečko k ukazateli.
- Bok: náhledy nebo obsah dokumentu. Hledání zvýrazní všechny výskyty a skáče po nich. Text jde označit a zkopírovat.
- Pamatuje si poslední stranu. Odkazy v dokumentu fungují, na web se nejdřív zeptá.
- Strany zůstávají bílé i v tmavém motivu, „Tmavé strany“ je volba v nabídce.
