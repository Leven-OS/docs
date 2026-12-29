# 1. Design system

Values live only in [tokens.json](tokens.json). Here are the rules for using them. Sample sheet to look through: [sample-sheet.html](sample-sheet.html).
Approved look: [hloubka-2](../navrhy/2026-12-24-hloubka-2/) (approved 24. 12. 2026, older designs no longer apply).
Check, sample sheet and conversion to code (`vzhled/Tokeny.qml`): `node docs/specification/tokens.mjs`.

## Principles

1. **One deep hue in many tones.** Dark translucent layers with the blurred wallpaper shining through. No gradients, glossy edges or 3D on controls. Only a whole window or layer has a shadow.
   **Edge-to-edge strips instead of cards:** a section heading, table header, search and menu footer sit in a darker strip (`pruh`). Selection in the left sidebar and in a list also runs edge to edge. Cards remain in Settings, on notifications and on tiles. There are no strips in Quick settings.
   **Green means selected, on, open, or the primary button.** The light `akcent` additionally only for values in charts, letters in the menu and the slider fill.
   **A field** is darker than its surroundings at rest, and while typing the whole of it lights up by about 10 %. No line at the bottom. It gets a border only on error.
2. **One main thing on the surface.** The accent belongs to it. When two things shout, one is wrong.
3. **Spacing instead of borders and lines.** A card holds related rows together.
4. **Text says what will happen.** "Save changes", not "OK".
5. **Motion explains** where a thing came from and where it went. It never holds anyone up.

## Corner radius

One for everything: 8 px (`vse`). Window, card, button, field, switch and its knob, color swatch, a person's picture. A person can change it in Settings, again everywhere at once.

**When a corner is not rounded:** a side that touches the edge of the screen, the panel or another window.

## Two modes: with gaps and without gaps

A choice in Settings, the default is with gaps. It applies to windows and the bottom panel. Whatever floats above them for a moment has a gap in both modes.

| | With gaps | Without gaps |
|---|---|---|
| Bottom panel | 8 px from the edges, rounded | full width at the edge, no corners |
| Maximized window, windows side by side | 8 px from the edges, from the panel and from each other, rounded | flush with the edges, the panel and each other, no corners |
| Menu, side panel, quick settings, notifications | 8 px from the edges and the panel | the same, 8 px and rounded |
| Floating window, full screen | no change | no change |

A click in the very corner or at the very edge of the screen hits the panel button in both modes.

The corners of the whole window are rounded by our window decoration, for third-party apps too. Apps with their own title bar (GNOME) keep theirs.

## Spacing and sizes

- Base 4 px: 4, 8, 12, 16, 24, 32, 48. No other value may appear.
- Inside an element 8 to 12, between related items 4 to 8, between groups 16 to 24.
- Click target at least 32×32, normally 36 to 44. The WCAG 2.2 standard asks for 24, we go higher because of a less steady hand. Touch: 44.
- The panel has one uniform background (`panel`). Height 52 px, adjustable 40 to 64. Buttons span its full height. The active app has the `aktivni` background and an accent line at the bottom across the whole button, a running one a short line. The button of an open layer (menu, calendar, quick settings) is green.
- **The dock** is the same panel shortened to the width of its content, centered and always with an 8 px offset. The menu and quick settings stay aligned to its edges.

## Type

The default is Sora for everything, Noto Sans as a fallback for languages it lacks. There are three weights: 200 for the large clock, 400 for text, 500 for emphasis. Nothing bolder is used. Others can be picked in Settings, Appearance: Onest, Inter, Google Sans, Instrument Sans, Red Hat Display, Albert Sans. The choice applies immediately in the whole desktop environment, in window decorations and in third-party apps. The list is in `tokens.json` (`pisma`), the files are produced by `nastroje/pisma.py`. All are under the OFL licence, the names Google and Google Sans are trademarks and must not appear in the system's name or promotion. Digits in clocks and lists have equal width.

| Token | Size/line | Use |
|---|---|---|
| `male` | 13/17 | date, file size. The smallest text allowed |
| `text` | 14/19 | everything ordinary |
| `duraz` | 14/19, medium | row name, selected item |
| `tlacitko` | 14/19, medium | button label |
| `nadpis` | 18/24, medium | status in the main card, a question |
| `titul` | 38/46 | the name of the thing a whole page is about (an app in the Store) |
| `velky` | 28/36 | page heading |
| `displej` | 64/62, thin | clock |

