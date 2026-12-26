# Stažený instalátor na dvojklik

Přání majitele z 24. 12. 2026. Průzkum prošel oponenturou, nálezy jsou zapracované. Staví `aplikace/stazeny`, čtení a instalaci AppImage `platform/programy/appimage.cpp`.

## Co člověk zažije
Poklepe na stažený soubor a dostane malé okno s jednou odpovědí a nejvýš dvěma tlačítky (a Zavřít).

| Soubor | Odpověď |
|---|---|
| známý, v Obchodě je tentýž program | „Google Chrome je v Obchodě“ |
| tentýž program už je nainstalovaný | „Google Chrome už máte“, Otevřít |
| známý, ale jen náhrada | „Místo programu uTorrent je tu qBittorrent“ |
| jen na webu, nebo nejde vůbec | řekne to |
| `.exe`, `.msi`, který má Flathub pod stejným jménem i výrobcem | „… je v Obchodě“, druhá volba Verze pro Windows |
| sedí jen jméno | „Není to … z Obchodu?“, druhá volba Verze pro Windows |
| neznámý `.exe`, `.msi` | „Nainstalovat …?“, viz [14](14-programy-z-windows.md) |
| `.AppImage`, stejnou aplikaci má Obchod | „Obsidian je v Obchodě“, druhá volba Nainstalovat ze souboru |
| `.AppImage`, v Obchodě není | „Nainstalovat …?“ s upozorněním, že soubor nikdo neprověřil a nové verze nehlásíme |
| `.AppImage`, který už je nainstalovaný | Otevřít, u jiné verze Nahradit |
| poškozený nebo pro jiný procesor | řekne to |
| `.deb`, `.rpm` známého programu | „Google Chrome je v Obchodě“, i když se soubor jmenuje jinak |
| `.deb` jiný | „Nainstalovat …?“ odděleně, jen pro mě a bez hesla; pod Další možnosti „Do systému“ |
| `.rpm` jiný | „Tenhle soubor tu nejde nainstalovat“, Hledat v Obchodě |
| ovladač tiskárny nebo skeneru | nejspíš není potřeba, Otevřít Tiskárny |
| eObčanka | poctivě že zatím ne, a že k úřadům stačí bankovní identita |
| `.flatpakref` z Flathubu, tlačítko Install na jeho webu | otevře se rovnou stránka v Obchodě |
| `.flatpakref` odjinud, `.flatpak`, `.flatpakrepo` | nikdo to neprověřuje; Hledat v Obchodě |
| `.snap`, `.apk`, `.dmg`, `.msix` | řekne, pro co to je |
| `faktura.pdf.exe` | varování, že to není dokument |
| `.dll` a podobné | součást programu, není co otevřít |

## Pravidla
- **Nic se nespustí, dokud to člověk neodsouhlasí.** Ze souborů z Windows i z AppImage se bez spuštění čte název, výrobce, verze a ikona.
- **Nabídnout špatnou aplikaci je horší než žádnou.** Musí sedět celé jméno souboru se vzorem v `ProgramyZWindows.qml` (pole `soubor`). Podobnost nestačí: ZoomIt není Zoom, Paint.NET není Malování.
- Do seznamu jen jména ověřená u výrobce. Zkouška `node nastroje/instalatory.mjs` hlídá, že každý vzor má skutečný příklad.
- Tentýž program a náhrada se nikdy nepletou.
- Neslibujeme, co není: Obchod nové verze ohlásí, sám je neinstaluje.
- Že je program v Obchodě, tvrdí náš ověřený seznam, ne stav připojení. Když se seznam Obchodu nenačte, řekne to Obchod sám.

## Ověřeno 24. 12. 2026
- Jména instalátorů: z hlaviček odkazů a stránek výrobců, soubory se nestahovaly. Nepodařilo se ověřit Edge, League of Legends, Blender, Inkscape, Kdenlive, Photoshop a Office, proto v seznamu nejsou a okno je nepozná.
- Typy souborů na testovacím Linuxu: `.exe` je `application/vnd.microsoft.portable-executable` (prázdný `application/x-msdownload`), `.msi` `application/x-msi`, AppImage `application/vnd.appimage`, starý `application/x-iso9660-appimage`. Typ `.exe` sdílí `.dll` i ovladače, rozlišuje je přípona.
- Knihovna KDE (`KIO::OpenUrlJob`) tyhle typy odmítne jako spustitelné, i když pro ně program je. Soubory, plocha i hledání proto otevírají přes `platform/sluzby/src/otevirani.h`.

