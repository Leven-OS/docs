# 4. Architecture

Base: Plasma 6.6 on Kubuntu 26.04 (variant A from the [survey](../PRUZKUM.md)). Decided by the technical lead on the owner's authority, valid subject to the condition from the prototype below.
The current Plasma is already 6.8. We stay on 6.6, because it has paid maintenance until April 2029 [1]. We will choose the next base with Kubuntu 28.04.

`<ID>` stands for the future technical name. It is in one place, see [7](07-project.md).

## What it is made of

| Part | What it does | Whose | Language |
|---|---|---|---|
| Window manager KWin | windows, monitors, blur, input lock | KDE, unchanged | |
| Shell | panel, menu, desktop, widgets, notifications, quick settings, Shelf | our own program on top of KWin | QML, C++ only where QML is not enough |
| Window decoration | title bar and buttons | our plugin for KWin | C++ |
| Lock | lock screen | our look, sign-in handled by KDE | QML |
| Settings | nine sections | our separate app | QML, C++ |
| Devices | service on top of Leven Connect | ours, a separate process | Rust |
| Network, sound, Bluetooth, printing, power | | NetworkManager, PipeWire, BlueZ, CUPS, PowerDevil | |

### The shell is a separate program (approved by the owner on 23. 12. 2026)

The `shell/` folder is its own program on top of KWin, it does not run inside `plasmashell`. KWin, the window list, app launching and shortcuts still come from KDE. Most of the source QML of the panel and menu could also be used inside `plasmashell`.

- **Benefit:** only what we use is started. A third-party widget will not bring us down. Look and behavior do not depend on Plasma's internals, which change between versions.
- **Price:** we have to wire up notifications, tray icons, the volume indicator and widgets ourselves. Plasma widgets will not run in the panel (we did not want to offer them anyway). We set up crash recovery ourselves.

**Rules**

1. We do not modify KWin or Plasma. We fix a bug upstream. Our own version only temporarily, with the reason written down.
2. As few processes as possible. A new service only when its crash would otherwise take down the panel.
3. The shell never waits for the network, disk or a service. Everything asynchronous, with an empty state.
4. The look reads only tokens. The build creates a QML file from `tokens.json`. A color or number outside it does not pass the check.
5. The shell knows only its own interfaces (`Zarizeni`, `Hledani`, `Okna`), not KDE or Leven Connect directly. Replacing the base then does not touch the look.
6. Third-party Plasma widgets do not run. Inside the panel they could bring it down.

## Crashes and recovery

| What crashes | Consequence | Recovery |
|---|---|---|
| Shell | windows stay | systemd starts it again. Plasma's default limit is 3× in 60 s, then it stays down. We hook safe mode onto that |
| Shell for the third time | | safe mode: default settings and no widgets, the original settings saved aside |
| Devices | My devices disappears | by itself, with a growing pause. After the fifth, an hour's pause |
| Lock | the screen stays locked | KWin holds the lock, a new one is started |
| KWin | black for a moment | KWin comes back, Qt apps may survive (`QT_WAYLAND_RECONNECT`) [2]. For GTK, browsers and older apps we **do not count on it** |

The Shelf, icon positions and settings are saved on change, not on exit.

## Settings and data

- Our settings: one readable file in `~/.config/<ID>/`, containing a version number.
- The shell and the Settings app watch the file and notice a change immediately. Each writes only what it changed itself, so they do not overwrite each other. A damaged file at runtime brings nobody down.
- Blur strength in KWin is shared by the whole system, the shell writes it to `kwinrc`. Turning it off completely applies only to our surfaces.
- Always write to a side file and rename. Back up before moving to a new version, three are kept.
- Damaged file: the backup is taken, then the default state. The original is saved aside and the user gets a message.
- Data (Shelf, notes) in `~/.local/share/<ID>/`, temporary in `~/.cache/<ID>/`. Deleting the cache is always safe.
- KWin values and colors are changed through their own interfaces. For separation from ordinary Plasma see [3.3](03-multiple-desktops.md).

## Third-party apps and a unified look

Complete unity is not possible and we will not promise it.

| Apps | What we arrange | What we do not |
|---|---|---|
| Qt and KDE | colors, font, icons, decoration | their own element shapes. The new Union tool is only a demo in 6.7 and is not in 6.6 [3] |
| GTK 3 | color theme, font, icons | |
| GTK 4 / libadwaita | light and dark, accent, font | they draw their own title bar and shapes |
| Browsers, Electron | light and dark, the option of a system window frame | the inside |
| Flatpak | light and dark and file choosing through portals | |

