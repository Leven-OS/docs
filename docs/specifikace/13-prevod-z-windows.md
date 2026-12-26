# Převod z Windows

Stav: hotové nad napodobenou složkou, se skutečnou z Windows ne. Druhá podoba, zmenšená po oponentuře 24. 12. 2026. Důvody jsou dole.

## Co má člověk dostat
Dokumenty a fotky ze starého počítače má v novém na správném místě a ví přesně, co se nepřevzalo.

## Postup pro člověka
1. Ve Windows zkopírovat svou složku (`C:\Users\jméno`) na vnější disk. U OneDrive předtím zvolit „Vždy zachovat na tomto zařízení“.
2. V Nastavení, Ochrana, Zálohy vybrat tu složku.
3. Zkontrolovat, co kam půjde a kolik to je, a potvrdit.

Funguje i se zašifrovaným diskem ve starém počítači (Windows 11 ho šifruje často sám [1]) a s jakoukoli jinou složkou.

## Co kam
- Dokumenty, Obrázky, Hudba, Videa, Stažené a Plocha (anglicky i česky, i uvnitř `OneDrive*`) do našich složek podle druhu.
- Všechno ostatní do složky „Ze starého počítače“. Nic se nevynechá potichu.
- `AppData` se nebere, jsou to vnitřnosti programů. Program to řekne.
- `desktop.ini`, `Thumbs.db`, `~$…` a zástupci `.lnk` se vynechají, řekne se počet.

## Pravidla
1. Do zdroje se nic nezapíše.
2. Nic se nepřepíše. Jiný soubor stejného jména dostane vedle sebe kopii s označením „(ze starého počítače)“.
3. **Soubor ze samých nul se nepočítá jako převzatý.** Tak může vypadat fotka, která zůstala jen na OneDrive. Jde do seznamu nepřevzatých.
4. Každá kopie se po zápisu přečte znovu z disku a porovná.
5. Nečitelná složka znamená „není to všechno“, nikdy hotovo.
6. Názvy se berou tak, jak jsou. Příliš dlouhý se zkrátí a ohlásí.
7. Odkazy se nenásledují, ani když je odkazem sama vybraná složka.
8. V počítači musí zůstat volné místo: 5 % disku, nejméně 2 GB. Jinak se vůbec nezačne.
9. Převzaté soubory se pamatují. Druhé spuštění nevrátí, co člověk mezitím upravil nebo přesunul.
10. Seznam nepřevzatého se uloží celý do složky „Ze starého počítače“. Dokud není prázdný, stránka radí starý počítač nemazat.

## Co nejde a co poradit
- Hesla Wi-Fi a prohlížeče: Windows je ukládá zašifrovaná [2]. Kdo má v prohlížeči zapnutou synchronizaci, přihlásí se ke stejnému účtu a záložky i hesla přijdou.
- Pošta z Outlooku: bývá na serveru, stačí se přihlásit.
- Programy: nepřenášejí se.

## Později, až bude skutečný počítač na zkoušky
Disk s Windows uvnitř počítače. Bez toho nesmí: připojit jen pro čtení a ověřit to, poznat uspaná Windows (ukazují starý stav), držet ho mimo seznam vnějších disků (zálohy by ho nabídly jako cíl), heslo správce a jen jeden vybraný člověk.

## Čím
`vyvoj-zalohy prohledni` a `prevezmi` (`platform/zalohy/jadro/src/prevod.rs`), vede je shell jako zálohy.

## Neověřeno
Skutečná složka z Windows na exFAT a NTFS a zástupci OneDrive. Do té doby nevydávat za hotové.

## Proč ne první podoba
Četla disk Windows přímo. Zástupci OneDrive by prošli jako fotky plné nul, uspaná Windows by ukázala starý stav, disk by se připojil pro zápis a věta „převedeno X z Y“ by zamlčela všechno mimo šest složek. Ověřit by to tu nešlo.

## Zdroje
1. [BitLocker, šifrování zařízení](https://learn.microsoft.com/en-us/windows/security/operating-system-security/data-protection/bitlocker/)
2. [Heslo v profilu Wi-Fi](https://learn.microsoft.com/en-us/windows/win32/nativewifi/wlan-profileschema-sharedkey-security-element). Prohlížeče neověřené.
