# 20. Podrobný plán do vydání

Sepsáno 24. 12. 2026 na výtku majitele, že plán je na plnohodnotný systém krátký. Prošlo oponenturou, nálezy jsou zapracované. [Mapa](10-system.md) říká, z čeho je která oblast. Tady je **každý kus práce s tím, podle čeho se pozná, že je hotový**.

Stav: ✔ hotovo a ověřeno ve zkušebním Linuxu · ◐ část hotová, nebo běží jen proti náhradě · ○ nezačalo. **PC** = ověřit jde jen na skutečném počítači.
Pořadí etap platí, uvnitř etapy se bere shora. Nová myšlenka jde do správné etapy, ne na začátek.

| Etapa | Cíl | Brána do další etapy |
|---|---|---|
| A | každý den použitelné prostředí a aplikace | vše z A, co jde ověřit bez počítače a bez obrazu (A6, A8 až A10 a A12 se zavřou v B a C); sada zkoušek bez chyby; majitel hodinu pracuje v ukázce |
| B | běží na skutečném počítači | týden denního používání z disku bez pádu prostředí |
| C | vlastní obraz, aktualizace, návrat, instalátor | všech 20 rozbitých aktualizací z [11](11-obraz-systemu.md) naběhne ve virtuálu i na skutečném počítači |
| D | zařízení a hardware | ze sta zařízení podle rozšíření funguje základ u 95 % a volby u 95 % vybraných značek; co jsme nezkusili, se nepočítá |
| E | práce, zábava, bezpečí, pomoc | člověk přejde z Windows bez cizí pomoci |
| F | veřejná zkouška a vydání | každý z deseti úkolů ze zadání zvládnou bez rady aspoň 4 z 5 lidí |
| G | život po vydání | běží pořád |

## A. Prostředí a aplikace

| # | Co | Hotovo, když | Stav |
|---|---|---|---|
| A1 | Panel, dok, menu, rozvržení oken, boční panel, oznámení, widgety | zkoušky s klikáním prochází | ✔ |
| A2 | Ikony běžících programů v panelu (tray) | Steam, Discord a Nextcloud ukážou ikonu i nabídku; Discord, Nextcloud a Telegram ověřené, zbývá Steam | ◐ |
| A3 | Přehled oken a plochy v našem vzhledu | nahradí přehled od KWin ✔; přepínač ploch v panelu od dvou ploch ✔; gesto na touchpadu (PC) | ◐ |
| A4 | **Historie schránky** (Super+V jako ve Windows) | otevře ji v Odkladišti, zapíná se tam; 50 položek, 24 hodin; co správce hesel označí jako tajné, se neuloží | ✔ |
| A5 | **Výběr emoji a znaků** (Super+tečka) | hledá česky, vloží do cizích aplikací | ✔ |
| A6 | Heslo správce v našem okně | instalace systémového balíčku se zeptá naším oknem | ◐ |
| A7 | Úschovna hesel bez průvodce | aplikace uloží heslo a nic nevyskočí; ve zkušebním přihlášení funguje, zbývá skutečné a okno pro přihlášení bez hesla | ◐ |
| A8 | Zámek, uspání, odhlášení, přepnutí člověka | PC | ◐ |
| A9 | Přihlašovací obrazovka v našem vzhledu | výběr člověka, jazyk klávesnice, přístupnost před přihlášením; obě obrazovky postavené, zbývá skutečný greetd | ◐ |
| A10 | Start bez textu na obrazovce | od zapnutí po přihlášení jen náš obraz, chyba je česky | ○ |
| A11 | Obnova práce po přihlášení | po zapnutí volby se aplikace znovu spustí; místo oken neslibujeme (`03`); zbývá skutečné odhlášení | ◐ |
| A12 | Dotyková obrazovka a klávesnice na obrazovce | heslo i zpráva jdou napsat bez klávesnice, PC | ○ |
| A13 | Nastavení: internet, porty, účty, Bluetooth, jazyk, napájení | běží proti skutečným službám, ne náhradám | ◐ |
| A14 | Soubory: síťový disk, telefon, cloud | kopírování přežije výpadek a řekne, co chybí | ◐ |
| A15 | Přehrávač, PDF, Fotky, Editor, Kalkulačka, Správce úloh, Hodiny, Snímek | žádná známá ztráta dat, položky z „Neověřeno“ vyřešené | ◐ |
| A16 | Kalendář oběma směry (CalDAV) | událost z telefonu je v počítači a naopak | ◐ |
| A17 | Kontakty | společné pro Kalendář, Thunderbird a telefon | ○ |
| A18 | Fotoaparát, Záznam zvuku, Poznámky | jednoduché, nebo vybraná hotová aplikace v našem vzhledu | ○ |
| A19 | Terminál | hotový (Konsole) v našem vzhledu, vlastní nepíšeme | ✔ |
| A20 | Hledání: obsah dokumentů, počty, převody jednotek | výsledek do 0,2 s ✔; na baterii nežere (ověřit na PC) | ◐ |
| A21 | Přístupnost: čtečka, celé ovládání z klávesnice | nevidomý člověk zvládne deset úkolů ze zadání | ◐ |
| A22 | Jednotný vzhled cizích aplikací (GTK, Qt, Electron) | Firefox, LibreOffice, Steam a Spotify nepůsobí cize. LibreOffice ✔ | ◐ |
| A23 | Průvodce prvním spuštěním | nový člověk je na ploše s Wi-Fi a správnou klávesnicí bez rady | ◐ |
| A24 | Nouzový režim a záložní přihlášení do Plasmy | když shell třikrát za minutu spadne, člověk pracuje dál bez příkazů | ◐ |
| A26 | **Výběr přihlašovací obrazovky v Nastavení** (nad greetd, po A9) | varianty jako velké náhledy, bez technických jmen; jde přidat vlastní; změna provedená kdekoli mimo Nastavení se v něm hned ukáže, i neznámý vzhled; co je vybrané, to se po odhlášení opravdu ukáže | ◐ |
| A25 | Flashky, zamčené a vadné disky, formátování | otevřít, vysunout i naformátovat bez příkazů; umírající disk se ohlásí a nabídne zálohu | ◐ |
| A27 | **Instalace pro programy a AI agenty** (`23-instalace-programy.md`) | agent aplikaci najde a požádá, bez kliknutí člověka se nic nenainstaluje; ověřeno se dvěma agenty. Přímé volání služby se ptá taky a aplikace přidaná příkazem `flatpak` se ohlásí ✔, zkouška se skutečnými agenty ○ | ◐ |
| A28 | **Flatpak bez neduhů** (`24-format-aplikaci.md`, vrstva a) | víme, odkud jdou bezpečnostní opravy; na nová práva se Obchod zeptá; co aplikace smí, říká lidsky; práva jdou změnit v Nastavení; nepoužívané základy uklidí sám. Vše ✔ kromě novějšího Flatpaku v obrazu (`22-zavislosti.md`) ○ | ◐ |

