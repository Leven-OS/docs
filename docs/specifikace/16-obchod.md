# Obchod

Vlastní aplikace nad Flatpakem a Flathubem. Nahrazuje obarvený Bazaar, ten zůstává jako záloha.
Návrh vzhledu: `docs/navrhy/2026-12-24-vlastni-obchod/`, schválil majitel 24. 12. s mezerami mezi obrázky. Stránka aplikace je potom přestavěná podle rozložení Google Play (přání majitele). Hotové okno: `hotove/` u návrhu.

## Kdo co udržuje
| Část | Kdo |
|---|---|
| Stahování, instalace, aktualizace, odebrání, oprávnění | Flatpak (`libflatpak`) |
| Seznam aplikací, popisy, ikony, snímky | Flathub (standard AppStream) |
| Okno, úvodní stránka, výběr, hledání, české texty výběru | my |

Bazaar jako motor nejde: zvenku umí jen otevřít okno a hledat, příkaz k instalaci ani hlášení průběhu v něm není.

## Obrazovky
1. **Domů:** velké obrázky s mezerami 12 px a okrajem 24 px, „Co jste používali ve Windows?“ (stejná data jako Nastavení › Programy z Windows, jen jednou), výběr podle příležitosti.
2. **Oddíly:** Práce a škola, Zprávy a volání, Fotky a kreslení, Hudba a filmy, Hry, Pro děti. Nahoře šest doporučených s obrázkem, pod nimi skupiny po šesti (`deleni` ve `Vyber.qml`), úplný seznam v kartách až za tlačítkem.
   Hledání: nejlepší shoda velká, ostatní v kartách, při málo výsledcích ještě podobné aplikace.
   V přehledech se neinstaluje, jen je vidět, co už člověk má. Tlačítko Získat je na stránce aplikace, u hlavní dlaždice a u nejlepší shody.
   Mezi částmi stránky je 48 px, od nadpisu k obsahu 16 px (`Cast.qml`), okraj stránky 32 px.
3. **Aplikace:** neověřený autor s přístupem k celému počítači má varování hned pod hlavičkou. Velká ikona, název a autor; pod nimi údaje v řadě (ověřeno, velikost, otevřená nebo uzavřená, verze); Získat; posuvný pás celých snímků; popis, kam se dostane, co je nového; vedle Podobné aplikace. Bez hodnocení a počtu stažení, dokud nemáme poctivý zdroj.
4. **Moje aplikace a Aktualizace:** otevřít, odebrat, aktualizovat.

## Průběh stahování
Ověřeno 24. 12. zkušební instalací mimo skutečné aplikace: Flatpak hlásí procenta, stažené bajty a předem velikost stažení i místa na disku. Zrušení funguje.
- Zpočátku průběh jen odhaduje (`is_estimating`) a u každé části (překlady, běhové prostředí, aplikace) začíná od nuly. Člověku ukazujeme jeden součet za všechny části, který nikdy neklesá.
- Instalaci drží samostatná služba, ne okno. Zavření Obchodu ji nepřeruší.

### Rozhraní pro průběh (i pro budoucí ostrůvek)
Vlastní nezakládáme, používáme zavedené standardy. Kopírování v KDE je umí také, takže ostrůvek uvidí víc než náš Obchod. **Firefox ne:** průběh zapisuje jen jako vlastnost okna pro X11, na Waylandu ho nehlásí nikomu (ověřeno 25. 12. ve zdroji `widget/gtk/TaskbarProgress.cpp`, viz [26](26-ostruvek.md), část 6).
- **`org.kde.JobViewServer`**: název, procenta, bajty, rychlost, zrušení. Služba je klient (`KUiServerV2JobTracker`). Ostrůvek bude server.
- Server v shellu zatím **nesmí** běžet: Dolphin a další by přestaly ukazovat vlastní okna s průběhem. Přijde až s ostrůvkem, ten se zatím nestaví (majitel 24. 12.).
- **`com.canonical.Unity.LauncherEntry`**: podíl hotové práce pro ikonu v panelu. Shell ho čte (`shell/src/prubehy.h`) od kohokoli, proužek je pod ikonou.
- Okno Obchodu má navíc `PROJEKT_ID.Instalace` (`sluzba/fronta.h`): fronta, nainstalované, aktualizace, podrobnosti. Není veřejné rozhraní.

