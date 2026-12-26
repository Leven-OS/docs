# Zálohy souborů

Stav: hotové proti předstíranému disku, na skutečném ne. Druhá podoba, přepracovaná po oponentuře 24. 12. 2026. První podoba mohla připravit člověka o data, důvody jsou dole.

## Co má člověk dostat
Zapojí vnější disk, jednou řekne „ano, sem zálohovat“ a dál se nestará. Když smaže fotky, rozbije notebook nebo mu ho ukradnou, má je zpátky. **Zálohu musí jít přečíst i bez nás:** v cizím počítači, ve Windows, obyčejným zkopírováním.

Záloha není snímek systému ([11](11-obraz-systemu.md)): snímek vrátí rozbitou aktualizaci, ale umře s diskem. Není to ani ochrana před virem, který zašifruje i připojený disk. Nic z toho neslibujeme.

## Zákon, který se nesmí porušit
**Každý obsah, který kdy byl v úspěšné záloze, na disku stále je**, dokud ho nesmaže sám člověk. Program verze nemaže. Každá zkouška končí kontrolou tohoto zákona.

## Podoba na disku
```
Zálohy/
  mama-notebook/
    Přečti mě.txt          co to je a jak to vrátit ručně
    Aktuální/              kopie: Dokumenty, Obrázky, Plocha…
    Starší verze/
      2026-12-24 18.30.05/ jen to, co se tehdy změnilo nebo smazalo
    .zaloha/               číslo počítače a účtu, seznam souborů se součty (dvě kopie)
```
- Obyčejné složky a soubory. Žádný vlastní formát, žádná komprese.
- Běžné linuxové řešení (každý den celá složka, nezměněné soubory jako odkazy) nejde: vnější disky bývají exFAT a jeho popis odkazy nezná. Přeformátovat disk nikdy nenabídneme, bývají na něm data.
- Starší verze vzniká **přesunem** nahrazeného nebo smazaného souboru z „Aktuální“.

## Čí je záloha
Každý počítač a účet má svoje náhodné číslo a svoji složku. Do cizí složky program nikdy nepíše, umí z ní jen obnovit. Nový počítač tedy začne novou zálohu a starou nechá být. Dvě stejná jména dostanou pořadí. Souběžnému běhu brání zámek.

## Průběh
1. **Disk:** pozná se podle čísla zálohy a UUID svazku. Kontroluje se před během a znovu po každé dávce. Zmizelý disk znamená konec, ne tisíce chyb.
2. **Co se změnilo:** porovnává se se seznamem v počítači (velikost, čas změny, čas změny údajů, číslo souboru). Hodin na disku se neptáme. Bez seznamu se porovná obsah.
3. **Co se smazalo:** jen to, co chybí ve složce, kterou se podařilo **celou a bez chyby přečíst**. Nečitelná složka, chybějící nebo prázdný kořen se přeskočí a ohlásí, nic se z nich nemaže.
4. **Přesuny:** stejné číslo souboru, velikost a čas na jiném místě = přejmenovat i v záloze. Přejmenovaná složka s fotkami se nekopíruje znovu.
5. **Zápis:** `jméno.%cast` → zapsat, spočítat součet, `fsync` → přejmenovat na `jméno.%nove` → starý přesunout do verzí → `jméno.%nove` přejmenovat na `jméno`. Přípona sama říká, v jakém stavu soubor je, žádný deník není potřeba.
6. **Po přerušení:** `.%cast` se zahodí, `.%nove` je celý soubor a výměna se dokončí. Obnova ho umí přečíst i z disku, na který se nesmí psát.
7. **Pořadí:** nejdřív přesuny, pak nové a změněné, smazané až nakonec.
8. **Kontrola:** nově zapsané se po dávce přečte znovu z disku a porovná. Při každém běhu se navíc přečte část starých souborů, celá záloha se tak projde zhruba za měsíc. Vadný soubor se zkopíruje znovu, když ho počítač ještě má, jinak se ohlásí.

Zmizí-li z jedné hlavní složky víc než čtvrtina souborů (nejméně 20), nic se do verzí nepřesune a program se zeptá: „Smazali jste je schválně?“ Nové a změněné se mezitím zálohují dál.

