# 4. Architektura

Základ: Plasma 6.6 na Kubuntu 26.04 (varianta A z [průzkumu](../PRUZKUM.md)). Rozhodl technický vedoucí z pověření majitele, platí s podmínkou z prototypu níže.
Aktuální Plasma je už 6.8. Zůstáváme na 6.6, protože má placenou údržbu do dubna 2029 [1]. Další základ vybereme s Kubuntu 28.04.

`<ID>` zastupuje budoucí technický název. Je na jednom místě, viz [7](07-projekt.md).

## Z čeho se skládá

| Část | Co dělá | Čí je | Jazyk |
|---|---|---|---|
| Správce oken KWin | okna, monitory, rozmazání, zámek vstupu | KDE, beze změn | |
| Shell | panel, menu, plocha, widgety, oznámení, rychlé nastavení, Odkladiště | náš samostatný program nad KWin | QML, C++ jen kde QML nestačí |
| Rám oken | titulek a tlačítka | náš doplněk pro KWin | C++ |
| Zámek | zamykací obrazovka | náš vzhled, přihlášení řeší KDE | QML |
| Nastavení | devět oddílů | naše samostatná aplikace | QML, C++ |
| Zařízení | služba nad Zima Connect | naše, samostatný proces | Rust |
| Síť, zvuk, Bluetooth, tisk, napájení | | NetworkManager, PipeWire, BlueZ, CUPS, PowerDevil | |

### Shell je samostatný program (schválil majitel 23. 12. 2026)

Složka `shell/` je vlastní program nad KWin, neběží uvnitř `plasmashell`. KWin, seznam oken, spouštění aplikací a zkratky jsou dál od KDE. Zdrojové QML panelu a menu by šlo z větší části použít i uvnitř `plasmashell`.

- **Přínos:** spustí se jen to, co používáme. Cizí widget nás neshodí. Vzhled ani chování nezávisí na vnitřku Plasmy, který se mezi verzemi mění.
- **Cena:** oznámení, ikony na liště, ukazatel hlasitosti a widgety musíme zapojit sami. Widgety z Plasmy v panelu nepoběží (stejně jsme je nechtěli nabízet). Obnovu po pádu si nastavíme sami.

**Pravidla**

1. KWin ani Plasmu neupravujeme. Chybu opravujeme u nich. Vlastní verze jen dočasně, se zapsaným důvodem.
2. Co nejméně procesů. Nová služba jen tehdy, když by její pád jinak shodil panel.
3. Shell nikdy nečeká na síť, disk ani službu. Vše asynchronně, s prázdným stavem.
4. Vzhled čte jen tokeny. Sestavení z `tokens.json` vytvoří QML soubor. Barva nebo číslo mimo něj neprojde kontrolou.
5. Shell zná jen vlastní rozhraní (`Zarizeni`, `Hledani`, `Okna`), ne přímo KDE nebo Zima Connect. Výměna základu pak nezasáhne vzhled.
6. Widgety třetích stran z Plasmy neběží. Uvnitř panelu by ho mohly shodit.

## Pády a obnova

| Spadne | Následek | Obnova |
|---|---|---|
| Shell | okna zůstanou | systemd ho pustí znovu. Výchozí hranice Plasmy je 3× za 60 s, pak zůstane dole. Na to navážeme nouzový režim |
| Shell potřetí | | nouzový režim: výchozí nastavení a bez widgetů, původní nastavení uložené stranou |
| Zařízení | zmizí Moje zařízení | samo, s prodlužující se pauzou. Po páté pauza hodinu |
| Zámek | obrazovka zůstane zamčená | KWin drží zámek, spustí se nový |
| KWin | chvíli černo | KWin se vrátí, aplikace v Qt mohou přežít (`QT_WAYLAND_RECONNECT`) [2]. U GTK, prohlížečů a starších aplikací s tím **nepočítáme** |

Odkladiště, poloha ikon i nastavení se ukládají při změně, ne při ukončení.

## Nastavení a data

- Naše nastavení: jeden čitelný soubor v `~/.config/<ID>/`, obsahuje číslo verze.
- Shell i aplikace Nastavení soubor hlídají a změnu poznají hned. Každý zapisuje jen to, co sám změnil, takže si navzájem nic nepřepíšou. Poškozený soubor za běhu nikoho neshodí.
- Síla rozmazání je v KWin společná pro celý systém, shell ji zapisuje do `kwinrc`. Úplné vypnutí platí jen pro naše plochy.
- Zápis vždy do vedlejšího souboru a přejmenovat. Před přechodem na novou verzi záloha, drží se tři.
- Poškozený soubor: vezme se záloha, pak výchozí stav. Původní se uloží stranou a uživatel dostane zprávu.
- Data (Odkladiště, poznámky) v `~/.local/share/<ID>/`, dočasné v `~/.cache/<ID>/`. Smazat mezipaměť je vždy bezpečné.
- Hodnoty KWin a barvy měníme přes jejich vlastní rozhraní. Oddělení od běžné Plasmy viz [3.3](03-vice-prostredi.md).

## Cizí aplikace a jednotný vzhled

Úplná jednota nejde a nebudeme ji slibovat.

| Aplikace | Co zařídíme | Co ne |
|---|---|---|
| Qt a KDE | barvy, písmo, ikony, rám | vlastní tvary prvků. Nový nástroj Union je v 6.7 jen ukázkou a v 6.6 není [3] |
| GTK 3 | motiv barev, písmo, ikony | |
| GTK 4 / libadwaita | světlý a tmavý, akcent, písmo | titulek a tvary si kreslí samy |
| Prohlížeče, Electron | světlý a tmavý, volba systémového rámu | vnitřek |
| Flatpak | světlý a tmavý a výběr souborů přes portály | |

