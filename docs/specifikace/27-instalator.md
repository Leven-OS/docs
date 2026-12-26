# 27. Instalátor

Návrh technického vedoucího, 25. 12. 2026 (body C5 až C9 v [20](20-plan-do-vydani.md)). Postavená je první část, viz hned níž, zbytek je návrh. Značky u zdrojů: **[n]** přečteno, **[n s]** jen souhrn z hledání. Bez čísla je to náš návrh nebo domněnka.

## Co je postavené (25. 12. 2026)
- `aplikace/instalator`: okno bez práv a pomocník v Rustu (`pomocnik/`), který jediný sahá na disky. Mimo živý systém odmítne pracovat.
- Umí **celý disk** a **volné místo vedle Windows**. Windows sám nezmenšuje, řekne, jak místo udělat (bezpečná volba, dokud nerozhodne majitel). Šifrování zatím nenabízí.
- Obrazovky: jazyk s klávesnicí a pásmem, kam, kdo, shrnutí s potvrzením zálohy (nebo klíče BitLockeru), průběh, hotovo. Klávesnice platí hned po výběru a jde vyzkoušet, seznamy jsou tytéž jako v Nastavení. Jazyky jen čeština a angličtina, do jiných přeložené nejsme. Na baterii chce shrnutí potvrzení, že vydrží.
- Živý systém zamyká disky proti zápisu, odemkne se jen ten vybraný a po instalaci se zase zamkne.
- Oddíly mají do konce instalace jméno `vyvoj-instalace`. Po výpadku proudu je další pokus použije znovu, cizích se nedotkne.
- Před zápisem se disk porovná s tím, co člověk vybral (velikost, výrobní číslo, tabulka oddílů). Disk ze skupiny (RAID, LVM, prostory úložiště Windows) se odmítne, neznámý obsah není „prázdný“.
- Pořadí na konci: soubory zavaděče, položka startu, pak oddíly dostanou konečné jméno. Když proud vypadne před položkou, instaluje se znovu; po ní systém naběhne a jména si dodělá sám (`vyvoj-verze start`).
- Nabídka při zapnutí se ukáže jen vedle Windows (`aktualizace/start`, dělá ji `nastroje/nabidka-startu.py`). Při Secure Bootu zavaděč odmítne cizí písmo i moduly, názvy jsou proto obrázky. Vyzkoušeno se Secure Bootem na 1920×1080 a 1280×720; do obrazu se dostane s příštím sestavením.
- **Známá mezera:** spuštění Windows z naší nabídky může u disku s BitLockerem chtít klíč pokaždé. Ověřit na skutečných Windows, případně Windows spouštět přes nabídku počítače.
- Zkoušky: `cargo test`, scénář `instalator` (klikání bez disků), `nastroje/obraz/zkouska-instalace.sh` (virtuální stroj, i výpadek proudu). Výsledky jsou ve [STAV](../STAV.md).

## Jak to dělají ostatní
| Systém | Na co se ptá instalace | Co až první spuštění | Důvod, který bereme |
|---|---|---|---|
| Windows 11 | disk; pak průvodce: oblast, klávesnice, síť, podmínky, účet, soukromí [1 s] | účet se zakládá už v průvodci | stejný průvodce slouží i koupenému počítači |
| macOS | po zapnutí jazyk, Wi-Fi, přenos dat, účet, šifrování a další [2 s] | přenos ze starého Macu je součást průvodce | stěhování se nabídne hned |
| ChromeOS Flex | jen potvrzení, že se disk smaže; vedle Windows neumí [3 s] | účet a síť | co nejméně otázek u disku |
| Fedora (nová) | 10 obrazovek: jazyk, síť, čas, zdroj, výběr programů, disk, šifrování, účet, shrnutí, průběh [4] | málo | nabízí jen volby, které na tomhle disku dávají smysl |
| Ubuntu 26.04 | asi 15 kroků od jazyka po restart, účet i pásmo v instalaci [5] | uvítání | před zápisem je shrnutí |
| elementary OS | jazyk, klávesnice, disk, šifrování [6] | účet ve zvláštním průvodci | instalátor jen co nejrychleji dostane systém na disk |
| Zorin | jako Ubuntu, má „vedle Windows“; návody radí BitLocker vypnout a místo udělat ve Windows [7 s] | — | — |
| SteamOS | obnova z flashky smaže vše [8 s] | účet Steam | jeden počítač, žádné otázky |