## Názvy, které cíl neumí
exFAT a NTFS neumí `" * : < > ? \ |`, mezeru a tečku na konci ani jména jako `CON` a nerozlišují velikost písmen. Zapisuje se vratně přímo do názvu, jako v adresách webu: `a:b` → `a%3Ab`. Dva názvy, které by splynuly, dostanou stálou příponu `%~` a otisk jména. Skutečné jméno se tak pozná i bez seznamu.

## Co se člověk dozví
- Stav se počítá od posledního **úplného** běhu, ne od posledního zapojení disku. Stavy: první záloha ještě není celá · v pořádku, kdy · neúplná, co chybí · 14 dní nic.
- Seznam toho, co se nezálohovalo, a proč.
- Plný disk: záloha se zastaví, řekne, kolik chybí, a nabídne otevřít „Starší verze“. Sama nemaže nic.
- Vysunutí počká, než záloha dopíše rozdělanou dávku (nejvýš minutu), a řekne, že není celá.
- Disk FAT32 odmítne: soubor nad 4 GB na něj neuloží.
- Disk jen pro čtení, třeba po nesprávném odebrání z Windows: řekne „Zapojte ho do Windows a bezpečně odeberte“. Nic nevynucuje.

## Obnova
Tlačítko v Nastavení: vybrat zálohu, i z jiného počítače, a vrátit vše nebo některé složky. Jde i z disku jen pro čtení. Každý soubor se ověří součtem. Obnova nikdy nepřepíše jiný soubor, který už v počítači je: takový dostane vedle sebe kopii s označením. Přerušená obnova pokračuje. Na konci „Obnoveno X z Y, tyto ne“.
Jeden soubor: „Otevřít zálohu“ ukáže složku v Souborech.

## Kdy
Disk s naší zálohou se smí připojit sám, jediná výjimka z pravidla o připojování. Zálohuje se po zapojení a pak jednou denně, s nízkou prioritou, ne na baterii pod 20 %. Po 14 dnech bez úplné zálohy jedno oznámení.

## Co se zálohuje
Dokumenty, Obrázky, Hudba, Videa, Plocha, Stažené a složky, které člověk přidá. Je-li některá z nich odkaz, jde se za ním. Skryté soubory a odkazy uvnitř ne, a program to řekne.

## Ne v první verzi
Profil Firefoxu (databáze se za běhu rozejde a hesla by ležela na nešifrovaném disku), pošta, cloud, šifrování, hledání ve verzích, nabídka při prvním spuštění, převzetí cizí zálohy.

## Čím
Jádro v Rustu `platform/zalohy/jadro`, bez Qt a bez kódu Souborů: jejich kopírování čeká na odpovědi člověka, data při něm neprojdou programem a nahrazené dává do koše. Program `vyvoj-zalohy` bez okna spouští shell (`shell/src/zalohy.cpp`), píše průběh a výsledek jako řádky JSON a skončí, když se mu zavře vstup. Nastavení a Soubory se shellu ptají přes sběrnici (`/Zalohy`).

Každý disk má vlastní číslo zálohy, i když patří jednomu počítači. Seznam v počítači se podle něj jmenuje a dva disky se nespletou.

## Zkoušky, bez kterých to nesmí ven
Po každé: zákon výše a obnova do prázdna souhlasí podle součtů.
1. Zabít po každém jednotlivém kroku a obnovit bez dalšího běhu.
2. Prázdný domov, chybějící kořen, nečitelná složka: nic se nepřesune.
3. Dva počítače stejného jména.
4. Změna se stejnou velikostí a časem, posun hodin o rok.
5. Převrácený bajt v „Aktuální“ se najde a opraví.
6. Smazaný a useknutý seznam, názvy `a:b` a `Foto`/`foto`.
7. Plný disk uprostřed, přejmenování velké složky.
8. Obnova z disku jen pro čtení po přerušeném běhu.

Omezení exFAT se ve zkouškách jen napodobí, testovací Linux ho neumí. **Skutečný exFAT, NTFS a vytažení USB ověří až fyzický počítač. Do té doby se zálohy nesmí vydávat za hotové.**

## Proč ne první podoba
Nový počítač by starou zálohu pochopil jako „vše smazáno“. Nečitelná složka by vypadala jako smazaná. Lhůta se počítala od zapojení disku, takže denně neúspěšná záloha by mlčela. Vytažení ve špatnou chvíli by schovalo soubor před obnovou. Poškození by nikdo nezjistil.
