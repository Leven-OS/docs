# Hodiny

Budík, minutka a stopky. Návrh z 24. 12. 2026, prošel oponenturou, nálezy jsou zapracované.

## Co člověk uvidí
Jedno okno, nahoře tři části: **Budíky**, **Minutka**, **Stopky**. Stejné prvky jako jinde, žádné kreslené ciferníky.
- **Budíky:** seznam, u každého čas, opakování a přepínač. Opakování: jednou, pracovní dny, každý den. Pod zapnutým budíkem věta „Zazvoní za 7 hodin 20 minut“.
- **Minutka:** hotové volby 1, 5, 10, 15 a 30 minut a vlastní čas. Zbytek času velkým tenkým písmem, pauza a zrušení.
- **Stopky:** spustit, zastavit, vynulovat.

Vypuštěno z první verze: mezičasy, názvy budíků, libovolné kombinace dnů, probuzení uspaného počítače (potřebuje oprávnění systému).

## Zvonění
- Zvoní i se **zavřenou aplikací**. Hlídá to shell, ne okno.
- **Vlastní okénko nad vším**, ne oznámení. Oznámení jde zavřít, umlčet pro celou aplikaci nebo ho zakryje boční panel, a zvuk by hrál dál.
- V okénku je čas a dvě tlačítka: „Vypnout“ a „Odložit o 10 minut“. Křížek nemá. Nerušit ho nezastaví.
- **Zamčená obrazovka** ukáže stejná dvě tlačítka bez hesla.
- Zvuk se opakuje nejdéle 10 minut, potom zůstane oznámení „Zmeškaný budík“. Když se zvuk nepodaří spustit, okénko se ukáže i tak.
- Budík a minutka ve stejnou chvíli: jeden zvuk, v okénku obojí.
- Opozdí-li se zvonění nejvýš o 2 minuty, zazvoní. Později se jen ohlásí jako zmeškané.

## Aby budík nezaspal s počítačem
- Běžící minutka a budík do 12 hodin **zabrání samočinnému uspání**, obrazovka zhasnout smí. Z baterie jen minutka, u budíku se to řekne.
- Zavřené víko, ruční uspání ani vypnutí nezastavíme. U budíků proto stojí věta „Počítač musí zůstat zapnutý a otevřený“.
- Když je zvuk ztlumený, řekne to aplikace u zapnutého budíku. Hlasitost sama nemění.

## Jak to bude postavené
- **Dva soubory, každý má jednoho zapisovatele.** `budiky.json` píše jen aplikace (budíky, minutka), `zvoneni.json` jen shell (odloženo, odzvoněno, právě zvoní). Jednorázový budík vypne aplikace podle stavu od shellu.
- „Právě zvoní“ se ukládá s číslem budíku a termínem. Po pádu shellu se zvonění obnoví, ale už odbyté se nezopakuje.
- Minutka má čas konce v UTC, ne odpočet. Budík se počítá z místního času. Čas 2:30 při podzimní změně zazvoní jednou, při jarní v nejbližší platný čas.
- Posun hodin zpět nesmí další zvonění potlačit.
- Výpočet dalšího zvonění je čistá funkce s testy na všechno výše.
- Shell porovnává skutečný čas jednou za minutu a poslední minutu přesně. Bez budíku a minutky nedělá nic.

## Neověřeno a otevřené
- Po třech pádech shellu nastoupí běžná Plasma a ta naše budíky nezná.
- Zabránění uspání proti skutečnému PowerDevilu, v testovacím Linuxu není.
- Zvuk: `alarm-clock-elapsed` je v sadě ocean i freedesktop, přehraje ho `pw-play`. Licenci sady ověřit před vydáním.
