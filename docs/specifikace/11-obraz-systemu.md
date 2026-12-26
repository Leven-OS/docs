# 11. Obraz systému, aktualizace a návrat

Návrh technického vedoucího, 24. 12. 2026. Základ (Ubuntu 26.04 LTS, návrat už v první verzi) je rozhodnutý v `ROZHODNUTI.md`, tady je **jak**.

Prošel oponenturou, ta první podobu změnila: aktualizace za běhu do kopie se odkládá na druhou verzi. Aktualizaci při zapnutí majitel schválil 25. 12. („když to majitel PC schválí“). Postaveno ve složce `aktualizace/`, vyzkoušené ve virtuálním stroji, viz „Důkaz“.

## Co má člověk zažít
- Aktualizace se stáhne na pozadí. Systém sám nikdy nerestartuje.
- Když se nová verze nerozběhne, počítač se vrátí k předchozí a řekne to jednou větou.
- Když start úplně zamrzne, stačí podržet vypínací tlačítko. Příště naběhne stará verze.
- Dokumenty se při návratu nemění. Nezmizí ani heslo, Wi-Fi a tiskárny nastavené mezitím.
- Starší verzi jde vybrat i ručně v nabídce při startu.

## Volba

| Cesta | Proč ano | Proč ne |
|---|---|---|
| A. Snímek a aktualizace za běhu | nejjednodušší | běžící programy přijdou o své soubory, výpadek proudu nechá rozbitý systém. **Zamítnuto i jako ústup** |
| **1. verze: při startu, se snímkem** | nic jiného neběží, takže není co slučovat. systemd to přímo podporuje a doporučuje k tomu snímek | pár minut čekání při zapnutí (odhad), jen když si o to člověk řekne |
| **2. verze: vedle, do kopie systému** | žádné čekání | nejtěžší část je sloučit, co se mezitím změnilo v `/etc` a `/var/lib`, a na tom se dají ztratit data |
| C. Hotové obrazy (bootc, A/B) | nejčistší | na Ubuntu zatím jen pokusy nadšenců [1], doinstalovat běžný `.deb` je potíž |

**Doporučení:** začít první cestou a druhou přidat později nad stejným diskem. Zavaděč, návrat i zkoušky mají obě společné, takže nic nepřijde nazmar.
Schvaluje správce počítače heslem v Nastavení › Aktualizace, jednou, nebo napořád. Bez toho se systém neaktualizuje.

Pro druhou verzi nejdřív vyzkoušet `tukit` z openSUSE: umí v kopii spustit libovolný příkaz [2]. O apt se nezmiňuje.

## Rozdělení disku

| Část | Formát | Obsah |
|---|---|---|
| EFI | FAT, 512 MB | zavaděč. Existující oddíl Windows se použije, nepřepisuje se |
| `/boot` | **ext4, 2 GB** | jádra, každá verze systému ve vlastní složce |
| zbytek | Btrfs, volitelně šifrovaný | `verze/1`, `verze/2`… systém, `@home`, `@root`, `@local` (`/usr/local`), `@log`, `@cache`, `@flatpak`, `@swap` |

- **`/boot` zvlášť:** Ubuntu chce z podepsaného zavaděče vyřadit Btrfs a šifrované `/boot`. Podle poznámek k 26.10 v některém příštím vydání [3], podle OMG! Ubuntu už v 26.10 [4]. S ext4 je nám to jedno. Kubuntu 26.04 podle jednoho příspěvku na fóru dává `/boot` na Btrfs [5], výchozí instalaci tedy převzít nejde. Calamares obojí umí [6].
- **Co se s návratem vracet nesmí** (spárovaná zařízení, otisky, účty, sítě, tiskárny), se při prvním startu jiné verze zkopíruje z té naposledy používané (`vyvoj-verze start`). Zvláštní svazek by se pletl balíčkům, které do těch složek zapisují. `/opt` patří k systému: jsou v něm programy z `.deb`, které musí sedět s databází balíčků.
- **`/boot/verze`** je zaváděcí oddíl, `/boot` obyčejná složka v systému. Balíčky s jádrem tak na zavaděč nedosáhnou.
- **Bez hibernace** v první verzi: start jiné verze nad uspaným systémem může poškodit data. Uspání do paměti zůstává.
- Kvóty Btrfs nezapínat.