Icons: our own for our tools and common functions (around 60), otherwise the Papirus set, never Breeze.
Default apps: finished and maintained ones. Files: Dolphin with our settings, browser: Firefox. The exact list comes with the OS.

## Repository structure

```
shell/        panel, menu, desktop, notifications, quick settings
  komponenty/ button, row, surface, switch. The only place with the look
vzhled/       shared base: tokens, elements, font, wallpapers, saved settings, blur and shadow
ram/          window decoration, runs inside KWin
zalohy/       backup without a window, Rust without Qt, started by the shell
sluzby/       system services over D-Bus (UDisks and others), without a look
nastaveni/    Settings app
ramy/         window decorations
zamek/        lock screen
zarizeni/     interface description and a test stand-in for the service
sezeni/       startup, default values, safe mode
tokeny/       tokens.json and conversion to QML
baleni/       deb package, installation with one command
testy/
docs/
```

One repository for the desktop environment. Leven Connect stays separate, because it also lives on Windows and Android.

## What the prototype must confirm

Ordered by what would set us back the most. The first three points are a condition for the whole base.

| # | Question | If not |
|---|---|---|
| 1 | Does our own shell start next to Plasma and leave it in order after sign-out? | back to choosing the base |
| 2 | A frosted surface with blur exactly following a radius of 16, without jagged edges or bleed-through in the corners? | an opaque surface without blur, if it still looks good |
| 3 | Window list, previews, minimizing into the right icon? | back to choosing the base |
| 4 | Separate KWin settings that do not leak into apps? | way 3 in section 3.3 |
| 5 | Our own decoration with a radius of 12 and smooth resizing? | the plain Plasma decoration in our colors |
| 6 | Can the start of a drag be learned from KWin? | the Shelf reacts only above the panel |
| 7 | Which client restores window position in 6.6? | we do not promise it, already decided |
| 8 | Consumption and smoothness within the [budget](06-quality.md)? | remove effects, not features |

### Answers as of 23. 12. 2026 (KWin 6.6.7, test Linux in WSL)

| # | Status |
|---|---|
| 1 | Partly yes. The shell runs on top of KWin with its own settings in a separate folder. Unverified: signing in next to Plasma and returning to it |
| 2 | Yes. The blur under the menu follows the corner radius. Inspected on a screenshot at 100 % scale, not at other scales |
| 3 | Partly yes. Window list, launching, hiding and returning by clicking the icon work. Previews and the animation into the icon are not there yet |
| 5 | Yes. Our own decoration `ram/`: translucent title bar, rounding of the whole window, shadow. Closing and Layouts work on third-party windows and ours |
| 4, 6, 8 | not tried yet. Performance cannot be measured here, the processor computes the graphics |

**Window gaps (tried out).** For tiles KWin's own padding is enough, it comes out the same at the edge and between windows. KWin cannot pad a maximized window, our small script `shell/kwin/mezery.js` does that, which the shell loads into KWin and removes on exit. Without the script a maximized window reaches the edges, nothing breaks.
Dead ends: reserved space at the edges adds up with the tile padding; custom tile positions do not work, KWin keeps neighboring edges joined.
**Layouts (done).** The button in the decoration tells the shell, the shell asks KWin about the window, shows the menu and passes the choice on with a short script `shell/kwin/rozvrzeni.js`. Windows are in real KWin tiles with a shared boundary. When the shell is not running, the button maximizes the window.
**The decoration** is as small as possible for stability, because it runs directly in the window manager: it only paints, only reads settings and does not write to disk.
**Third-party apps.** The shell writes colors into `kdeglobals`, KDE apps recolor at runtime. So for now the decoration, blur and colors are also shared by Plasma of the same user. Separation is question 4.

## Sources

1. [Kubuntu: Bullet-Proof KDE](https://kubuntu.org/news/kubuntu-26-04-1-bullet-proof-kde/), [Kubuntu Discourse](https://discourse.ubuntu.com/t/kubuntu-26-04-1-and-what-bullet-proof-kde-actually-changes/87532)
2. [David Edmundson: apps survive a window manager crash](https://discuss.kde.org/t/qtwayland-6-6-brings-robustness-through-compositor-handoffs/4866), [report 503070](https://bugs.kde.org/show_bug.cgi?id=503070)
3. [Union, summer 2026](https://planet.kde.org/arjen-hiemstra-2026-08-05-union-summer-2026-update/)

Directly verified in the source code of the 6.6 branch: the `plasmashell` service (3 crashes in 60 s), blur, saturation and minimizing in KWin. The rest through search results. What we have already run is in the table above.