## Kde lidé uváznou nebo přijdou o data
| Past | Co se ví | Co uděláme |
|---|---|---|
| Špatný disk nebo volba „smazat“ | starší hlášení, že text budil dojem smazání jen starého systému [9 s] | disk ukázat jménem, velikostí a tím, co na něm je; flashku nenabízet |
| BitLocker | Ubuntu vedle něj instalovat neumí [10]; Windows 11 24H2 šifruje samo i běžné počítače [11] | nepřepisovat, poslat ke klíči |
| Výzva ke klíči po instalaci | spouští ji změna pořadí startu nebo zavaděče [12] | klíč mít v ruce předem; Windows spouštět přes nabídku počítače, ne přes GRUB (ověřit) |
| Uspaná Windows, rychlé spuštění | po „Vypnout“ zůstane disk rozdělaný [13 s] | odmítnout, návod: vypnout rychlé spuštění a restartovat |
| Intel RST/VMD, RAID | disk není vidět; přepnutí na AHCI může zastavit start Windows [14] | poznat řadič, nic neradit „jen tak přepnout“, dát celý postup |
| Málo místa, nepřesunutelné soubory | Windows nejde zmenšit pod ně [15 s] | ukázat skutečné minimum dřív, než člověk vybírá |
| Malý EFI oddíl (100 MB) | nové instalace Windows mají mít aspoň 200 MB [16] | nám stačí zavaděč (jádra jsou v `/boot`), potřebu změřit; zkusit se 100 MB |
| Čas ve Windows o hodinu jinde | Windows píší do hodin místní čas [17 s] | u dvou systémů čte Linux hodiny jako místní čas, do Windows se nezapisuje |
| Secure Boot | řada počítačů „Secured-core“ cizí podpis odmítá, dokud se nepovolí v BIOSu [18 s]; u nových může být jen klíč 2023 [19 s] | flashka nenaběhne dřív, než běží náš instalátor: patří do návodu na webu (F6) |
| Víc disků | zavaděč skončí na jiném disku než systém (domněnka) | zavaděč vždy na cílový disk, ukázat to ve shrnutí |

## Motor
| Cesta | Pro | Proti |
|---|---|---|
| Calamares | udržovaný (3.4.3, 9/2026) [20], GPL, umí vlastní oddíly, zvláštní `/boot`, šifrování [21] i vnořené svazky `verze/1` [22] | do `fstab` píše `subvol=` [23], to náš návrat nesmí; má vlastní zavaděč a okna; rozpoznání BitLockeru, VMD a uspaných Windows jsme v něm neověřili |
| subiquity/curtin | stojí za Ubuntu, umí zmenšit NTFS [24 s], AGPL | velká služba pro jiné rozložení, naše verze systému by se ohýbaly |
| distinst | knihovna v Rustu | patří Pop!_OS a elementary, údržbu jsme neověřili [25 s] |
| systemd-repart | malý, deklarativní | nezmenšuje ani nepřesouvá [26 s], vedle Windows nestačí |
| **Vlastní pomocník + naše okno** | navazuje na `nastroje/obraz/disk.sh`, které ve virtuálu funguje; vzhled z `vzhled/komponenty/` | chyby najdeme jen my, jeden vývojář a málo počítačů |

**Doporučení: vlastní malý pomocník** (Rust, běží jako správce; okno běží bez práv a posílá jen volbu z nabídky). Rizikovou práci dělají hotové nástroje: `sfdisk`, `ntfsresize`, `mkfs`, `cryptsetup`, `dracut`. Žádný ruční editor oddílů. Cokoli, co pomocník bezpečně nepozná, odmítne. Za data odpovídáme my v obou případech, licence žádnou záruku nedává. Paměť instalátoru nikdo nezměřil; cíl je vejít se do mezí z [06](06-kvalita.md).

