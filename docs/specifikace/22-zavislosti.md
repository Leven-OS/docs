# 22. Závislosti a cizí kód

Na čem stojíme, odkud to je a kdo rozhoduje o nové verzi. Nová závislost bez řádku tady se nepřidává.

## Pravidla
- **Zmrazené:** přesná kopie s kontrolním součtem v `cizi/`. Nikdy se neaktualizuje sama. Novou verzi někdo přečte jako změnu proti staré, teprve pak se vymění.
- **Připnuté:** přesná verze a otisk v zámkovém souboru nebo skriptu. Mění se vědomě, vlastním commitem.
- **Ze systému:** balíček z Ubuntu, bezpečnostní opravy dodává Ubuntu.
- Cokoli, co vidí hesla nebo rozhoduje o přihlášení, smí být jen zmrazené, nebo ze systému.
- Zmrazení chrání před podstrčenou změnou, ne před chybou, která už v kopii je. A opravy samy nepřijdou. Proto se zmrazený kód před zapnutím celý prověří a jednou za čtvrt roku se jen přečte, co se v původním projektu opravilo.

## Pro budoucnost, zatím nepoužité
| Projekt | K čemu | Stav | Co musí být splněno, než se zapne |
|---|---|---|---|
| **LinuxHello** `e508067` | prst, obličej, PIN a passkey v jednom | zmrazené v `cizi/linux-hello`, nesestavuje se | nezávislá bezpečnostní kontrola, zkouška na skutečném TPM a čtečce, čeština, okno hesla správce, souhlas majitele |
| Howdy | rozpoznání obličeje, používá ho LinuxHello | neuloženo | infračervená kamera na zkoušku |

## Používané: přihlášení a hesla
| Projekt | K čemu | Typ |
|---|---|---|
| greetd 0.10.3 | spouští přihlašovací obrazovku a ověří heslo přes PAM | ze systému, staví se |
| kscreenlocker | zamčená obrazovka | ze systému |
| KWallet | úschovna hesel | ze systému |
| polkit | heslo správce | ze systému |

## Používané: ostatní
| Projekt | K čemu | Typ |
|---|---|---|
| Qt 6, KDE Frameworks 6, KWin, LayerShellQt, KDecoration, plasma-wayland-protocols | základ prostředí | ze systému |
| mpv, Poppler, PipeWire, KCalendarCore | video, PDF, zvuk, kalendář | ze systému |
| **Flatpak a bubblewrap** | obchod a ohrada aplikací | z archivu správců Flatpaku, důvod níže |
| **Wine** `org.winehq.Wine` (LGPL) | programy z Windows, stáhne se až s prvním z nich | z Flathubu, větev stable, neověřený autor, opravy s ostatními aplikacemi; běží bez práv, která si bere ([14](14-programy-z-windows.md)) |
| `pelite`, `msi`, `ico` (Rust) | čtení údajů z `.exe` a `.msi` v uzavřeném prostředí | připnuté, `aplikace/windows/cteni/Cargo.lock` |
| Zima Connect, knihovna `zima-connect-net` `802f585` (MPL-2.0) | spojení s telefonem, `platform/sluzby/zarizeni` | připnutá na commit v `Cargo.toml`, novou verzi schvalujeme |
| Knihovny Rustu (`cxx`, `image`, `lofty`, `ropey`, `regex`, `serde`, `rustix` a další) | jádra aplikací | připnuté, `Cargo.lock` u každé aplikace |
| WhiteSur, Fluent, Colloid, Tela | sady ikon | připnuté, `nastroje/ikony/sady.sh` |
| Sora, Onest, Inter, Google Sans, Albert Sans, Instrument Sans, Red Hat Display | písma | kopie v `vzhled/pisma` s licencí |
| debhelper, mmdebstrap, xorriso, GRUB, QEMU, OVMF | sestavení a zkouška balíčků a obrazu, QEMU v systému není | ze systému |

## Flatpak: odkud jdou opravy (zjištěno 25. 12. 2026)
**Z Ubuntu je brát nejde.** Ubuntu 26.04 má Flatpak 1.16.6 z dubna a od té doby nevydalo žádnou opravu. Sledovač Ubuntu [1] vede letošní chyby jako „k posouzení“ nebo „potřeba“, některé od srpna. Mezi nimi:

| Chyba | Co umožní | Opraveno ve |
|---|---|---|
| CVE-2026-90616, kritická | zlá aplikace čte a mění všechny soubory | 1.18.1 |
| CVE-2026-133845, vysoká | úplný útěk z ohrady | 1.18.6 |
| CVE-2026-96808, 96275, 97023, 97024, 133842 | zápis nebo mazání pod správcem, hlavně u aplikací pro celý počítač | 1.18.1 až 1.18.6 |
| CVE-2026-87766 (bubblewrap) | zápis mimo ohradu při jejím stavění | 0.12.0 |

Opravu bubblewrap Ubuntu v září vydalo a týž den stáhlo, protože s ní nešla spustit žádná aplikace z Flathubu [2]. Oprava jen pro starou řadu 1.16 od autorů Flatpaku existuje, ale podporu nemá [3].

**Rozhodnuto:** balíčky `flatpak`, `libflatpak0` a `bubblewrap` z `ppa:flatpak/stable` [4]. Vede ho Simon McVittie, který je i mezi autory Flatpaku. Verze 1.18.6 tam pro 26.04 byla týž den, co vyšla. Archiv sám píše, že nic nezaručuje, proto to hlídáme.
- Z archivu se smí brát **jen tyhle balíčky** (a k nim `libflatpak-dev` a `gir1.2-flatpak-1.0` při sestavování), nic jiného.
- Do obrazu jdou konkrétní soubory se zapsaným otiskem, jako ostatní připnuté věci. V hotovém počítači je archiv zapnutý a opravy z něj chodí samy.
- `node nastroje/opravy-flatpaku.mjs` řekne, jestli archiv nezůstal pozadu. Pouštět před každým vydáním, později každý den.
- Vlastní zrcadlo až s vlastním archivem (C2), dřív by přidalo jen zpoždění.

**Vyzkoušeno (25. 12. 2026):** Flatpak 1.18.6 s bubblewrap 0.12.0 prošel osmi částmi `zkouska-instalace.sh` a celou `zkouska-flathub.sh` se skutečným LibreOffice včetně jeho spuštění v ohradě. Bez instalace, soubory byly podstrčené jen zkoušce. Část `misto` běžela jen se současnou verzí.
**Nevyzkoušeno:** ochrana AppArmor na skutečném jádře. WSL ji nemá, ukáže to obraz ve virtuálním stroji.

Portál (`xdg-desktop-portal`) má dvě letošní středně vážné chyby (CVE-2026-55888 a 55889), Ubuntu je vede jako „potřeba“. Archiv Flatpaku ho pro 26.04 nemá, čeká se na Ubuntu.

1. https://ubuntu.com/security/cves?package=flatpak
2. https://bugs.launchpad.net/bugs/2167621
3. https://github.com/flatpak/flatpak/security/advisories/GHSA-5jrj-948r-2wx6
4. https://launchpad.net/~flatpak/+archive/ubuntu/stable

Tabulka vychází ze sestavovacích souborů k 25. 12. 2026.
