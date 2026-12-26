# 8. Linux standards

Principle: **the look and controls are ours, underneath is ordinary Linux.** Whatever has a common standard we use unchanged. Thanks to this third-party apps work and we get fixes from KDE, Wayland and the kernel for free.

## What stands on what

| Part of the environment | Standard | What the person gets from it |
|---|---|---|
| Menu, search, pinned apps | Desktop Entry, Desktop Menu [1][2] | every installed app appears by itself |
| Icons | Icon Theme [3] | our set can be swapped, a missing icon is supplied by the app |
| Notifications in the side panel | Desktop Notifications [4] | notifications arrive from all apps |
| Player | MPRIS [5] | controls the browser, Spotify and local music alike |
| Default apps | MIME Applications [6] | apply outside our environment too |
| Start after sign-in | Autostart [7] | one list for all apps |
| Storing settings | XDG Base Directory [8] | backup and transfer in the usual way |
| Background app icons | StatusNotifierItem [9] | Discord, Steam |
| Light and dark theme, accent, contrast | Settings portal [10] | third-party apps adapt by themselves |
| Calendar | iCalendar and CalDAV through a ready-made KDE library | events from a server the person already uses. The prototype chooses the library |
| Windows | Wayland, KWin window manager unchanged | see below |

## Rules

1. Our own format or interface only where there is no standard. It is written down here with a reason. So far: the Shelf and the devices service.
2. A person's data is never only in our format.
3. We report a bug in a third-party part and fix it with its author.
4. An app run elsewhere (GNOME, Plasma, Cinnamon) behaves the same. Nothing requires our environment.
5. Every row of the table has a test with a third-party app, not only with ours.

## Where a standard limits the design

- **Window buttons.** Only an app that asks for it gets our decoration [11]. GNOME apps and some browsers draw their headers themselves and our two buttons will not be in them. Only the order and which buttons they show can be unified. The same layouts menu must therefore also open with Super+Z and a right click on the icon in the panel. **Unverified, a task for the prototype.**
- **Window layouts.** KWin has snapping to halves and quarters and its own tiles. The gap is adjustable, our default value is 0. Older bugs with a zero gap are fixed in 6.2 and 6.6.0 [12][13]. For the report that the gap returned to 4 after a restart, the number of the fixed version is missing [14], so the prototype will test it.
- **Transparency** is drawn by KWin. Third-party apps have their own opaque background and will stay that way.

## Sources

Verified 23. 12. 2026.

1. https://specifications.freedesktop.org/desktop-entry-spec/latest/
2. https://specifications.freedesktop.org/menu-spec/latest/
3. https://specifications.freedesktop.org/icon-theme-spec/latest/
4. https://specifications.freedesktop.org/notification-spec/latest/
5. https://specifications.freedesktop.org/mpris-spec/latest/
6. https://specifications.freedesktop.org/mime-apps-spec/latest/
7. https://specifications.freedesktop.org/autostart-spec/latest/
8. https://specifications.freedesktop.org/basedir-spec/latest/
9. https://www.freedesktop.org/wiki/Specifications/StatusNotifierItem/
10. https://flatpak.github.io/xdg-desktop-portal/docs/doc-org.freedesktop.portal.Settings.html
11. https://wayland.app/protocols/xdg-decoration-unstable-v1
12. https://bugs.kde.org/show_bug.cgi?id=487954
13. https://bugs.kde.org/show_bug.cgi?id=488138
14. https://bugs.kde.org/show_bug.cgi?id=510131