**Nejsilnější protiargument:** Calamares prošel roky na cizích počítačích s podivnými tabulkami oddílů, sektory a zbytky po jiných systémech. Tohle virtuální stroj nenapodobí a chyba znamená nevratně ztracené fotky. Proto: úzký rozsah, odmítání neznámého, a kdyby zkoušky na skutečných počítačích našly dvě chyby v práci s diskem, vrátit se k rozhodnutí.

## Zmenšení Windows
- **Ostatní:** Windows zmenší samy sebe ve Správě disků; linuxové instalátory volají `ntfsresize`, který po sobě nechá Windows zkontrolovat disk při dalším startu [27].
- **Nejbezpečnější:** místo udělá člověk ve Windows podle obrázkového návodu a instalátor jen obsadí volné místo. BitLocker pak může zůstat.
- **Sami zmenšujeme jen když platí všechno:** UEFI a GPT; NTFS bez šifrování; Windows řádně vypnuté (ne uspané, ne rychlé spuštění); disk neoznačený ke kontrole; `ntfsresize --info` a zkouška nanečisto projdou; po zmenšení zbude Windows aspoň 20 % a 20 GB volných a nám 40 GB; počítač je v zásuvce; člověk potvrdil zálohu.
- **Nikdy `--force` ani `--bad-sectors`.** Disk hlásící chyby se nezmenšuje.

## Šifrování
- Windows 11 šifruje sám a klíč ukládá k účtu Microsoft; s místním účtem zůstane disk nechráněný [11]. Mac s Apple čipem šifruje vždy, FileVault přidá heslo a klíč do iCloudu nebo na papír [28]. Ubuntu je volitelné, čipová varianta jen na celý disk a přísná na hardware [5] [29 s]. Fedora volí v instalaci [4].
- **Pro mámu v první verzi: nabídnout, nezapínat.** Heslo při každém startu navíc, česká klávesnice při startu a ztracený klíč znamenají ztracená data. Návrat verzí se šifrováním zatím neumí ([11](11-obraz-systemu.md)). Kdo měl Windows šifrované, tomu řekneme, že tuhle ochranu bez zapnutí ztratí.
- **Po zapnutí:** klíč se ukáže **před** zápisem na disk; uložit na jinou flashku, vytisknout nebo vyfotit telefonem a opsat poslední skupinu. Na šifrovaný disk se uložit nedá.

## Obrazovky
Z flashky naběhne systém na vyzkoušení s jedním tlačítkem Nainstalovat. Na každé obrazovce je Zpět a do shrnutí se nic nezapíše.

| # | Vidět hned | Po kliknutí |
|---|---|---|
| 1 Jazyk | jazyk a klávesnice (předvyplněná čeština), pole na vyzkoušení | přístupnost, pásmo (jinak Praha) |
| 2 Kam | nalezené systémy a nejvýš tři karty: **Vedle Windows** (s posuvníkem), **Místo všeho** (co se smaže), **Do volného místa** | jiný disk, podrobnosti o oddílech |
| 3 Záloha | „Máte dokumenty a fotky jinde?“, odkaz na postup z [13](13-prevod-z-windows.md); bez potvrzení nejde dál | co přesně zkopírovat |
| 4 Vy | jméno a heslo | jméno počítače, chránit disk šifrováním |
| 5 Shrnutí | 3 věty: co zůstane, co zmizí, jak dlouho; tlačítko pojmenované činem („Smazat disk a nainstalovat“) | přesný seznam změn |
| 6 Průběh | jedna lišta, „nevypínejte“ | záznam |
| 7 Hotovo | Restartovat, vyjmout flashku | jak se dostat do Windows |

**Až první spuštění:** Wi-Fi, schválení aktualizací, převod souborů, Zima Connect, vzhled. Vše jde přeskočit. Účet je v instalaci, aby před přihlášením nemusel běžet další program se správcovskými právy.