## Jak proběhne aktualizace (1. verze)
1. **Stáhnout** v klidu, ne přes placené připojení. Předem ověřit místo na disku i v `/boot`, jinak odložit a říct to.
2. Člověk zvolí **Vypnout a aktualizovat** nebo Restartovat a aktualizovat.
3. **Při zapnutí** (`system-update.target`): udělá se kopie systému a instaluje se **do ní**. Běžící verze se vůbec nemění, výpadek proudu tak kdykoli skončí ve staré verzi.
4. Nová verze dostane **vlastní složku v `/boot`** s jádrem i zaváděcím souborem (`initrd`). Na složku staré verze nikdo nesáhne.
5. **Zkušební start:** zavaděč dostane novou verzi na dva pokusy.
6. **Potvrzení na přihlašovací obrazovce.** Stačí deset vteřin skutečného kreslení, nebo přihlášený člověk. Kdo je přihlášený, tomu se počítač nikdy sám nerestartuje. Pád našeho prostředí po přihlášení řeší zvláštní nabídka návratu.
7. **Uklidit:** zůstane verze, která běží, a ta, ze které se na ni přešlo. Nevyzkoušené a neúspěšné se smažou.

Aplikace z Flathubu se aktualizují zvlášť a návratu se netýkají.

### Pravidla, bez kterých návrat nefunguje
- Nabídku startu píše jen náš nástroj, malou a pevnou. `update-grub` a zásahy balíčků do ní jsou vypnuté: jinak by všem jádrům přidělily jednu verzi systému a rozbily i záchrannou položku.
- V `/etc/fstab` není napevno, která verze systému se připojí.
- Jádro se při pádu samo restartuje (`panic=10`), zaváděcí prostředí neskončí v příkazové řádce a na přihlašovací obrazovku je časový limit.
- Zavaděč (`grub-efi*`, `shim-signed`) se aktualizuje odděleně, až po potvrzeném startu.
- Položky nabídky mají jména `v1`, `v2`. Samotné číslo bere GRUB jako pořadí a po druhé aktualizaci by vybral špatně (našla oponentura).
- Zavaděč se drží stranou (`apt-mark hold`). Jak a kdy ho aktualizovat, zatím není postavené.

### Co přežije návrat navíc
Hesla a lidé z `/etc` (`passwd`, `shadow`, `group`, `gshadow`, `subuid`, `subgid`), jen řádky běžných účtů. Bez toho by návrat potichu vrátil staré heslo.

### Co návrat neumí
- Vrátit samotný zavaděč a firmware.
- Šifrovaný disk: položky startu zatím nemají potřebné volby a hlídač by čekání na heslo k disku počítal do limitu. Dodělat s instalátorem.
- Vrátit data aplikace, která si je v nové verzi převedla.
- Zachránit rozbitý disk. Snímek není záloha a Nastavení to musí říct.

## Firefox
Balíček v archivu Ubuntu jen nainstaluje snap, a se starší verzí Firefoxu nemusí po návratu fungovat profil. Člověk by viděl prohlížeč bez záložek. Proto **bez snapu a Firefox mimo návrat**: jako Flatpak, nebo z archivu Mozilly umístěný mimo `@`. Rozhodne zkouška s eObčankou. Zkušební obraz má zatím Flatpak z Flathubu pro celý počítač, `/var/lib/flatpak` tedy musí ležet mimo `@`. Totéž platí pro Thunderbird.

## Odkud aktualizace jdou
- Systém z archivu Ubuntu, naše balíčky z vlastního podepsaného archivu.
- **Plasma, KWin a Qt** se pustí dál, až na nich projdou naše zkoušky (už rozhodnuto v [7](07-projekt.md)). Nejdéle 7 dní, bezpečnostní oprava 2 dny, pak rozhoduje člověk.
- Ubuntu pouští běžné opravy po částech, bezpečnostní hned [7]. Necháváme.
- Zkušební kanál dostane vše o 14 dní dřív.

## Stavba obrazu
Jeden příkaz a pevné datum archivu Ubuntu. Nic se nedělá rukou. Shoda bit po bitu není cíl.
1. **Kořen systému** nástrojem `mmdebstrap` z archivu Ubuntu k pevnému datu. Ubuntu umí [8] a archiv k datu existuje [9].
2. **Balíčky podle našeho seznamu**, ne `kubuntu-desktop`, ať nepřibude nic zbytečného. Základ, jádro, KWin a potřebné části Plasmy, PipeWire, NetworkManager, firewalld, CUPS, BlueZ, Flatpak, naše balíčky. Bez snapu.
3. **Živý systém** (squashfs a ISO) s instalátorem Calamares.
4. **Podpis:** zavaděč, GRUB i jádro přímo z Ubuntu, nezměněné. Řetězec podpisů je doložený [10], že ho smí použít odvozený systém, výslovně nikde nevidíme.
5. **NVIDIA:** jen moduly předem podepsané Canonicalem [11]. Vlastní překlad by po člověku chtěl klikat v modré obrazovce při startu.
`mkosi` zvažován: Ubuntu umí, živé ISO mezi jeho výstupy není [12].

