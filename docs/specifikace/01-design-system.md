# 1. Design systém

Hodnoty žijí jen v [tokens.json](tokens.json). Tady jsou pravidla, jak je používat. Vzorník k prohlédnutí: [vzornik.html](vzornik.html).
Schválený vzhled: [hloubka-2](../navrhy/2026-12-24-hloubka-2/) (schválen 24. 12. 2026, starší návrhy už neplatí).
Kontrola, vzornik a převod do kódu (`vzhled/Tokeny.qml`): `node docs/specifikace/tokens.mjs`.

## Zásady

1. **Jeden hluboký odstín v mnoha tónech.** Tmavé průsvitné vrstvy, kterými prosvítá rozmazaná tapeta. Žádné přechody, lesklé hrany ani 3D na ovládacích prvcích. Stín má jen celé okno nebo vrstva.
   **Pásy od kraje ke kraji místo karet:** nadpis části, hlavička tabulky, hledání a patička menu leží v tmavším pásu (`pruh`). Výběr v levém pruhu a v seznamu jde také od kraje ke kraji. Karty zůstávají v Nastavení, u oznámení a u dlaždic. V rychlém nastavení pásy nejsou.
   **Zelená znamená vybráno, zapnuto, otevřeno nebo hlavní tlačítko.** Světlý `akcent` navíc jen hodnoty v grafech, písmena v menu a výplň posuvníku.
   **Pole** je v klidu tmavší než okolí, při psaní se celé rozsvítí asi o 10 %. Žádná linka dole. Rámeček dostane jen při chybě.
2. **Jedna hlavní věc na ploše.** Akcent patří jí. Když křičí dvě věci, jedna je špatně.
3. **Mezery místo rámečků a čar.** Související řádky drží pohromadě karta.
4. **Text říká, co se stane.** „Uložit změny“, ne „OK“.
5. **Pohyb vysvětluje**, odkud věc přišla a kam zmizela. Nikdy nezdržuje.

## Zaoblení

Jedno pro všechno: 8 px (`vse`). Okno, karta, tlačítko, pole, přepínač i jeho knoflík, vzorek barvy, obrázek člověka. Člověk ho může v Nastavení změnit, zase všude najednou.

**Kdy se roh nezaobluje:** strana, která se dotýká okraje obrazovky, panelu nebo jiného okna.

## Dva režimy: s mezerami a bez mezer

Volba v Nastavení, výchozí je s mezerami. Platí pro okna a spodní panel. Co se nad nimi na chvíli vznáší, má mezeru v obou režimech.

| | S mezerami | Bez mezer |
|---|---|---|
| Spodní panel | 8 px od krajů, zaoblený | přes celou šířku u kraje, bez rohů |
| Zvětšené okno, okna vedle sebe | 8 px od krajů, od panelu i mezi sebou, zaoblená | navazují na kraje, panel i sebe, bez rohů |
| Menu, boční panel, rychlé nastavení, oznámení | 8 px od krajů a panelu | stejně, 8 px a zaoblené |
| Volné okno, celá obrazovka | beze změny | beze změny |

Klik v samém rohu nebo na úplném kraji obrazovky trefí tlačítko panelu v obou režimech.

Rohy celého okna zaobluje náš rám, i u cizích aplikací. Aplikace s vlastní lištou (GNOME) si ji nechávají.

## Mezery a velikosti

- Základ 4 px: 4, 8, 12, 16, 24, 32, 48. Jiná hodnota nesmí vzniknout.
- Uvnitř prvku 8 až 12, mezi příbuznými 4 až 8, mezi skupinami 16 až 24.
- Klikací cíl nejméně 32×32, běžně 36 až 44. Norma WCAG 2.2 žádá 24, my jdeme výš kvůli méně jisté ruce. Dotyk: 44.
- Panel má jeden jednolitý podklad (`panel`). Výška 52 px, jde nastavit 40 až 64. Tlačítka jdou přes celou jeho výšku. Aktivní aplikace má podklad `aktivni` a dole čárku v akcentu přes celé tlačítko, běžící krátkou. Tlačítko otevřené vrstvy (menu, kalendář, rychlé nastavení) je zelené.
- **Dok** je tentýž panel zkrácený na šířku obsahu, uprostřed a vždy s odstupem 8 px. Menu a rychlé nastavení se drží jeho krajů.

## Písmo

Výchozí je Sora na všechno, Noto Sans jako záloha pro jazyky, které nemá. Řezy jsou tři: 200 na velké hodiny, 400 na text, 500 na důraz. Tučnější se nepoužívá. V Nastavení, Vzhled jde vybrat jiné: Onest, Inter, Google Sans, Instrument Sans, Red Hat Display, Albert Sans. Volba platí hned v celém prostředí, v rámech oken i v cizích aplikacích. Seznam je v `tokens.json` (`pisma`), soubory vyrábí `nastroje/pisma.py`. Všechna jsou pod licencí OFL, názvy Google a Google Sans jsou ochranné známky a nesmí se objevit v názvu ani propagaci systému. Číslice v hodinách a seznamech mají stejnou šířku.

