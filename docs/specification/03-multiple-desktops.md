# 3. Working across multiple environments

I read "multiple environments" in five ways. I address all of them, because each changes something in the foundations:
several virtual desktops, several monitors, our desktop next to another one, several people on one computer and several devices.

## 3.1 Several virtual desktops

**Decision: the default is one virtual desktop, more are created only when the person wants them.**

- Someone who does not know virtual desktops must not get lost in them. While there is only one, nothing is shown on the panel.
- Adding: Super+Tab and "Add desktop", or dragging a window to the edge of the overview. Switching: overview, Ctrl+Alt+arrows, three fingers on the touchpad.
- From two desktops on there is a small switcher on the panel. The desktops are in one row, the end does not wrap to the beginning.
- The panel shows **windows from all desktops**. A click on an app on another desktop switches there. Reason: the most common panic is "my window disappeared".
- A removed desktop hands its windows to the neighbor, it closes nothing.
- Desktops can be named (Work, Home) and remember their name and order. They have their own wallpaper only as an option (P3).
- Shortcuts and widgets are the same on all desktops.
- **We do not use Plasma Activities and we hide them.** They do almost the same as virtual desktops and a Plasma developer himself described their future as unclear [1].

### Restore after sign-in

- Promise to the user: "The same apps will open." Not: "Every window will be in its place."
- The app itself must support the new protocol and Plasma 6.7 extended it more than our 6.6 [2]. So we do not promise position. The prototype will find out what works.
- Default state: start clean. Restore is an option.

## 3.2 Several monitors

| Question | Decision |
|---|---|
| Panel | on all monitors. Menu, status and clock everywhere, notifications only on the primary |
| Apps in the panel | only windows from that monitor, pinned ones everywhere. Option: all windows everywhere |
| Menu and search | opens where the pointer is |
| Virtual desktops | only the primary monitor switches, the others stay. Plasma 6.6 can do this [3]. Separate desktops for each monitor only arrive in 6.7, we do not offer them |
| New monitor | extends the desktop. A projector recognized as a TV asks: Extend, Mirror, Second only |
| Disconnecting | windows move to the remaining monitor and return after reconnecting |
| Scaling | each monitor its own: 100, 125, 150, 175, 200 %. Default according to pixel density |
| Different refresh rates | each its own, nothing adapts to the slower one |

- The arrangement is remembered per specific set of monitors: home, work, laptop only.
- A monitor is recognized by the data it reports, not by the connector. Two identical ones without a serial number are told apart by the connector.
- A bad setting reverts after 15 s. When no monitor shows a picture, Super+P steps through the modes blindly.
- Mandatory test: 2560×1440/165 Hz at 100 % and 1920×1080/60 Hz at 125 %, dragging a window between them, disconnecting while running, sleep and wake, starting with the primary one switched off. Cosmic-notch also had the missing panel after connecting a monitor.

## 3.3 Our desktop next to another one

**Decision: installation never replaces anything. The sign-in screen gains another entry and uninstalling restores the original state.**

- Our environment is a separate session with its own name.
- Files, apps and their data are shared, which is correct.
- **Settings separate:** our panel, desktop, widgets, wallpaper, theme, shortcuts, window rules. Switching to Plasma or Cinnamon must not look broken.
- **Settings shared where separation would confuse:** Wi-Fi and passwords, printers, Bluetooth, language, default apps, keyring.

The catch: KWin, colors and shortcuts read the same files (`kwinrc`, `kdeglobals`, `kglobalshortcutsrc`) as ordinary Plasma. Ways, in order:

1. We supply default values with our own layer in `XDG_CONFIG_DIRS`, as Plasma Mobile does. It does not overwrite the user's files, but their older value takes precedence.
2. A separate settings folder for the environment's processes via `XDG_CONFIG_HOME` in their services. **It must not leak into launched apps**, or they lose their settings. Unverified, the first task of the prototype.
3. If 2 does not work: back up values on entry and restore on sign-out. Fragile on a crash, emergency only.

- We do not support two graphical sessions of the same person at once.
- We target Mint only after Kubuntu, because we need Plasma 6.6. A Mint user gets our system as an OS, not as a package.

## 3.4 Several people on one computer

- Each has their own look, desktop, Shelf and paired devices.
- User switching from the lock and from the menu. The first person's work keeps running, the sound is muted.
- **Guest (P3):** everything is deleted after sign-out and it says so beforehand.
- **Simple mode (P2):** for a person who is afraid of breaking something. Locks the panel and desktop, enlarges the font to 130 %, hides More options. Unlocked with a password. For the owner's mum this is perhaps the most valuable feature of the whole environment.
- Parental controls are not planned.

## 3.5 Several devices

The Shelf and "My devices" via Leven Connect, see [5](05-zima-connect.md). Principles:

- Everything works without a phone too and nothing pushes it on anyone.
- What is sent does not open by itself and does not overwrite the clipboard without the person knowing.
- Syncing the look between computers is not planned. Export and import of settings into one file is (P2).

## Sources

1. [David Edmundson: Activities in Plasma 6.5](https://blog.davidedmundson.co.uk/?p=571)
2. [KDE forum: session restore](https://discuss.kde.org/t/gridlines-and-window-sessions/50565), [KDE: known issues on Wayland](https://community.kde.org/Plasma/Wayland_Known_Significant_Issues)
3. [KDE: desktops only on the primary monitor](https://blogs.kde.org/2025/11/08/this-week-in-plasma-virtual-desktops-only-on-the-primary-screen), [desktops for each monitor](https://blogs.kde.org/2026/04/18/this-week-in-plasma-per-screen-virtual-desktops-and-wayland-session-restore/)

Sources read through search results. The Plasma Mobile startup script was read directly.
