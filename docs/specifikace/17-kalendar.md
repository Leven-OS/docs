# Kalendář

Návrh z 24. 12. 2026, prošel oponenturou, nálezy jsou zapracované. Majitel nechal rozhodnutí na technickém vedoucím. Postaveno 24. 12. 2026, co není ověřené, je ve `STAV.md`.

## Co člověk uvidí
Jedno okno: vlevo malý měsíc a „Nová událost“, vpravo velký měsíc s událostmi v okénkách dnů. Podrobnosti dne se otevřou až po kliknutí, trvalý třetí sloupec není.
- **Pohledy:** Měsíc a Seznam (co mě čeká, po dnech). **Hledání** v názvu, místě a poznámce.
- **Událost:** název, den, celý den nebo od–do, místo, poznámka, opakování a připomenutí.
- **Opakování:** nikdy, den, týden, dva týdny, měsíc, rok, a **opakovat do** (jinak kroužek nejde ukončit bez smazání historie).
- **Rychlé zadání:** klik na den, napsat, Enter. Z „zubař 14:30“ se vezme čas a pod polem je vidět, co vznikne.
- **Narozeniny:** každý rok, celý den.
- **Jeden vlastní kalendář**, další jen z odkazu.
- Svátky jako v bočním panelu. Jmeniny, až bude seznam s jasnou licencí.

## Připomenutí
- Událost s časem: předem zapnuté, hodinu předem. Celodenní: den předem v 18:00 nebo týž den v 9:00, nikdy o půlnoci.
- Hlásí ho shell i se zavřenou aplikací. Oznámení **zůstane viset**, dokud ho člověk neodklikne („Otevřít“, „Za 10 minut“).
- Zmeškaná za posledních 7 dní se po zapnutí ohlásí najednou, i když událost už skončila.
- Nerušit je zdrží, ale jen do začátku události, pak se ukážou.
- V aplikaci stojí „Připomene jen zapnutý počítač“.
- Stav se ukládá podle události, výskytu a připomenutí. Posun hodin se zkouší jako u Hodin.

## Pozvánky a nahrání
Soubor `.ics` se otevře v Kalendáři. Podle čísla události a druhu zprávy se pozná **nová, změněná, zrušená** a **soubor s mnoha událostmi** (počet a jedno tlačítko, vrátit jde jedním krokem). Neznámé časové pásmo se ohlásí. Odpověď organizátorovi dělá Thunderbird.

## Kalendář z odkazu
Doplněno 24. 12. 2026. Google, Outlook, iCloud i školní rozvrh umějí dát odkaz, pod kterým je celý kalendář ke čtení. Nepotřebuje účet ani registraci u Googlu, proto je před CalDAV.
- **Přidat z odkazu** v boku. Okno řekne, kde odkaz najít [1][2][3]. Odkaz `webcal://` z prohlížeče se jen nabídne, bez souhlasu se nepřidá.
- Události mají barevnou tečku svého kalendáře a jsou **jen ke čtení**, okno řekne, kde se mění.
- Připomínání je u nich **vypnuté**: rozvrh by zvonil každou hodinu a telefon už připomíná. Zapne se pro celý kalendář, hodinu předem, celodenní den předem večer.
- Obnovuje se po hodině i se zavřenou aplikací (`vyvoj-kalendar-stahni`, pouští ho shell) a při otevření Kalendáře. Google sám může mít v odkazu změny se zpožděním.
- Při výpadku platí poslední stažená podoba. Varování se ukáže až po dni, u zrušeného odkazu hned.
- Tatáž událost ve víc kalendářích je vidět jednou, platí novější.
- **Odkaz je tajný**, kdo ho má, vidí celý kalendář. Soubory v `kalendar/odkazy/` čte jen jejich majitel, stahuje se jen šifrovaně, do záznamu se adresa nepíše. Odkazy jsou i v záloze na vnějším disku.
- Školní a firemní účty můžou odkaz mít zakázaný správcem.

1. https://support.google.com/calendar/answer/37648
2. https://support.microsoft.com/cs-cz/outlook/share-your-calendar-in-outlook-com
3. https://support.apple.com/cs-cz/guide/iphone/iph7613c4fb/ios

## Jak to bude postavené
- **KCalendarCore** čte a píše iCalendar, počítá opakování a pásma.
- **Uložení:** `~/.local/share/<projekt>/kalendar/`, jeden `.ics` na událost, opakovaná má v témže souboru i své výjimky. Zálohy tuto složku samy neberou: musí být **povinnou položkou zálohy i obnovy** a mít zkoušku.
- **Úprava cizí události** část neznámých údajů zahodí (ověřeno ve zdroji knihovny). Před první úpravou se originál schová. Zapisuje se vlastním bezpečným zápisem, `ICalFormat::save` nechává vedle kopie `.ics~`.
- **Změna zvenku:** před zápisem se porovná, jestli soubor není novější. Stejné číslo dvakrát se sloučí, vadný soubor se jen ohlásí, nikdy nepřepíše.
- **Změna série s výjimkami:** výjimky se přepočítají, jinak by se událost ukázala dvakrát.
- **Shell cizí soubory nečte.** Malý pomocný proces mu připraví přehled nejbližších dnů. Knihovna nemá rejstřík podle data, tisíce událostí by panel zdržely a vadný soubor by ho shodil.
- 29. 2. se v nepřestupném roce slaví 28. 2., „každý měsíc“ od 31. platí poslední den.
- Čas se ukládá se jménem pásma, celodenní bez něj.
- Zapisuje jen aplikace, stav připomenutí jen shell.
- Měsíc se přesune z `shell/qml/Mesic.qml` do společné knihovny prvků, nekopíruje se.

## Odchylky od dřívějších rozhodnutí
- Práce s událostmi bude v C++, protože KCalendarCore je C++. Schválené jádro aplikací je Rust.
- První verze nemá Google ani telefon. Bez nich bude pro toho, kdo má události v telefonu, kalendář prázdný. Napojení na servery (CalDAV) proto má být hned další krok.

## Zkoušky, bez kterých to není hotové
Obnova ze zálohy, 5 000 událostí a poškozené soubory, soubory z Googlu, Outlooku a Thunderbirdu tam a zpět, 2:30 při obou změnách času, změna pásma počítače, přesunutá výjimka, vypnutý počítač přes víkend.