| Token | Velikost/řádek | Použití |
|---|---|---|
| `male` | 13/17 | datum, velikost souboru. Nejmenší povolený text |
| `text` | 14/19 | vše běžné |
| `duraz` | 14/19, střední | název řádku, vybraná položka |
| `tlacitko` | 14/19, střední | nápis v tlačítku |
| `nadpis` | 18/24, střední | stav v hlavní kartě, otázka |
| `titul` | 38/46 | jméno věci, o které je celá stránka (aplikace v Obchodě) |
| `velky` | 28/36 | nadpis stránky |
| `displej` | 64/62, tenké | hodiny |

- Uživatel volí velikost písma 100, 115, 130 nebo 150 %. Výška řádků roste s ním, nic se neřeže.
- Úvodní průvodce se na velikost ptá hned první obrazovkou. Pro cílovou skupinu je to důležitější než barva.
- Žádné nápisy kapitálkami. Střední řez jen pro název věci nebo hlavní akci.

## Barvy

- Dva motivy, stejné role. V kódu se používá role (`text2`), nikdy barva.
- `plochaHorni` = obsah okna, menu a boční panel, tmavá a průsvitná (`plochaDolni` má stejnou hodnotu, přechod není). `pruh` = tmavší pás přes celou šířku. `bokPlocha` = světlejší levý pruh okna. `karta`, `tlacitko` = další dva stupně. `snizene` a `poleAktivni` = pole v klidu a při psaní. `zvednute` = nabídka a otázka nad oknem.
- `vypln` = hlavní tlačítko, `vybrano` = vybraná věc, `zapnuto` = zapnutý přepínač. `akcent` = jen fokus z klávesnice a výplň posuvníku.
- Výchozí motiv: tmavý, na světlé tapetě. Schválený návrh stojí na tomhle kontrastu.
- Barev je šest: zelená (výchozí), modrá, fialová, růžová, oranžová, šedá. Každá mění plochy, akcent i tapetu najednou. Počítají se ze zelené: otočí se odstín a dorovná jas, takže čitelnost zůstává stejná a kontrola zkouší všechny. Význam (chyba, pozor, zavřít) se nemění.
- **Vlastní tapeta si přinese barvy.** Z obrázku se najde převládající odstín a vybere se nejbližší z osmnácti předpočítaných sad, u bezbarvého obrázku šedá. Plochy oken mají její odstín tlumeně, sytá zůstává vybraná věc. Jinou barvu jde kdykoli zvolit rukou.
- **Okna přes sebe se nesmějí slít.** Každé okno má linku 1 px o něco světlejší než jeho plocha. Okno, se kterým se pracuje, má silnější stín a světlý levý pruh, ostatní pruh ztmavený. Menu, boční panel a oznámení (`vrstva`) jsou o stupeň světlejší než okna a mají linku `okraj`. Platí jen pro okna a vrstvy, prvky uvnitř zůstávají bez rámečků.
- **Co jde měnit** (meze v `tokens.json`, část `nastavitelne`): průhlednost 0 až 100 (50 = návrh), rozmazání 0 až 15, zaoblení 0 až 16. Jakmile by text nad nejhorší tapetou klesl pod normu, Nastavení na to upozorní, ale nezakáže to.
- Chyba, varování a úspěch mají vždy i slovo nebo znak. Barva sama nestačí.

**Čitelnost je měřená, ne odhadnutá.** Skript počítá nejhorší případ: pod plochou úplně bílá, pak úplně černá tapeta, k tomu najetí, výběr a stisk. Hranice: text nad tapetou 4,5 (norma WCAG AA), text v okně 7, vedlejší text 4,5, okraj ovládacího pole 3.

## Hloubka

| Úroveň | Co | Stín |
|---|---|---|
| 0 | plocha, tapeta | žádný |
| 1 | neaktivní okno, karta | `stin1` |
| 2 | panel, menu, widget, oznámení | `stin2` |
| 3 | aktivní okno, dialog, tažená věc | `stin3` |

Rozmazání v KWin síla 13 z 15, sytost 1,7. V KWin 6.6 se síla rozmazání i sytost nastavují jednou pro všechna okna, takže nemůžou být pro každou plochu jiné. Když grafika rozmazání nezvládá nebo ho uživatel vypne, `plocha` se nahradí krytým `podklad` a nic jiného se nemění.

## Kde smí být barva

Plochy oken, pruhy a karty jsou skoro neutrální (jen nádech odstínu). Systémovou barvu má zapnutý přepínač, hlavní tlačítko, zvolená karta nebo řádek a označený soubor. Prvek, který jen říká, kde člověk je nebo jak se dívá (`tise` v `Tlacitko`: postranní pruh, tlačítka se znakem, přepínání vedle sebe, karty editoru), je jen světlejší. Stavová karta má barevný jen znak. Barevnou tapetu nese panel, okno ne.

## Pohyb

