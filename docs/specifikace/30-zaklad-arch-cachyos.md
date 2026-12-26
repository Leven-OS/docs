# 30. Základ: Ubuntu, Arch, nebo CachyOS

Průzkum z 25. 12. 2026 na přání majitele, dělal ho pomocný agent. **Závěr: zůstat na Ubuntu 26.04 LTS.** Majitel mezitím rozhodl stejně. CachyOS jako základ ne.

| Bod | Ubuntu LTS | Arch | CachyOS |
|---|---|---|---|
| Secure Boot | podepsaný zavaděč, náš obraz ho používá | instalační médium ho nepodporuje [1] (z výsledku hledání) | vlastní klíče a zásah ve firmwaru [2] |
| Ruční zásahy | uvnitř LTS běžně ne (neověřeno) | 9 oznámení se zásahem od 6/2025 do 9/2026 [3] | dědí z Archu (odvozeno) |
| NVIDIA | předem podepsané moduly | novější, v 12/2025 ale vypadly karty Pascal a starší [4] | neověřeno |
| Novost | KWin 6.6.7 [5] | KWin 6.8.4 [6] | navíc zrychlená jádra |
| eObčanka | úřad podporuje jen Ubuntu, uvádí 24.04 až 25.10, **26.04 ne** [7] | neoficiální balíček [8] | totéž |
| Značka | upravený systém jen se schválením, jinak značky odstranit a přeložit balíčky [9] | „založeno na Arch“ [10] | šířit jeho balíčky v cizí distribuci zakazuje [11] |

**Pro Arch mluví** novější hardware a KWin a opravy přímo od autorů. Museli bychom ale sami zdržovat a zkoušet aktualizace, jako to dělají SteamOS a Manjaro.
**Rychlost CachyOS:** Phoronix proti Ubuntu 26.04 asi 1 až 14 % podle stroje, v souhrnu výkonnostních testů, ne v plynulosti plochy. Jen z výsledku hledání.
**Střední cesta:** novější jádro a Mesa z bodových vydání Ubuntu.

## Co to změnilo u nás
- **KWin i Qt jsou v Ubuntu v části `universe`** [5], ne v `main`. Věty „placená údržba do dubna 2029“ (`ROZHODNUTI.md`) a „opravy dodává Ubuntu“ (`22-zavislosti.md`) jsou možná příliš silné, prověřit.
- eObčanku a NVIDIA vyzkoušet na 26.04 na skutečném počítači.

## Kdy otázku otevřít znovu
Canonical nedá rozumné podmínky pro značku, eObčanka na 26.04 nepůjde, nebo se cílem stanou hlavně hráči a nejnovější hardware. Pak prověřit i Debian.

## Zdroje
1. https://gitlab.archlinux.org/archlinux/archiso/-/work_items/69
2. https://wiki.cachyos.org/configuration/secure_boot_setup/
3. https://archlinux.org/news/
4. https://archlinux.org/news/nvidia-590-driver-drops-pascal-support-main-packages-switch-to-open-kernel-modules/
5. https://launchpad.net/ubuntu/+source/kwin
6. https://archlinux.org/packages/extra/x86_64/kwin/
7. https://info.identita.gov.cz/eop/InstalaceLinux.aspx
8. https://aur.archlinux.org/packages/eobcanka
9. https://canonical.com/legal/intellectual-property-policy
10. https://terms.archlinux.org/docs/trademark-policy/
11. https://wiki.cachyos.org/policy/repository_policy/