Ikony: vlastní pro naše nástroje a běžné funkce (kolem 60), jinak sada Papirus, nikdy Breeze.
Výchozí aplikace: hotové a udržované. Soubory Dolphin s naším nastavením, prohlížeč Firefox. Přesný seznam až s OS.

## Struktura repozitáře

```
shell/        panel, menu, plocha, oznámení, rychlé nastavení
  komponenty/ tlačítko, řádek, plocha, přepínač. Jediné místo se vzhledem
vzhled/       společný základ: tokeny, prvky, písmo, tapety, uložené nastavení, rozmazání a stín
ram/          rám oken, běží uvnitř KWin
zalohy/       zálohování bez okna, Rust bez Qt, spouští ho shell
sluzby/       systémové služby přes D-Bus (UDisks a další), bez vzhledu
nastaveni/    aplikace Nastavení
ramy/         rám oken
zamek/        zamykací obrazovka
zarizeni/     popis rozhraní a zkušební náhrada služby
sezeni/       spuštění, výchozí hodnoty, nouzový režim
tokeny/       tokens.json a převod do QML
baleni/       balíček deb, instalace jedním příkazem
testy/
docs/
```

Jeden repozitář pro prostředí. Zima Connect zůstává samostatný, protože žije i na Windows a Androidu.

## Co musí potvrdit prototyp

Seřazeno podle toho, co by nás nejvíc vrátilo. První tři body jsou podmínka pro celý základ.

| # | Otázka | Když ne |
|---|---|---|
| 1 | Spustí se vlastní shell vedle Plasmy a po odhlášení ji nechá v pořádku? | návrat k výběru základu |
| 2 | Matná plocha s rozmazáním přesně podle zaoblení 16, bez zubů a prosvítání v rozích? | krytá plocha bez rozmazání, pokud i tak vypadá dobře |
| 3 | Seznam oken, náhledy, minimalizace do správné ikony? | návrat k výběru základu |
| 4 | Oddělené nastavení KWin, které neprosákne do aplikací? | cesta 3 v části 3.3 |
| 5 | Vlastní rám se zaoblením 12 a plynulou změnou velikosti? | obyčejný rám Plasmy v našich barvách |
| 6 | Dá se od KWin zjistit začátek tažení? | Odkladiště reaguje až nad panelem |
| 7 | Který klient obnoví polohu okna v 6.6? | neslibujeme, už rozhodnuto |
| 8 | Spotřeba a plynulost v rámci [rozpočtu](06-kvalita.md)? | ubírat efekty, ne funkce |

### Odpovědi k 23. 12. 2026 (KWin 6.6.7, zkušební Linux ve WSL)

| # | Stav |
|---|---|
| 1 | Zčásti ano. Shell běží nad KWin s vlastním nastavením v oddělené složce. Neověřeno: přihlášení vedle Plasmy a návrat do ní |
| 2 | Ano. Rozmazání pod menu sleduje zaoblení. Prohlédnuto na snímku v měřítku 100 %, jiná měřítka ne |
| 3 | Zčásti ano. Seznam oken, spuštění, skrytí a návrat klikem na ikonu fungují. Náhledy a animace do ikony zatím nejsou |
| 5 | Ano. Vlastní rám `ram/`: průsvitná lišta, zaoblení celého okna, stín. Zavření i Rozvržení funguje u cizích i našich oken |
| 4, 6, 8 | zatím nezkoušeno. Výkon tu měřit nejde, grafiku počítá procesor |

**Mezery oken (vyzkoušeno).** Dlaždicím stačí vlastní odsazení KWin, u kraje i mezi okny vyjde stejně. Zvětšené okno KWin odsadit neumí, dělá to náš malý skript `shell/kwin/mezery.js`, který shell do KWin nahraje a při ukončení odebere. Bez skriptu zvětšené okno sahá ke krajům, nic se nerozbije.
Slepé cesty: vyhrazené místo u krajů se s odsazením dlaždic sčítá; vlastní poloha dlaždic nejde, KWin drží sousední hrany spojené.
**Rozvržení (hotové).** Tlačítko v rámu řekne shellu, shell se KWin zeptá na okno, ukáže nabídku a výběr předá krátkým skriptem `shell/kwin/rozvrzeni.js`. Okna jsou ve skutečných dlaždicích KWin se společnou hranicí. Když shell neběží, tlačítko okno zvětší.
**Rám** je kvůli stabilitě co nejmenší, běží totiž přímo ve správci oken: jen maluje, nastavení pouze čte a na disk nezapisuje.
**Cizí aplikace.** Shell zapisuje barvy do `kdeglobals`, KDE aplikace se přebarví za běhu. Rám, rozmazání i barvy tak zatím sdílí i Plasma stejného uživatele. Oddělení je otázka 4.

## Zdroje

1. [Kubuntu: Bullet-Proof KDE](https://kubuntu.org/news/kubuntu-26-04-1-bullet-proof-kde/), [Kubuntu Discourse](https://discourse.ubuntu.com/t/kubuntu-26-04-1-and-what-bullet-proof-kde-actually-changes/87532)
2. [David Edmundson: aplikace přežijí pád správce oken](https://discuss.kde.org/t/qtwayland-6-6-brings-robustness-through-compositor-handoffs/4866), [hlášení 503070](https://bugs.kde.org/show_bug.cgi?id=503070)
3. [Union, léto 2026](https://planet.kde.org/arjen-hiemstra-2026-08-05-union-summer-2026-update/)

Ve zdrojovém kódu větve 6.6 přímo ověřeno: služba `plasmashell` (3 pády za 60 s), rozmazání, sytost a minimalizace v KWin. Zbytek přes výsledky vyhledávání. Co už jsme spustili, je v tabulce výše.