## B. Skutečný počítač
Potřebuje flashku nebo druhý počítač. Největší nejistota celého projektu, dřív se nic neslibuje.

| # | Co | Hotovo, když | Stav |
|---|---|---|---|
| B0 | Zkušební živý obraz z našich balíčků (první část C1 a C3) | naběhne ve virtuálním stroji | ✔ |
| B1 | Start z flashky bez zásahu do disku | naběhne na počítači majitele a na dvou cizích | ◐ |
| B2 | Grafika Intel, AMD, NVIDIA | zámek, uspání a hra bez černé obrazovky; ovladač NVIDIA je v obrazu, na PC majitele zbývá ověřit | ◐ |
| B3 | Plynulost a paměť | 60 i 165 Hz bez trhání, limity z [6](06-kvalita.md) dodržené | ○ |
| B4 | Víc monitorů, různá měřítka, VRR, HDR | odpojení doku neztratí okno | ○ |
| B5 | Wi-Fi, Bluetooth, zvuk, kamera | hovor přes Meet hned po prvním startu | ○ |
| B6 | Baterie a uspání | noc ve spánku stojí nejvýš 5 %, výdrž aspoň jako Kubuntu | ○ |
| B7 | Málo paměti (8 GB) | třicet karet a LibreOffice nezamrzne, systém varuje dřív | ○ |
| B8 | Výpadek proudu | dokumenty ani nastavení se nepoškodí | ○ |

## Než začne C
Změnit to později je drahé, proto to patří sem, ne až k vydání.

| # | Co | Hotovo, když | Stav |
|---|---|---|---|
| N1 | Název, technické jméno, doména | název Leven OS vybraný 25. 12.; zbývá doména a kontrola známky (majitel) a technické jméno v kódu | ◐ |
| N2 | Značky Ubuntu a KDE | písemný dotaz odeslaný a odpověď zapsaná; Canonical osloví majitel | ○ |
| N3 | Účty u Googlu a Microsoftu pro kalendář a cloud | registrované na majitele, limity známé | ○ |