## Důkaz, že to funguje
Dvacet rozbitých aktualizací ve virtuálním stroji a potom znovu na skutečném počítači: proud vypnutý v každém z kroků 3 až 6, plný disk, plné `/boot`, poškozený balíček, jádro, které spadne, jádro, které zamrzne, prázdný `initrd`, KWin nebo shell, který padá, heslo změněné po aktualizaci a pak návrat, totéž s Wi-Fi a spárovanou myší, vypnutí u hesla k disku, dvě aktualizace po sobě, návrat a hned nová aktualizace, šifrovaný disk, Firefox po návratu, NVIDIA.
**Projde jen 20 z 20.** Bez zásahu člověka kromě podrženého tlačítka u zamrzlého startu. Jediný počítač, který nenaběhne, znamená nevydat.

**Stav 25. 12. 2026: 16 druhů ve virtuálním stroji prošlo** (`zkouska-verze.sh`): dobrá aktualizace s návratem a znovu dopředu (heslo, nový člověk, síť, myš), dvě po sobě, vadný balíček, plný disk, plný zaváděcí oddíl, jádro nejde načíst, jádro spadne, jádro zamrzne, vadný `initrd`, nejde přihlašovací obrazovka, totéž s přihlášeným člověkem, proud ve 2., 4., 6., 10. a 14. vteřině. Druhy `pad`, `zamrz` a `treti` běžely před poslední úpravou `potvrd`, před vydáním zopakovat. **Zbývá:** šifrovaný disk (a vypnutí u jeho hesla), Firefox po návratu, NVIDIA a všechno znovu na skutečném počítači.

## Postup

| Krok | Výstup | Potřebuje |
|---|---|---|
| 1 | naše části jako balíčky `.deb` | nic nového |
| 2 | obraz, který nastartuje ve virtuálním stroji | souhlas: `mmdebstrap`, virtuální stroj |
| 3 | složky v `/boot`, zkušební start a návrat, pak aktualizace při startu | krok 2 |
| 4 | dvacet zkoušek | krok 3 |
| 5 | záchranná flashka, potom instalátor vedle Windows | skutečný počítač |
| 6 | aktualizace vedle, bez čekání | po prvním vydání |

## Co může plán shodit
- **eObčanka** uvádí podporu Ubuntu 24.04 až 25.10, 26.04 zatím ne [13]. Byl to jeden z důvodů pro Ubuntu. Vyzkoušet v kroku 2.
- **Práva Canonicalu:** upravená verze bez svolení musí odstranit značky a podle textu pravidel i znovu přeložit balíčky [14]. Práva z otevřených licencí tím nejsou dotčena. Před zveřejněním se zeptat písemně.
- **Zápis zavaděče při startu** stojí na tom, že GRUB umí zapisovat na ext4. Oponent to u zdroje potvrzuje zčásti (značku maže před startem jádra), vyzkoušet v kroku 3.
- **Ubuntu 26.04 nově tvoří `initrd` nástrojem dracut** (zjištění oponenta). Vyzkoušet jako první, na něm stojí složky v `/boot`.
- **Přechod na další LTS** tímhle vyřešený není.

## Zdroje
Čteno 24. 12. 2026. Kde stojí „souhrn“, četl se jen výsledek hledání.
1. https://www.theregister.com/a/5255608 (souhrn)
2. https://github.com/openSUSE/transactional-update a jeho `NEWS`
3. https://documentation.ubuntu.com/release-notes/26.10/
4. https://www.omgubuntu.co.uk/2026/10/ubuntu-2610-secure-boot-grub-change
5. https://discourse.ubuntu.com/t/suggested-changes-in-kubuntu-installer-boot-changes-and-disk-naming/80858
6. https://github.com/calamares/calamares (`mount.conf`, `partition.conf`; archivovaná kopie)
7. https://ubuntu.com/server/docs/explanation/software/about-apt-upgrade-and-phased-updates/
8. https://manpages.debian.org/unstable/mmdebstrap/mmdebstrap.1.en.html
9. https://ubuntu.com/server/docs/how-to/software/snapshot-service
10. https://documentation.ubuntu.com/security/security-features/platform-protections/secure-boot/
11. https://ubuntu.com/server/docs/how-to/graphics/install-nvidia-drivers/
12. https://github.com/systemd/mkosi/blob/main/mkosi/resources/man/mkosi.1.md
13. https://info.identita.gov.cz/eop/InstalaceLinux.aspx
14. https://canonical.com/legal/intellectual-property-policy (souhrn, před citací přečíst doslova)
