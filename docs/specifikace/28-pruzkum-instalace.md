# 28. Kde lidé při instalaci uváznou

Přání majitele z 25. 12. 2026: nejdřív průzkum, pak stavět. AppImage bez rozbalování a terminálu, `.deb` jde nainstalovat vždycky, systém vysvětlí a nabídne lepší cestu, ale nebrání.
Četnost v procentech neexistuje: test použitelnosti instalace na Linuxu jsme nenašli a Reddit nešel otevřít. „H“ = jen z výsledku hledání.

## Problém → naše řešení → jak to zkusíme
| # | Kde lidé uváznou | Podklad | Naše řešení | Zkouška |
|---|---|---|---|---|
| 1 | Po dvojkliku se nestane nic, nebo se program tiše nespustí | Ubuntu 24.04 neumělo otevřít `.deb` měsíce [1][2]; `.exe` v Zorinu [3]; Wine [4, H] | Vždycky okno s odpovědí. Program, který se po kliknutí v nabídce nerozběhne, to řekne | `stazeny-*`, `windows-*` |
| 2 | Návod z webu nebo jeden balíček odebere celou plochu | balíček `fuse`, 13 dotčených [5]; Steam na Pop!_OS [6, H] | Předem spočítat, co by zmizelo, a říct to jménem. FUSE pro AppImage je v systému od začátku | `deb-system` v oddělené složce |
| 3 | Stáhnou `.exe` nebo `.deb` ze zvyku, i když program je v obchodě | Zorin kvůli tomu instalátory rozpoznává [7] | „Je v Obchodě“ je hlavní volba, soubor druhá | `stazeny-obchod` |
| 4 | AppImage: „není aplikace“, musí se povolit spuštění | itsfoss [8] | Nikdy: práva nastaví instalace | `stazeny-appimage` |
| 5 | AppImage není v nabídce, po přesunu souboru zmizí ikona | Zorin [9], Gear Lever [10] | Kopie ve stálé složce, položka v nabídce, ikona | `stazeny-appimage` |
| 6 | Ve Stažených zůstává druhá kopie, lidé instalují opakovaně | macOS, stejný omyl [11] | Po instalaci tlačítko „Smazat stažený soubor“ (do koše). Samo se nesmaže nic | `stazeny-appimage` |
| 7 | Neví, jestli se program aktualizuje | electron-builder údaj do souboru nevkládá [12]; Gear Lever má tichá selhání [13] | Kde údaj v souboru je, Obchod novou verzi najde a stáhne. Kde není, řekne to | `appimage-aktualizace` |
| 8 | Neví, kde to odebrat, cizí `.deb` v obchodě nejde | Ubuntu 24.04 [1] | Všechno na jednom místě: Obchod › Moje aplikace | `stazeny-*`, `deb-*` |
| 9 | Ochrana Electronu proti Ubuntu, rada `--no-sandbox` | Ubuntu od 23.10 [14] | Přepínač nepřidáváme. **Na skutečném jádře neověřeno** | obraz ve virtuálním stroji |
| 10 | Malá aplikace z Flathubu stáhne stovky MB | vlákno Fedory [15] | Obchod ukazuje, kolik se opravdu stáhne | hotové |
| 11 | Aplikace nevidí soubory a neřekne proč | KDE [16] | Nastavení › Aplikace › složky | `prava-firefox` |
| 12 | Neví, komu věřit, tatáž aplikace dvakrát | falešné peněženky ve Snap Storu [17], Mint skrývá neověřené [18] | Jedna karta na aplikaci, varování u neověřených | hotové |
| 13 | Seznam práv při instalaci nikdo nečte | Android: pozornost 17 %, všemu rozumí 3 % [19] | Seznam se neodsouhlasuje, je jen k přečtení; mění se v Nastavení | `prava-firefox` |
| 14 | Časté dotazy lidi otupí | studie [20], Apple dotazy zmírnil [21] | Každé varování jednou, žádné opakování | kontrola textů |
| 15 | Pojmy (prefix, runner, FUSE, závislosti) | hlášení nováčků jsme nenašli | Nikde se neukazují | kontrola textů |