## C. Obraz, aktualizace, instalátor
Podrobně [11](11-obraz-systemu.md).

| # | Co | Hotovo, když | Stav |
|---|---|---|---|
| C1 | Balíčky všech našich částí | odebrání nenechá nic mimo domovskou složku a záznamy | ✔ |
| C2 | Vlastní repozitář, podpisy, klíče mimo GitHub | podvržený balíček se odmítne, ztráta klíče má postup | ○ |
| C3 | Automatické sestavení obrazu | jeden příkaz a pevné datum dají stejný seznam balíčků a verzí; zkoušky běží samy | ○ |
| C4 | Aktualizace a návrat z nabídky při startu | člověk nanejvýš podrží tlačítko; instaluje se při zapnutí, jen když to předtím schválí majitel počítače (rozhodl 25. 12.) | ◐ |
| C4a | **Nastavení › Aktualizace a samočinné opravy** systému i aplikací | oprava Firefoxu je do 3 dnů i u toho, kdo na nic nekliká; je vidět co, kdy a jak vrátit; nic samo nerestartuje. Aplikace ✔, systém ve virtuálním stroji ✔, na skutečném počítači ○ | ◐ |
| C5 | Secure Boot a jádro | naběhne se zapnutým Secure Bootem, i s ovladačem NVIDIA | ◐ |
| C6 | Šifrování disku a obnovovací klíč | zapomenuté heslo má cestu, klíč člověk opravdu uloží | ○ |
| C7 | Instalátor: celý disk, vedle Windows | pozná BitLocker, uspaná Windows i neviditelný disk a zastaví se s návodem; bez potvrzené zálohy nezmenšuje; čas sedí v obou systémech | ◐ |
| C8 | Cesta zpět na Windows | odinstalace vrátí místo i start Windows | ○ |
| C9 | Oprava z flashky | nenaběhlý systém opraví člověk bez příkazů, dokumenty zůstanou | ○ |
| C10 | Obnovení do továrního stavu | s ponecháním dokumentů i bez | ○ |
| C11 | Zavaděč flashky pro Windows | člověk z Windows vytvoří flashku jedním programem | ○ |

## D. Zařízení
Podrobně [19](19-zarizeni.md).

| # | Co | Hotovo, když | Stav |
|---|---|---|---|
| D0 | **Nastavení › Zařízení** (Logitech, sluchátka, baterie), firmware sítě v obrazu | volby jdou změnit bez příkazů; co neumíme, řekne věta | ○ |
| D1 | Soupis sta nejběžnějších zařízení a první změřené procento | u každého je zdroj a výsledek | ○ |
| D2 | **Sluchátka s mikrofonem přes Bluetooth** | hovor přepne sám, po hovoru se zvuk vrátí, člověk ví proč | ○ |
| D3 | Tiskárny a skenery | tisk i sken bez ovladače, starší tiskárna s ovladačem | ◐ |
| D4 | Myši, klávesnice, ovladače her | u každého modelu ze seznamu D1 jdou tlačítka a DPI změnit v Nastavení | ○ |
| D5 | Firmware přes fwupd | nabídne se s vysvětlením, na baterii se nespustí | ○ |
| D6 | Doky, USB-C monitory, zvukovky, tablety | připojení a odpojení za běhu | ○ |
| D7 | Otisk prstu, obličej, bezpečnostní klíč, PIN, čipová karta (`21-prihlaseni.md`) | zámek, přihlášení a heslo správce, vždy s náhradou heslem | ○ |
| D8 | Telefon: soubory, oznámení, schránka | Zima Connect po Z1 až Z3 ([5](05-zima-connect.md)): 100 přenosů i s plným diskem bez ztráty  Příjem z telefonu ✔ (jen s náhradním telefonem) | ◐ |

## E. Práce, zábava, bezpečí, pomoc

