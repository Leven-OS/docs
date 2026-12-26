# Programy z Windows a jejich náhrada

Nastavení, Aplikace, „Programy z Windows“ (`nastaveni/qml/Nahrady.qml`). Člověk najde program, který zná, a uvidí, co místo něj tady.

## Pravidla
- Poctivě: tentýž program, náhrada, na webu, nebo „zatím nic“. Kde se náhrada chová jinak, řekne se to předem.
- Do seznamu jen to, co je ověřené u zdroje. Před vydáním projít celý znovu, stárne to.
- Otevřít jde, co je nainstalované. „Získat“ se ukáže, jen když je v systému obchod (umí odkazy `appstream://`).

## Spustit program z Windows (25. 12. 2026)
Přání majitele: program z Windows se dá nainstalovat a systém přitom sám zjistí, jestli má verzi pro Linux. Kód: `platform/programy/windows.cpp`, okno `aplikace/stazeny`, spouštění z nabídky `platform/programy/windows`.

**Cesta:** poklepání na `.exe` nebo `.msi` → přečte se název a výrobce zevnitř souboru → náš ověřený seznam → Flathub → Nainstalovat → program v nabídce s ikonou → Moje aplikace v Obchodě, odkud jde odebrat.

- **Shoda s Flathubem:** jméno i výrobce sedí = „je v Obchodě“ a to je hlavní volba. Sedí jen jméno = „Není to … z Obchodu?“, nikdy ne „je to ono“. Verze pro Windows zůstává jako druhá volba. Kde víme, že nejde (Vanguard), se nenabízí.
- **Bez průvodců:** ptá se jen naše okno, instalátor běží potichu (Inno, NSIS, MSI, Burn). Neznámý nebo ten, který potichu nic nepřidal, ukáže svého. Že se tím souhlasí s podmínkami výrobce, je v otázce.
- **Bez terminálu a bez slibů:** okno předem řekne, že některé programy nepůjdou, a po neúspěchu nabídne podobnou aplikaci z Obchodu. Když se program po kliknutí v nabídce nerozběhne, ukáže se vysvětlení místo ticha.

### Motor: `org.winehq.Wine` z Flathubu
| Možnost | Proč ano, proč ne |
|---|---|
| **Wine z Flathubu, větev stable** | 0,9 GB jednou pro všechny programy, základ sdílí s LibreOffice a Firefoxem, opravy chodí s ostatními aplikacemi. LGPL. Na Flathubu není ověřený, udržují ho dobrovolníci [1] |
| Bottles (do 25. 12. 2026) | vlastní průvodce, stahuje si další části samo, člověk musel soubor otevřít znovu |
| umu a Proton | pro hry, velké, stahuje mimo Flatpak a jeho opravy |
| Wine z Ubuntu | starší a bez ohrady |

Oponentura (Sonnet) doporučovala instalátor ukazovat, ne pouštět potichu. Nevzato: majitel nechce cizí průvodce a dopad omezuje ohrada.

### Ohrada
- Každý program má vlastní Windows v `~/.local/share/<ID>/windows/<jméno>/` a běží přes `flatpak run --sandbox`, který zahodí všechna práva Wine z Flathubu [2]. Dostane obrazovku, zvuk, internet a dvě složky: svou a `~/Dokumenty/<Název>`.
- Další složky, kameru a zařízení povolí jen člověk v Nastavení › Aplikace.
- Soubor se čte bez spuštění programem v Rustu (`platform/programy/windows/cteni`) zavřeným v `bwrap` bez sítě.
- Jeden program = jedna ohrada. Další spuštění jde rourou do běžící, dvě vedle sebe by si rozbily registr.
- Spouštěč v nabídce píšeme my, z programu se bere jen jméno a obrázek.
- **Slabina:** programy běží přes X11, protože přes Wayland si Wine kreslí vlastní staré rámy. Programy pro X11 si navzájem vidí klávesy.
- **Ohrada není ochrana před vším:** program s internetem může poslat ven to, co do něj člověk napíše.

## Ověřeno 24. 12. 2026
Programy, které jdou získat, jsou na Flathubu (dotazem na jeho rozhraní `flathub.org/api/v2/appstream/<jméno>`).
**Některé tam nedává přímo autor**, Flathub je nemá ověřené: Chrome, Edge, Opera, VLC, Spotify, Steam, Zoom, Signal, Dropbox, Minecraft, AnyDesk, Audacity, Blender, darktable. Obchod to má ukázat, viz dokument 10.

| Tvrzení | Zdroj |
|---|---|
| Teams jen na webu | https://learn.microsoft.com/en-us/microsoftteams/teams-client-system-requirements |
| Skype zrušen 5. 5. 2025 | https://support.microsoft.com/en-us/skype |
| WhatsApp mimo Windows a Mac jen na webu | https://www.whatsapp.com/download/desktop |
| Word, Excel, PowerPoint na webu zdarma | https://www.microsoft.com/en-us/microsoft-365/free-office-online-for-the-web |
| Photoshop jen Windows a macOS (z výsledku hledání) | https://helpx.adobe.com/photoshop/desktop/get-started/technical-requirements-installation/adobe-photoshop-on-desktop-technical-requirements.html |
| AutoCAD jen Windows a macOS (z výsledku hledání) | https://www.autodesk.com/support/technical/article/caas/sfdcarticles/sfdcarticles/AutoCAD-and-verticals-on-Linux.html |
| DaVinci Resolve má verzi pro Linux | https://www.blackmagicdesign.com/products/davinciresolve |
| Disk Google pro počítač na Linuxu není | https://support.google.com/drive/answer/2375082 |
| Dropbox pro Linux, umí i náš Btrfs | https://help.dropbox.com/installs/system-requirements |
| OneDrive Linux mezi systémy neuvádí | https://support.microsoft.com/en-us/office/onedrive-system-requirements-cc0cb2b8-f446-445c-9b52-d3c2627d681e |
| TeamViewer pro Linux | https://www.teamviewer.com/en/download/linux/ |
| KeePassXC používá soubory KeePass 2 (.kdbx) | https://keepassxc.org/docs/ |
| League of Legends: Vanguard na Linuxu nejede | https://www.leagueoflegends.com/en-us/news/dev/dev-vanguard-x-lol/ |
| Roblox Linux nepodporuje (z výsledku hledání) | https://en.help.roblox.com/hc/articles/203312800 |
| Fortnite na Linuxu od prosince 2026 ve zkušební verzi, chce Secure Boot, TPM 2.0 a podepsané jádro, výrobce zkoušel i Ubuntu (z výsledku hledání) | https://www.gamingonlinux.com/2026/12/fortnite-arrives-on-linux-in-beta-but-not-for-steamos-yet/ |

## Neověřeno
Otevření v obchodě (v testovacím Linuxu žádný není). Že si webové verze s Firefoxem rozumí ve všem. Verze TeamVieweru se hledá pod jménem, které neznáme jistě.

## Zdroje k motoru
1. https://github.com/flathub/org.winehq.Wine
2. https://github.com/flatpak/flatpak/blob/main/common/flatpak-run.c
3. Tiché přepínače: https://jrsoftware.org/ishelp/topic_setupcmdline.htm, https://learn.microsoft.com/windows/package-manager/winget/install
4. Zorin OS dělá totéž tlačítkem a databází instalátorů: https://help.zorin.com/docs/apps-games/windows-app-support