## Návrh: AppImage
- Po úspěchu „Otevřít“ (hlavní) a „Smazat stažený soubor“. Zavřít zůstává na křížku a klávese Esc.
- Stejný program už je: „Nahradit“, stejná verze „Otevřít“ a smazat soubor. Dvě kopie vedle sebe nenabízíme.
- Nové verze: čte se údaj `.upd_info` [22], jen `gh-releases-zsync` a `zsync` přes https. Porovnává se otisk ze souboru `.zsync`, ne velikost. Stáhne se celý soubor, ověří otiskem a vymění přes stejnou cestu jako Nahradit. Kontroluje se spolu s aplikacemi z Obchodu.
- Program, který se aktualizuje sám (electron-updater), pracuje dál: naše složka je zapisovatelná.
- Přetažení do nabídky nebo do Obchodu: Obchod přijme soubor puštěný do okna a otevře totéž okno. Do nabídky ne, je to `shell/` a průzkum v tom přínos nenašel.

## Návrh: `.deb`
Výchozí okno má jednu odpověď a hlavní tlačítko. Pod „Další možnosti“ je přepínač a vysvětlení.

**Odděleně (výchozí).** Bez hesla, bez skriptů balíčku, jen pro toho, kdo instaluje.
- Balíček se rozbalí do složky člověka v uzavřeném prostředí. Chybějící knihovny se zjistí zkouškou apt nanečisto a stáhnou z ověřeného archivu Ubuntu do stejné složky.
- Při spuštění vidí program svoje soubory na místech, kde je čeká (`/usr`, `/opt`), překryté přes ty systémové jen pro něj. Tím odpadá nejčastější potíž rozbalených balíčků, cesty zapsané natvrdo.
- Kontrola předem: ovladač, služba systému, modul jádra, VPN, tisk, přihlašování nebo balíček bez aplikace odděleně nejdou. Okno to řekne a nabídne instalaci do systému.

**Do systému.** Běžná instalace přes apt s heslem správce.
- Jednou a krátce: proč to není dobrý nápad.
- Předem spočítané: co přibude a co by zmizelo. Zmizet mající balíčky se ukážou jménem, u částí systému „Přestane fungovat plocha“ a tlačítko je červené.
- Heslo přes polkit, pomocník má pevné příkazy, soubor si nejdřív zkopíruje mimo dosah člověka, ověří otisk a výpočet zopakuje. Když se výsledek liší od toho, co člověk schválil, neudělá nic.
- Odebrání v Moje aplikace, stejná cesta.

## Zdroje
1. https://itsfoss.com/news/ubuntu-24-04-disappointment/
2. https://www.omgubuntu.co.uk/2024/07/app-center-update-adds-deb-install-support
3. https://forum.zorin.com/t/double-clicking-exe-does-nothing-zorin-18/58730
4. https://forum.winehq.org/viewtopic.php?p=126769
5. https://bugs.launchpad.net/ubuntu/jammy/+source/fuse3/+bug/1978310
6. https://www.gamingonlinux.com/2021/11/system76-patches-apt-for-pop-os-to-prevent-users-breaking-their-systems
7. https://help.zorin.com/docs/apps-games/windows-app-support
8. https://itsfoss.com/cant-run-appimage-ubuntu
9. https://forum.zorin.com/t/move-appimage-and-still-launch-from-zorin-menu/59034
10. https://github.com/mijorus/gearlever
11. https://www.macstories.net/stories/how-can-we-improve-the-installation-of-mac-apps/
12. https://github.com/electron-userland/electron-builder/issues/10714
13. https://github.com/mijorus/gearlever/issues/506
14. https://ubuntu.com/blog/ubuntu-23-10-restricted-unprivileged-user-namespaces
15. https://discussion.fedoraproject.org/t/flatpak-org-sqlitebrowser-sqlitebrowser-needs-over-700mb-support-from-kde/76112
16. https://bugs.kde.org/show_bug.cgi?id=495552
17. https://www.privacyguides.org/news/2026/01/30/snapcraft-store-rife-with-crypto-phishing-scams/
18. https://www.omgubuntu.co.uk/2024/06/linux-mint-will-hide-unverified-flatpaks
19. https://www2.eecs.berkeley.edu/Pubs/TechRpts/2012/EECS-2012-26.html
20. https://arxiv.org/abs/1504.03747
21. https://tidbits.com/2024/08/19/apple-reduces-excessive-sequoia-permission-requests-shifts-to-monthly
22. https://github.com/AppImage/AppImageSpec/blob/master/draft.md