## Stavba
| Část | Kde |
|---|---|
| Služba na instalaci, spouští ji D-Bus a po minutě klidu končí | `aplikace/obchod/sluzba/` |
| Čtení seznamu, hledání, oddíly, podobné aplikace | `aplikace/obchod/src/katalog.cpp` |
| Okno, výběr a české popisy | `aplikace/obchod/qml/`, výběr v `Vyber.qml` |
| Programy z Windows, společné s Nastavením | `platform/programy/seznam/ProgramyZWindows.qml` |

- Fronta přežije pád i restart. Přejmenovanou aplikaci služba převede. Nepodepsaný zdroj odmítne.
- Aktualizace hledá jednou za den, volá ji shell. Potom se aplikace aktualizují samy (jde vypnout v Nastavení), ve vhodnou chvíli a bez nových práv. O samočinné se nemluví ani při neúspěchu, zkusí se příště.
- Zkoušky: `zkouska-instalace.sh` (služba proti místnímu zdroji), scénáře `obchod-okno` a `obchod-vzhled` (potřebují síť kvůli obrázkům), `obchod-katalog`.

## Odloženo
- Aktualizace, která chce nová oprávnění, se nenainstaluje, dokud to člověk neschválí. Hlídá to služba při samotné instalaci, souhlas platí jen na to, co člověk viděl, a přejmenování aplikace ho neobejde. „Aktualizovat vše“ takovou aplikaci vynechá. Po aktualizaci se uklidí nepoužívané základy a ovladače.
- Základy společných aplikací se uklízejí, jen když je na počítači jediný účet. S aplikacemi toho, kdo aktualizuje, Flatpak počítá (`flatpak_dir_list_unused_refs`), cizí účty nevidí.
- Pozastavení, smazání dat odebrané aplikace.

## Když se něco pokazí
- **Výpadek internetu není chyba.** Stahování čeká a samo pokračuje: za 5, 15 a 30 s, pak každou minutu, a hned, jak NetworkManager ohlásí připojení. Po půl hodině teprve řekne chybu. Zrušit jde kdykoli. Když jen nic nechodí déle než 15 s, okno píše „Čeká na internet“ místo starého odhadu.
- Nedůvěryhodné připojení (posunuté hodiny, přihlašovací stránka hotelu) čekání nespraví, má vlastní větu.
- **Málo místa** se řekne už na stránce aplikace, i kolik chybí, a tlačítko vede do Nastavení › Místo na disku.
- Vadný záznam v seznamu se přeskočí, zbytek se ukáže. Bez sítě jde seznam z minula a Moje aplikace.
- Chyba se řekne lidsky: není síť, není místo, zdroj neodpovídá. Vždy s tlačítkem Zkusit znovu.
- 160 ikon v seznamu má jméno s koncovkou `.desktop`, hledat obě podoby.

## Na co myslet
- Česky je popsáno jen asi 480 z 3 427 aplikací. Výběr má vlastní české texty, u zbytku ukázat originál.
- Obrázky na úvodní stránce jsou výřezy ze snímků na Flathubu. Před vydáním ověřit práva ke každému.

## Co aplikace smějí, a jak to změnit (25. 12. 2026)
Nastavení › Aplikace › Co aplikace smějí › aplikace. Z Obchodu tam vede „Změnit“ u nainstalované aplikace. Kód `nastaveni/src/aplikace/prava.cpp`, `nastaveni/qml/PravaJedne.qml`, slova společná v `vzhled/komponenty/PravaAplikace.qml`.