| Token | ms | Použití |
|---|---|---|
| `ihned` | 80 | najetí, stisk |
| `male` | 140 | přepínač, zavření čehokoli |
| `stredni` | 200 | oznámení, drobné posuny |
| `velke` | 240 | otevření menu, rychlého nastavení a bočního panelu |

- Menu, rychlé nastavení a boční panel **vyrostou od kraje, u kterého mají tlačítko** (nejvýš 180 px, `vyjeti`). Obsah jede s nimi, nic se nezmenšuje, písmo zůstává ostré. Umí to `Plocha` (`otevrena`, `zprava`).
- Okno na nové místo **dojede** za 220 ms: zvětšení, přichycení ke kraji, rozvržení. Dělá to efekt v KWin (`shell/kwin/pohyb`), protože ten původní naše mezery rušily. Co člověk táhne myší, je pod rukou hned.
- Drobné věci se objevují s posunem 12 px a prolnutím. Zavírání je vždy kratší než otevírání.
- Animaci jde kdykoli přerušit a ovládání na ni nečeká. Psát do hledání jde hned, ne až po otevření menu.
- Nic nepoužívá pružení ani odskok. Nic se nehýbe samo od sebe.
- **Omezit pohyb:** naše prvky jen prolnou za 80 ms, posun zmizí. Okna všech programů se přesouvají hned.
- Okolí otevřeného menu se neztmavuje. Zkoušeno, obsah pod ním jen zašedne. Vrstvu odděluje světlejší plocha a jasnější hrana.

## Ikony

- **Znaky** věcí (Wi-Fi, zvuk, složka) jsou plné tvary, pokyny a šipky tah 1,6 px. Mřížka 24, jedna barva textu.
- **Naše sada ikon** (`vzhled/ikony`, zdroj `nastroje/ikony/ikony.js`): dlaždice se zaoblením 8/48 a uvnitř skutečná věc, světlo shora, bez textu kromě PDF. Pokrývá naše aplikace, složky a běžné druhy souborů. Shell ji nastaví celému prostředí, dokud si člověk nevybere jinou. Co v ní není, dodá Papirus nebo Breeze.
- **Cizí aplikace** si nechávají vlastní ikonu. Nedáváme je do dlaždic násilím: Firefox musí vypadat jako Firefox.
- Každá ikona bez popisku má bublinu s názvem a jméno pro čtečku.

## Stavy, které musí mít každý prvek

Klid, najetí, stisk, vybráno, fokus z klávesnice, zakázáno (s vysvětlením proč), načítá se (až po 300 ms), chyba. Bez nich není prvek hotový.
Fokus: linka 2 px v akcentu, odstup 2 px, jen při ovládání klávesnicí.

## Tón textů

Vykání. Krátké věty. Žádné „Ups“, žádný vykřičník, žádná anglická zkratka, pokud ji člověk nezná z krabice (Wi-Fi, USB, Bluetooth jsou v pořádku).

| Ne | Ano |
|---|---|
| Chyba připojení (kód 7) | Heslo k Wi-Fi nesouhlasí. Zkuste ho napsat znovu. |
| Operace selhala | Soubor se nepodařilo zkopírovat, na disku není místo. |
| Mount / Unmount | Bezpečně odebrat |
| Restartovat sezení | Odhlásit se |

## Společná knihovna

Všechny prvky jsou jednou, v `vzhled/komponenty/` (QML modul `Vzhled`). Používá ji Nastavení, každá naše aplikace, panel, menu i zamčená obrazovka. **Změna prvku tady se projeví všude.** Aplikace si vlastní tlačítko, dialog, posuvnou lištu ani zprávu nepíše; co chybí, doplní se do knihovny. Soubor vložený do složky `komponenty` se přidá sám. Texty prvků mají vlastní překlad `vzhled/preklady/vzhled_cs.ts`. Jméno prvku se nesmí krýt se jménem v žádné aplikaci.

| K čemu | Prvky |
|---|---|
| Okno a stránka | `OknoAplikace` (vlastnost `bok` = levý pruh), `StrankaKaret`, `PolozkaBoku`, `ListaNastroju`, `StavovyRadek`, `Posun` |
| Karty a řádky | `Skupina`, `StavovaKarta`, `DlazdiceStavu`, `RadekKarty`, `RadekPrepinace`, `RadekPosuvniku`, `RadekVyberu`, `RadekPole`, `RadekUdaje`, `Volba` |
| Ovládání | `Tlacitko`, `NapisTlacitko`, `ZnakTlacitko`, `Prepinac`, `Prepinani`, `Posuvnik`, `Pole`, `PoleHesla`, `VyberSeznam`, `Nabidka` |
| Otázky a sdělení | `DeskaOtazky` (podklad), `Dialog`, `Formular`, `Zprava`, `Hlaseni`, `Vysvetleni` |
| Kreslení | `Plocha`, `Znak`, `Ikona`, `Napis`, `Podobenka`, `Vyrez` |

Levý pruh jde přes celou výšku okna. Lištu nad ním kreslí rám oken, šířky proto bere z `bokOken` v `tokens.json`.