| # | Co | Hotovo, když | Stav |
|---|---|---|---|
| E1 | Obchod | nová oprávnění se ptají, plný disk a výpadek sítě mají cestu ven ✔ | ✔ |
| E2 | Programy z Windows | dvojklik najde verzi pro Linux i ve Flathubu ✔, jinak program nainstaluje do ohrady ✔, je v nabídce a jde odebrat ✔; na skutečném počítači ○ | ◐ |
| E3 | Kancelář | dokument z Wordu od úřadu se otevře, vyplní a odešle, písma sedí | ◐ |
| E4 | Pošta | Seznam, Gmail a Outlook se nastaví jen adresou a přihlášením | ○ |
| E5 | České úřady | s eObčankou se člověk přihlásí k portálu občana, podepíše PDF a otevře datovou zprávu | ○ |
| E6 | Hovory | Teams, Meet, Zoom, Discord: kamera, sdílení okna i zvuku | ○ |
| E7 | Hry | Steam s Protonem, ovladač, VRR; u každé hry pravdivě řečeno, co nejde | ○ |
| E8 | Video a hudba | běžné formáty hrají hned, práva ke kodekům prověřená | ◐ |
| E9 | Cloud a síťové disky | OneDrive, Nextcloud, disk v routeru; offline soubory jasně označené | ○ |
| E10 | Převod z Windows | dokumenty, záložky, písma, tapeta; nic se na Windows nezmění | ◐ |
| E11 | Zálohy | obnova vyzkoušená na skutečném exFAT, NTFS a síťovém disku | ◐ |
| E12 | Porty a ochrana | cizí počítač v kavárně neuvidí nic, doma tisk a sdílení funguje | ◐ |
| E13 | Oprávnění aplikací | na jednom místě, i pro aplikace mimo Obchod se řekne, co nejde omezit | ◐ |
| E14 | Rodina | účet dítěte, časy, schválení aplikace | ○ |
| E15 | Jednoduchý režim | maminka majitele v něm týden vydrží bez volání o pomoc | ○ |
| E16 | Vzdálená pomoc | pomocník vidí a ovládá obrazovku jen po souhlasu, konec je jedním tlačítkem | ○ |
| E17 | Nápověda v systému | hledá se větou („nejde mi zvuk“), funguje bez internetu | ○ |
| E18 | Řešitel potíží: zvuk, síť, tisk, místo na disku | najde příčinu a opraví, nebo připraví zprávu | ○ |
| E19 | Hlášení pádů | jen na kliknutí, s náhledem, bez osobních údajů | ○ |

## F. Veřejná zkouška a vydání

| # | Co | Hotovo, když | Stav |
|---|---|---|---|
| F1 | Logo a vizuální styl | majitel schválil, funguje i v 16 bodech | ○ |
| F2 | Právo: licence, značky Ubuntu a KDE, písma, ikony, kodeky, evropská pravidla pro bezpečnost softwaru | každá cizí věc má zdroj a licenci, nejasnosti posoudil právník | ○ |
| F3 | Bezpečnostní posudek | nálezy opravené, adresa pro hlášení chyb funguje | ○ |
| F3a | Odolnost a výkon podle [6](06-kvalita.md) | 7 dní běhu s nárůstem paměti nejvýš 10 %, žádná ztráta dat, nic ve sloupci Nepřijatelné | ○ |
| F4 | Překlady | čeština a angličtina úplné, cizí lidé mohou přidat další | ◐ |
| F5 | Zkouška s pěti lidmi, potom s padesáti | 4 z 5 u každého úkolu; padesát lidí 14 dní bez ztráty dat a nenaběhlého počítače | ○ |
| F6 | Web a návod k instalaci | člověk bez zkušeností se dostane ke spuštěné flashce | ○ |
| F7 | Stahování a zrcadla | obraz jde ověřit, výpadek jednoho serveru nic nezastaví | ○ |
| F8 | Seznam „co nefunguje“ | pravdivý a na webu dřív než tlačítko Stáhnout | ○ |
| F9 | Provoz | kontakt s odpovědí do 7 dnů, u bezpečnosti do 3; náklady schválil majitel; druhý člověk s klíči vydá opravu podle návodu | ○ |

## G. Po vydání
Opravy bezpečnosti do dnů, nové věci nejvýš jednou za dva měsíce. Zkušební kanál 14 dní napřed. Každá chyba od lidí dostane zkoušku, aby se nevrátila. Pravidla vydávání: [7](07-projekt.md). Přechod z 26.04 na 28.04 projde na kopii skutečného počítače a jde vrátit, nejpozději do dubna 2029. Kdo projekt udrží, když majitel nebo Claude nebudou mít čas, **není vyřešené** (F9).

## Co brzdí nejvíc
1. **Skutečný počítač.** Etapy B, C a D bez něj nejdou uzavřít.
2. **Rozhodnutí majitele:** název, aktualizace při zapnutí, účty u Googlu a Microsoftu.
3. **Lidé.** Pět zkoušejících pro F5 a někdo, kdo zná právo.