## Kdy se zastaví a co řekne
| Zjistí | Řekne |
|---|---|
| BitLocker a je potřeba na disk Windows sáhnout | „Windows má disk zamčený. Nejdřív si uložte klíč, pak místo udělejte ve Windows.“ |
| BitLocker a volné místo už je | pokračuje, jen po potvrzení „Klíč k Windows mám u sebe“ |
| uspaná Windows, rychlé spuštění, disk ke kontrole | „Windows se úplně nevypnul.“ + tři kroky |
| žádný disk, řadič VMD/RAID | „Disk je schovaný za nastavením počítače. Nic nepřepínejte, dokud nepřečtete postup.“ |
| málo místa | kolik chybí a proč nejde víc uvolnit |
| chyby disku | „Disk se nejspíš kazí. Zachraňte soubory, instalovat nebudeme.“ |
| start po starém (bez UEFI), MBR, dynamické disky | „Vedle Windows to tady neumíme.“ Místo všeho jen přes UEFI |
| už je tu jiný Linux (`EFI/ubuntu`) | nabídne jen Místo všeho nebo jiný disk, jinak by mu přepsal start |
| baterie bez nabíječky | „Připojte nabíječku.“ |
| vlastní nedokončená instalace | nabídne dokončit, nebo vrátit místo |

## Kroky s diskem a výpadek proudu
| Krok | Po výpadku |
|---|---|
| 1 kontroly, zkouška nanečisto, kopie tabulky oddílů do paměti | nic se nestalo |
| 2 zmenšit souborový systém NTFS | **jediné vážné riziko: Windows se může poškodit.** Manuál zaručuje opakování jen u zvětšování [27]; proto záloha a nabíječka |
| 3 zmenšit oddíl; kopii staré tabulky uložit na EFI | Windows naběhne; GPT má druhou kopii tabulky |
| 4 nové oddíly `/boot` a Btrfs, případně šifrování | Windows naběhne, instalaci lze opakovat |
| 5 zkopírovat systém, `initrd`, složky verzí, ověřit | totéž |
| 6 zavaděč do vlastní složky `EFI/vyvoj` a `EFI/ubuntu/grub.cfg` | Windows naběhne, jeho soubory se nemění |
| 7 nakonec položka v pořadí startu | buď starý start, nebo hotový systém |

Při „Místo všeho“ je po přepsání tabulky disk prázdný a jde jen instalovat znovu z flashky. To musí říct obrazovka 5.

**Co chybí proti `disk.sh`:** nesmí psát do `EFI/BOOT` na sdíleném oddílu (dnes to dělá, je to náhradní start Windows); nabídka startu musí u dvou systémů být vidět a mít Windows (dnes je skrytá); `cryptsetup` v obrazu.
**Cesta zpět (C8):** v Nastavení smazat naše oddíly, vrátit Windows místo a první místo ve startu. Dělá se z flashky, dokud po sobě nenecháme nic, co Windows nespustí.

## Zkoušky ve virtuálním stroji
Disk se skutečnými Windows 11 (UEFI, Secure Boot, virtuální čip): čistý; s BitLockerem; po „Vypnout“ s rychlým spuštěním; v hibernaci; skoro plný; EFI 100 MB; označený ke kontrole. Dále: prázdný disk; dva disky; malý disk; disk s Ubuntu; MBR; 4K sektory; vadné sektory; řadič, který disk schová.
Projde, když Windows po každé instalaci i odmítnutí naběhnou a soubory sedí kontrolním součtem. Proud vypnout v každém kroku 1 až 7, u „vedle“ i „místo všeho“. Šifrovaný disk: heslo s českými znaky, klíč místo hesla. Obrazovky na malé, velké a zvětšené obrazovce, ovládání jen klávesnicí.
**Virtuál nestačí:** VMD, skutečný Secure Boot, firmware s vlastním pořadím startu a NVIDIA až na skutečných počítačích.