- The user chooses a font size of 100, 115, 130 or 150 %. Line height grows with it, nothing gets clipped.
- The welcome wizard asks about the size on its very first screen. For the target group this matters more than color.
- No all-caps labels. Medium weight only for the name of a thing or the main action.

## Colors

- Two themes, the same roles. Code uses the role (`text2`), never a color.
- `plochaHorni` = window content, menu and side panel, dark and translucent (`plochaDolni` has the same value, there is no gradient). `pruh` = the darker full-width strip. `bokPlocha` = the lighter left sidebar of a window. `karta`, `tlacitko` = two more steps. `snizene` and `poleAktivni` = a field at rest and while typing. `zvednute` = a dropdown menu and a question above a window.
- `vypln` = primary button, `vybrano` = selected thing, `zapnuto` = switch that is on. `akcent` = only keyboard focus and slider fill.
- Default theme: dark, on a light wallpaper. The approved design rests on this contrast.
- There are six colors: green (default), blue, purple, pink, orange, gray. Each changes surfaces, accent and wallpaper at once. They are computed from green: the hue is rotated and the brightness evened out, so legibility stays the same and the check tests all of them. Meaning (error, warning, close) does not change.
- **A custom wallpaper brings its own colors.** The dominant hue is found in the picture and the nearest of eighteen precomputed sets is chosen, gray for a colorless picture. Window surfaces carry its hue in a muted way, the selected thing stays saturated. Another color can be chosen by hand at any time.
- **Overlapping windows must not blend together.** Every window has a 1 px line a bit lighter than its surface. The window being worked with has a stronger shadow and a light left sidebar, the others a darkened sidebar. Menu, side panel and notifications (`vrstva`) are one step lighter than windows and have an `okraj` line. This applies only to windows and layers, elements inside stay borderless.
- **What can be changed** (limits in `tokens.json`, section `nastavitelne`): transparency 0 to 100 (50 = design), blur 0 to 15, corner radius 0 to 16. As soon as text over the worst wallpaper would fall below the standard, Settings warns about it but does not forbid it.
- Error, warning and success always also have a word or a symbol. Color alone is not enough.

**Legibility is measured, not guessed.** A script computes the worst case: a pure white wallpaper under the surface, then a pure black one, plus hover, selection and press. Limits: text over the wallpaper 4.5 (WCAG AA standard), text in a window 7, secondary text 4.5, edge of an input field 3.

## Depth

| Level | What | Shadow |
|---|---|---|
| 0 | desktop, wallpaper | none |
| 1 | inactive window, card | `stin1` |
| 2 | panel, menu, widget, notification | `stin2` |
| 3 | active window, dialog, dragged thing | `stin3` |

Blur in KWin is strength 13 of 15, saturation 1.7. In KWin 6.6 the blur strength and saturation are set once for all windows, so they cannot differ per surface. When the graphics cannot handle blur or the user turns it off, `plocha` is replaced by the opaque `podklad` and nothing else changes.

## Where color is allowed

Window surfaces, strips and cards are almost neutral (only a tint of the hue). The system color is on a switch that is on, the primary button, a selected card or row and a marked file. An element that only says where a person is or how they are viewing (`tise` in `Tlacitko`: sidebar, symbol buttons, segmented switching, editor tabs) is just lighter. A status card has only its symbol colored. The colored wallpaper is carried by the panel, not by a window.

## Motion

| Token | ms | Use |
|---|---|---|
| `ihned` | 80 | hover, press |
| `male` | 140 | switch, closing anything |
| `stredni` | 200 | notifications, small shifts |
| `velke` | 240 | opening the menu, quick settings and side panel |

