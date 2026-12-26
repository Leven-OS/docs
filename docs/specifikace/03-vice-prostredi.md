# 3. Práce ve více prostředích

„Více prostředí“ si vykládám pěti způsoby. Řeším všechny, protože každý mění něco v základech:
více ploch, více monitorů, náš desktop vedle jiného, více lidí na počítači a více zařízení.

## 3.1 Více ploch

**Rozhodnutí: výchozí je jedna plocha, další vzniknou, až když je člověk chce.**

- Kdo plochy nezná, nesmí se v nich ztratit. Dokud je jedna, neukazuje se na panelu nic.
- Přidání: Super+Tab a „Přidat plochu“, nebo přetažení okna na okraj přehledu. Přepnutí: přehled, Ctrl+Alt+šipky, tři prsty na touchpadu.
- Od dvou ploch je na panelu malý přepínač. Plochy jsou v jedné řadě, konec nepřeskakuje na začátek.
- Panel ukazuje **okna ze všech ploch**. Klik na aplikaci na jiné ploše tam přejde. Důvod: nejčastější panika zní „zmizelo mi okno“.
- Zrušená plocha svá okna předá sousední, nic nezavírá.
- Plochy jdou pojmenovat (Práce, Doma) a pamatují si jméno a pořadí. Vlastní tapetu mají jen jako volbu (P3).
- Zástupci a widgety jsou na všech plochách stejní.
- **Aktivity z Plasmy nepoužíváme a skryjeme je.** Dělají skoro totéž jako plochy a sám vývojář Plasmy označil jejich budoucnost za nejasnou [1].

### Obnova po přihlášení

- Slib uživateli: „Otevřou se stejné aplikace.“ Ne: „Každé okno bude na svém místě.“
- Aplikace sama musí umět nový protokol a Plasma 6.7 ho rozšířila víc než naše 6.6 [2]. Polohu proto neslibujeme. Prototyp zjistí, co funguje.
- Výchozí stav: začít načisto. Obnova je volba.

## 3.2 Více monitorů

| Otázka | Rozhodnutí |
|---|---|
| Panel | na všech monitorech. Menu, stav a hodiny všude, oznámení jen na hlavním |
| Aplikace v panelu | jen okna z daného monitoru, připnuté všude. Volba: všechna okna všude |
| Menu a hledání | otevře se tam, kde je ukazatel |
| Plochy | přepíná se jen hlavní monitor, ostatní zůstávají. Plasma 6.6 to umí [3]. Vlastní plochy pro každý monitor má až 6.7, nenabízíme |
| Nový monitor | rozšíří plochu. Projektor rozpoznaný jako TV se zeptá: Rozšířit, Zrcadlit, Jen druhý |
| Odpojení | okna přejdou na zbylý monitor a po připojení se vrátí |
| Škálování | každý monitor svoje: 100, 125, 150, 175, 200 %. Výchozí podle hustoty bodů |
| Různé frekvence | každý svoje, nic se nepřizpůsobuje pomalejšímu |

- Uspořádání se pamatuje podle konkrétní sady monitorů: doma, v práci, jen notebook.
- Monitor poznáváme podle údajů z něj, ne podle konektoru. Dva stejné bez sériového čísla rozliší konektor.
- Špatné nastavení se za 15 s vrátí. Když žádný monitor nedává obraz, Super+P krokuje režimy naslepo.
- Povinný test: 2560×1440/165 Hz se 100 % a 1920×1080/60 Hz se 125 %, tažení okna mezi nimi, odpojení za provozu, uspání a probuzení, spuštění s vypnutým hlavním. Chybějící panel po připojení monitoru měl i Cosmic-notch.

## 3.3 Náš desktop vedle jiného

**Rozhodnutí: instalace nikdy nic nenahradí. V přihlášení přibude další položka a odinstalace vrátí původní stav.**

- Naše prostředí je samostatné sezení s vlastním jménem.
- Soubory, aplikace a jejich data jsou společné, to je správně.
- **Nastavení oddělené:** náš panel, plocha, widgety, tapeta, motiv, zkratky, pravidla oken. Přepnutí do Plasmy nebo Cinnamonu nesmí vypadat rozbitě.
- **Nastavení společné, kde by oddělení mátlo:** Wi-Fi a hesla, tiskárny, Bluetooth, jazyk, výchozí aplikace, klíčenka.

Zádrhel: KWin, barvy a zkratky čtou stejné soubory (`kwinrc`, `kdeglobals`, `kglobalshortcutsrc`) jako běžná Plasma. Cesty podle pořadí:

1. Výchozí hodnoty dodáme vlastní vrstvou v `XDG_CONFIG_DIRS`, jak to dělá Plasma Mobile. Nepřepíše soubory uživatele, ale jeho starší hodnota má přednost.
2. Pro procesy prostředí vlastní složka nastavení přes `XDG_CONFIG_HOME` v jejich službách. **Nesmí proniknout do spouštěných aplikací**, jinak ztratí svá nastavení. Neověřeno, první úkol prototypu.
3. Když 2 nepůjde: záloha hodnot při vstupu a návrat při odhlášení. Křehké při pádu, jen nouzově.

- Dvě grafická sezení stejného člověka najednou nepodporujeme.
- Na Mintu cílíme až po Kubuntu, protože potřebujeme Plasmu 6.6. Uživatel Mintu dostane náš systém jako OS, ne jako balíček.

## 3.4 Více lidí na počítači

- Každý má vlastní vzhled, plochu, Odkladiště i spárovaná zařízení.
- Přepnutí uživatele ze zámku i z menu. Práce prvního běží dál, zvuk se ztiší.
- **Host (P3):** po odhlášení se vše smaže a předem to řekne.
- **Jednoduchý režim (P2):** pro člověka, který se bojí, že něco pokazí. Zamkne panel a plochu, zvětší písmo na 130 %, skryje Další možnosti. Odemyká se heslem. Pro maminku majitele je to možná nejcennější funkce celého prostředí.
- Rodičovská kontrola není v plánu.

## 3.5 Více zařízení

Odkladiště a „Moje zařízení“ přes Zima Connect, viz [5](05-zima-connect.md). Zásady:

- Všechno funguje i bez telefonu a nic ho nevnucuje.
- Poslané se neotvírá samo a nepřepisuje schránku bez vědomí.
- Synchronizace vzhledu mezi počítači není v plánu. Export a import nastavení do jednoho souboru ano (P2).

## Zdroje

1. [David Edmundson: Activities v Plasmě 6.5](https://blog.davidedmundson.co.uk/?p=571)
2. [Fórum KDE: obnova sezení](https://discuss.kde.org/t/gridlines-and-window-sessions/50565), [KDE: známé potíže na Waylandu](https://community.kde.org/Plasma/Wayland_Known_Significant_Issues)
3. [KDE: plochy jen na hlavním monitoru](https://blogs.kde.org/2025/11/08/this-week-in-plasma-virtual-desktops-only-on-the-primary-screen), [plochy pro každý monitor](https://blogs.kde.org/2026/04/18/this-week-in-plasma-per-screen-virtual-desktops-and-wayland-session-restore/)

Zdroje čteny přes výsledky vyhledávání. Spouštěcí skript Plasma Mobile čten přímo.