## Rozhoduje majitel
1. **Má první verze sama zmenšovat Windows?** Doporučuji ano, ale zapnout až po zkouškách na skutečných počítačích; do té doby celý disk, jiný disk nebo volné místo udělané ve Windows.
2. **Šifrování ve výchozím stavu?** Doporučuji zatím ne, jen nabídnout; zapnout, až půjde odemykat čipem bez druhého hesla.
3. **Dáte na zkoušky starší počítač s Windows, o jehož data nejde?** Doporučuji ano; bez něj bych „vedle Windows“ nevydal.

## Oponentura
- „Máma instalátor nikdy nespustí sama, narazí už na flashce a BIOSu.“ Platí: návod F6 je stejně důležitý jako instalátor.
- „Zaškrtnutí ‚mám zálohu‘ nic nezaručí.“ Platí. Proto má „vedle“ jako první radu udělat místo ve Windows a zmenšování se zapíná až po zkouškách.
- „Vlastní instalátor je zbytečný risk.“ Obstojí zčásti: odtud pravidlo o dvou chybách a žádný ruční editor.
- **Neověřeno:** že Správa disků zmenší disk se zapnutým BitLockerem (zdroje si odporují); výzva ke klíči po naší instalaci; podpis našeho zavaděče klíčem 2023; chování `ntfsresize` s hibernací a rychlým spuštěním; kolik místa na EFI potřebujeme.

## Zdroje (čteno 25. 12. 2026)
[1] https://learn.microsoft.com/windows-hardware/customize/desktop/customize-oobe-in-windows-11 · [2] https://support.apple.com/guide/imac/apd831707cb3/mac · [3] https://support.google.com/chromeosflex/answer/11552352  
[4] https://anaconda-installer.readthedocs.io/en/latest/anaconda-webui/docs/installation-steps.html · [5] https://ubuntu.com/desktop/docs/en/latest/tutorial/install-ubuntu-desktop/ · [6] https://blog.elementary.io/meet-the-upcoming-installer/ (starší plán)  
[7] https://pureinfotech.com/dual-boot-zorin-os-windows-11/ · [8] https://help.steampowered.com/faqs/view/1B71-EDF2-EB6D-2BB3 · [9] https://bugs.launchpad.net/bugs/1414201  
[10] https://ubuntu.com/desktop/docs/en/26.04/reference/bitlocker-during-ubuntu-installation/ · [11] https://learn.microsoft.com/en-us/windows/security/operating-system-security/data-protection/bitlocker/ · [12] https://learn.microsoft.com/en-us/windows/security/operating-system-security/data-protection/bitlocker/faq  
[13] https://learn.microsoft.com/en-us/archive/technet-wiki/15645.windows-8-volume-compatibility-considerations-with-prior-versions-of-windows · [14] https://ubuntu.com/desktop/docs/en/latest/reference/intel-rst-during-ubuntu-installation/ · [15] https://learn.microsoft.com/en-us/answers/questions/4129760/you-cannot-shrink-beyond-limits  
[16] https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/configure-uefigpt-based-hard-drive-partitions · [17] https://wiki.archlinux.org/title/System_time · [18] https://www.theregister.com/2022/07/11/lenovo_secured_core/  
[19] https://sources.debian.org/src/fwupd/2.0.20-1/docs/uefi-db.md · [20] https://codeberg.org/Calamares/calamares/releases · [21] https://github.com/calamares/calamares (`src/modules/partition/partition.conf`)  
[22] tamtéž, `src/modules/mount/main.py` · [23] tamtéž, `src/modules/fstab/main.py` · [24] https://bugs.launchpad.net/bugs/2016858  
[25] https://github.com/pop-os/distinst · [26] https://man.archlinux.org/man/systemd-repart.8 · [27] https://man.archlinux.org/man/ntfsresize.8.en  
[28] https://support.apple.com/guide/mac-help/protect-data-on-your-mac-with-filevault-mh11785/mac · [29] https://discourse.ubuntu.com/t/r-r-release-notes/59221