- Menu and quick settings **grow out from the edge where their button is** (at most 180 px, `vyjeti`). The content travels with them, nothing scales down, text stays sharp. `Plocha` can do this (`otevrena`, `zprava`).
- The side panel slides in whole from the screen edge without fading, like the Windows notification pane (`Area.travel`, `Area.fades`).
- A window opens growing from 94 % while fading in (200 ms) and closes the same way backwards (140 ms). The shell's own surfaces are left out, they animate themselves. KWin script effects only take named curves, so these use cubic out and in instead of the token curves.
- Switching desktops slides only the windows; wallpaper, icons and widgets are the same on every desktop and stay.
- The overview spreads in 240 ms and gathers in 200 ms on the move curve. KWin effects cannot read `Tokens`, the build takes the durations from `design/motion.cmake`, generated from the tokens.
- A window **glides** to its new place in 240 ms: maximizing, snapping to an edge, layouts. A KWin effect does this (`shell/kwin/pohyb`), because the original one was broken by our gaps. What a person drags with the mouse is under their hand at once.
- Small things appear with a 12 px shift and a fade (`design/components/Appear.qml`: context menus, title bar layout menu, panel tooltips and previews, shutdown question). Closing is always shorter than opening.
- A shape that changes (the island) moves all its edges and corners together: 240 ms entrance curve when growing, 200 ms move curve when shrinking; old content leaves at once, new content fades in after 80 ms.
- A minimized window flies to its icon in the panel (the panel tells KWin where each icon is).
- An animation can be interrupted at any time and controls do not wait for it. Typing into search works at once, not only after the menu has opened.
- Nothing uses springs or bounce. Nothing moves by itself.
- **Reduce motion:** our elements only fade in 80 ms, the shift disappears. Windows of all programs move instantly.
- The surroundings of an open menu are not darkened. It was tried, the content under it just turns gray. The layer is separated by a lighter surface and a brighter edge.

## Icons

- **Symbols** of things (Wi-Fi, sound, folder) are filled shapes, commands and arrows a 1.6 px stroke. Grid 24, one text color.
- **Our icon set** (`vzhled/ikony`, source `nastroje/ikony/ikony.js`): tiles with a corner radius of 8/48 and a real object inside, light from above, no text except PDF. It covers our apps, folders and common file types. The shell sets it for the whole desktop environment until the person picks another. Whatever is not in it is supplied by Papirus or Breeze.
- **Third-party apps** keep their own icon. We do not force them into tiles: Firefox must look like Firefox.
- Every icon without a label has a tooltip with its name and a name for the screen reader.

## States every element must have

Rest, hover, press, selected, keyboard focus, disabled (with an explanation why), loading (only after 300 ms), error. Without them an element is not finished.
Focus: a 2 px accent line, offset 2 px, only during keyboard operation.

## Tone of texts

Polite address (formal "you" in Czech). Short sentences. No "Oops", no exclamation marks, no English abbreviation unless the person knows it from the box (Wi-Fi, USB, Bluetooth are fine).

| No | Yes |
|---|---|
| Chyba připojení (kód 7) (Connection error (code 7)) | Heslo k Wi-Fi nesouhlasí. Zkuste ho napsat znovu. (The Wi-Fi password doesn't match. Try typing it again.) |
| Operace selhala (Operation failed) | Soubor se nepodařilo zkopírovat, na disku není místo. (The file could not be copied, there is no space on the disk.) |
| Mount / Unmount | Bezpečně odebrat (Safely remove) |
| Restartovat sezení (Restart session) | Odhlásit se (Sign out) |

## Shared library

All elements exist once, in `vzhled/komponenty/` (QML module `Vzhled`). It is used by Settings, every app of ours, the panel, the menu and the lock screen. **A change to an element here shows up everywhere.** An app does not write its own button, dialog, scrollbar or message; what is missing gets added to the library. A file put into the `komponenty` folder is added automatically. The texts of the elements have their own translation `vzhled/preklady/vzhled_cs.ts`. An element's name must not clash with a name in any app.

| For what | Elements |
|---|---|
| Window and page | `OknoAplikace` (property `bok` = left sidebar), `StrankaKaret`, `PolozkaBoku`, `ListaNastroju`, `StavovyRadek`, `Posun` |
| Cards and rows | `Skupina`, `StavovaKarta`, `DlazdiceStavu`, `RadekKarty`, `RadekPrepinace`, `RadekPosuvniku`, `RadekVyberu`, `RadekPole`, `RadekUdaje`, `Volba` |
| Controls | `Tlacitko`, `NapisTlacitko`, `ZnakTlacitko`, `Prepinac`, `Prepinani`, `Posuvnik`, `Pole`, `PoleHesla`, `VyberSeznam`, `Nabidka` |
| Questions and messages | `DeskaOtazky` (backdrop), `Dialog`, `Formular`, `Zprava`, `Hlaseni`, `Vysvetleni` |
| Drawing | `Plocha`, `Znak`, `Ikona`, `Napis`, `Podobenka`, `Vyrez` |

The left sidebar runs the full height of the window. The title bar above it is drawn by the window decoration, which therefore takes the widths from `bokOken` in `tokens.json`.