## Balíčky .deb, .rpm a další (25. 12. 2026)
Weby výrobců nabízejí Linuxu nejčastěji právě `.deb`, takže tenhle soubor člověk stáhne spíš než `.exe`.
- Rozhoduje **jméno balíčku uvnitř**, ne jméno souboru. Z `.deb` ho čte `dpkg-deb` zavřený v `bwrap` bez sítě a zápisu, z `.rpm` stačí začátek souboru (`aplikace/stazeny/src/balik.cpp`). Nic se nerozbaluje ani nespouští.
- Jména v poli `balik` (`ProgramyZWindows.qml`) jsou přečtená 25. 12. 2026 přímo ze souborů výrobců: Chrome, Edge, Zoom, Viber, Discord, VS Code, Steam, TeamViewer, AnyDesk, Dropbox, Minecraft, ONLYOFFICE, Proton Pass, Heroic, Obsidian, Brave, LocalSend, eObčanka. Neověřené: Opera, Vivaldi, Slack, proto v seznamu nejsou.
- **`.deb` jde nainstalovat vždycky** (přání majitele 25. 12. 2026), návrh a důvody v [28](28-pruzkum-instalace.md). Kód: `platform/programy/deb.cpp`, `debplan.cpp`, `platform/programy/deb`.
  - *Odděleně*: rozbalí se do složky člověka, skripty balíčku se nespouští, program vidí svoje soubory přes systémové. Ovladače, služby a programy bez okna takhle nejdou.
  - *Do systému*: apt přes pomocníka s heslem správce. Udělá jen to, co člověk viděl a schválil, jinak odmítne. Zdroj aktualizací, který si balíček přidá, smí měnit jen jeho samotný.
  - Obojí se odebírá v Obchodě › Moje aplikace.
- Z `.flatpakref` se bere jen jméno aplikace a odkud je. Klíč ani zdroj ze souboru se nepřidává.
- **eObčanka** se rozdává jen jako `.deb` (https://info.identita.gov.cz/download/). Čeká na E5, měla by se dát přidat z Nastavení, ne ze souboru.

## Instalace AppImage
- Soubor se zkopíruje do `~/.local/share/<ID>/aplikace/<jméno>/` s ikonou a údaji, položka jde do nabídky. Stažený soubor zůstane, kde byl. Odebírá se v Obchodě › Moje aplikace.
- Čte se bez spuštění: začátek dat se spočítá z hlavičky a vyndá je `unsquashfs` zavřený v `bwrap` bez sítě a bez možnosti zapisovat. Systém potřebuje balíčky `squashfs-tools`, `bubblewrap` a `libfuse2t64` [1].
- Přebírá se název, popis, kategorie a druhy souborů. Příkaz ani jeho přepínače ne.
- Položka v nabídce se jmenuje stejně jako uvnitř souboru, aby seděla ikona okna a nevznikla druhá (KeePassXC si ji zapisuje sám). Program, který v počítači už je, nikdy nezakryje.
- Že je tatáž aplikace v Obchodě, se pozná i podle jejího jména uvnitř souboru.
- `.rpm` neinstalujeme, `.deb` viz výše.

### Vyzkoušeno 24. 12. 2026
KeePassXC 2.8.0, Obsidian 1.16.2, Heroic 2.22.4, LocalSend 1.19.1, Krita 5.3.5: údaje a ikona se přečtou u všech. Obsidian prošel celou cestou až po okno a nabídku.
- Naběhly Obsidian, Heroic, LocalSend a Krita (ta potřebuje X11). KeePassXC se spouští přes `systemd-run --user`, které zkušební prostředí nemá, okno proto ověřené není.
- **Ochrana Electronu:** Obsidian i Heroic si hlavní okno spouštějí bez uzavřeného prostředí samy, i když jim `--no-sandbox` nedáme. Bez té volby zůstane chráněná jen část procesů. S tím nic neuděláme, balíček z Obchodu je bezpečnější.
- Ubuntu od 23.10 aplikacím uzavřené prostředí omezuje [2], jádro ve WSL ne. Obsidian si s tím podle svého spouštěče poradí (ochranu vypne), Heroic tu kontrolu nemá a mohl by spadnout. **Ověřit na skutečném počítači.**
- Obsidian při prvním startu vyvolá průvodce „Služba úschovny KDE“. Pro běžného člověka nesrozumitelné, je v plánu.

## Zdroje
1. https://github.com/AppImage/AppImageKit/wiki/FUSE
2. https://chromium.googlesource.com/chromium/src/+/main/docs/security/apparmor-userns-restrictions.md
3. https://github.com/mijorus/gearlever
4. Totéž pro `.exe` dělá Zorin OS: https://www.omgubuntu.co.uk/2026/12/zorin-os-18-2-released