- **Ukazuje se, co aplikace má nebo chtěla.** Další složky až po kliknutí na „Povolit další složku“.
- Aplikace z Obchodu: soubory a složky, internet, zvuk a mikrofon, zařízení a tisk přes `flatpak override --user`. Kamera, poloha, snímky a běh na pozadí přes úložiště povolení portálů, totéž, které mění stránka Soukromí. Oznámení přes stejná pravidla jako stránka Oznámení. Nic se neukládá dvakrát.
- Zapnutí vrátí přesně to, co aplikace měla (třeba jen čtení), ne víc. „Vrátit“ vše dá do stavu po instalaci.
- Běžící aplikaci se právo nezmění, až po novém otevření. Stránka to říká pořád, hlášení až po změně by posunulo řádky pod myší.
- Programy z Windows mají stejnou stránku, práva drží naše ohrada ([14](14-programy-z-windows.md)).
- Programy ze systému a AppImage omezit nejdou. Jsou o krok dál pod „Aplikace bez omezení“ a stránka to řekne. Vypnout jde jen oznámení.
- Aplikace, která smí spouštět jiné programy v počítači, dostane varování: vypínače umí obejít.
- Mikrofon se od zvuku oddělit nedá, Flatpak to neumí. Vypnutí všech zařízení nechá grafickou kartu, bez ní by se aplikace neotevřela.

## Pořadník: co chybí v instalaci softwaru (25. 12. 2026)
Řazeno podle užitku pro běžného člověka, měřítkem je máma majitele. Bere se shora.

| # | Co | Proč tak vysoko | Hotovo, když | Stav |
|---|---|---|---|---|
| 1 | **Bezpečnostní opravy Flatpaku** ([22](22-zavislosti.md)) | aplikace z Obchodu může utéct z ohrady ke všem souborům, Ubuntu 26.04 to neopravilo | víme odkud, novější verze projde našimi zkouškami | ✔ kód a zkoušky; do obrazu ještě zařadit |
| 2 | **Stažený `.deb`, `.rpm`, `.flatpakref` a další na dvojklik** ([18](18-stazene-instalatory.md)) | weby výrobců nabízejí Linuxu právě `.deb`, a po poklepání se nestane nic srozumitelného | známý program vede do Obchodu, neznámý dostane jasnou větu | ✔ |
| 3 | **Výpadek sítě uprostřed stahování** | Wi-Fi vypadne každému; dnes to skončí chybou a člověk musí začít znovu sám | po návratu sítě se samo pokračuje, okno říká, na co se čeká | ✔ |
| 4 | **Plný disk** | „uvolněte místo“ neříká kolik | řekne kolik chybí a vede na úklid místa | ✔ |
| 5 | **Úklid nepoužívaných základů i u společných aplikací** | po aktualizacích Firefoxu a LibreOffice zůstává na disku přes 1 GB | starý základ zmizí, cizí aplikace neztratí svůj | ✔ |
| 6 | **Práva aplikace lidsky** | neověřený autor s přístupem ke všemu má být vidět dřív než tlačítko | varování na stránce aplikace | ✔ |
| 7 | **Instalace vyžádaná jiným programem** ([23](23-instalace-programy.md)) | metoda `instaluj` se neptá | ptá se každého kromě Obchodu, aplikace přidaná jinudy se ohlásí | ✔ |
| 8 | **Programy z Windows přes Wine** ([14](14-programy-z-windows.md)) | majitel si to přál, lidé z Windows to čekají | od poklepání po odebrání bez cizího průvodce, tři skutečné programy | ✔ |
| 9 | **Práva aplikací v Nastavení** | co aplikace smí, má jít změnit na jednom místě | po vypnutí internetu ho skutečná aplikace nemá, totéž soubory | ✔ |

**Vyzkoušeno 25. 12. 2026:** `zkouska-instalace.sh` (9 částí proti místnímu zdroji), `zkouska-flathub.sh` (skutečný LibreOffice, 742 MB, internet vypnutý uprostřed: navázal, spustí se, po odebrání nezůstal základ), scénáře `obchod-potize`, `stazeny-obchod`, `obchod-okno`, `obchod-prava`, `aktualizace`, `zadost`. Snímky na 1366×768, 1920×1080, 2560×1440 a 2560×1440 při 150 %.

Zkoušky našly dvě chyby, obě opravené: disk zaplněný až během stahování hlásil „něco se nepovedlo“, a u LibreOffice se hlásilo 4,5 GB místo skutečných 2,1 GB, protože Flatpak počítá překlady ve všech jazycích. Na skoro plném disku by tak Obchod odmítl aplikaci, která se vejde. Teď řekne 2,6 GB, je to odhad.
