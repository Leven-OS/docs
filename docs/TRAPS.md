# Recurring traps in KWin, QML and D-Bus

- Tlačítka z KDecoration už mají vlastní akce, před připojením naší je odpojit (`decoration/decoration.cpp`).
- Běžící ukázku majitele nepřestavovat pod rukama: zkoušet s `BUILD=~/build-trial`.
- `wsl … -- příkaz` jde znovu přes shell: rozbalí `$X` a svislítko i v uvozovkách spustí jako další příkaz. Cokoli s `$`, `|` nebo `;` dát do skriptu.
- Balíčky stavět jen přes `tools/packages/build.sh`, nikdy `dpkg-buildpackage` ve složce projektu.
- Technický název nesmí končit na `.desktop`, přestanou fungovat zkratky.
- Repeater nad polem z JS se při změně staví znovu a klik se ztratí: dát mu počet a údaje číst podle `index`.
- `HoverHandler` patří na předka klikacích prvků. Vedle nich o myši neví a okno se pod ní zavře.
- ListView přepisuje řádkům `x`, odsazený prvek patří do obalového Itemu.
- V KWin skriptu je `workspace.cursorPos` živý odkaz, polohu si zkopírovat.
- `visible: opacity > 0` u ovládání, které se ukáže pohybem myši, ztratí rychlý klik. Psát `visible: ukazane || opacity > 0`.
- Stín pod průsvitnou plochou ji ztmaví, musí být uvnitř vyříznutý.
- `kdeglobals` zapsat celé najednou a teprve pak poslat zprávy, jinak si programy KDE nechají starou verzi.
- Okno v QML zakládat přes `Instantiator`. `Loader`, který sám není v okně, ho nechá skryté bez jediné chyby.
- Do odpovědi pro D-Bus nikdy prázdnou `QVariant`, libdbus shell ukončí.
- QML soubor v shellu nesmí mít jméno, které už je ve `design/components/`: založí se ten společný.
