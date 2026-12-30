# Specification

Written by the technical lead on 23. 12. 2026 on the owner's authority ("make the decisions"). The owner can reverse any of it.
What is not here is not decided. In a dispute the [brief](../ZADANI.md) wins, then the specification, then the mockup.

| Document | Answers |
|---|---|
| [1. Design system](01-design-system.md) + [tokens](tokens.json) + [sample sheet](sample-sheet.html) | corners, spacing, type, colors, motion |
| [2. Behavior](02-behaviour.md) | what happens after clicking anything |
| [3. Working across multiple environments](03-multiple-desktops.md) | virtual desktops, monitors, another desktop environment, several people, several devices |
| [4. Architecture](04-architecture.md) | what it is made of, crashes, what the prototype verifies |
| [5. Leven Connect](05-zima-connect.md) | code analysis, what to use, what to fix, the interface |
| [6. Quality](06-quality.md) | speed, accessibility, privacy, tests |
| [7. Running the project](07-project.md) | decisions to make at the start, licence, releases, path to an OS, risks |
| [9. Design language of the apps](09-app-language.md) | window construction, elements, Files, Player, PDF |
| [8. Linux standards](08-linux-standards.md) | what the desktop environment stands on, where a standard limits the design |
| [10. System map](10-system.md) | everything the system must be able to do, store, clouds, Windows programs, ports |
| [11. System image](11-system-image.md) | disk layout, updates and rollback, building the image, tests |
| [12. File backups](12-backups.md) | form on disk, how it runs, restore, tests |
| [13. Migration from Windows](13-moving-from-windows.md) | what can and cannot be transferred, how it runs |
| [14. Programs from Windows](14-windows-programs.md) | what to replace them with, sources |
| [15. Clock](15-clock.md) | alarm, timer, stopwatch |
| [16. Store](16-store.md) | the Store on top of Flathub, how downloading runs |
| [17. Calendar](17-calendar.md) | events, repetition, reminders |
| [18. Downloaded installers](18-downloaded-installers.md) | what happens after double-clicking a .exe or .AppImage |
| [19. Devices](19-devices.md) | the 95 % target, Logitech, Nothing, headphones, printers, firmware |
| [20. Detailed plan to release](../roadmap/README.md) | every piece of work by stage and when it is done |
| [21. Sign-in](21-sign-in.md) | sign-in screen, lock, fingerprint, face, security key, PIN |
| [22. Dependencies](22-dependencies.md) | third-party code, where it comes from and who decides about a new version |
| [23. Installation for programs](23-installing-programs.md) | how programs and AI agents ask for an app |
| [24. App format](24-app-format.md) | why not build our own Flatpak, a report for the owner |
| [25. Wiring in Leven Connect](25-zima-connect-integration.md) | service, receiving, sharing, brief for Leven Connect, stages |
| [26. Island](26-island.md) | the notch at the top center: what it shows, when, relation to notifications, stages (not built) |

Version order: **P1** first usable, **P2** first public, **P3** later.

## Most important decisions

1. The base is Plasma 6.6, the look is entirely ours. Three experiments in the prototype can overturn it.
2. Corner radius is 4, 6, 8 and a circle.
3. Legibility is checked by a script even for the worst possible wallpaper.
4. The default is one virtual desktop, the panel shows windows from all of them.
5. Installation never replaces the existing desktop and can be undone.
6. From Leven Connect we take the core. File loss and the open default settings get fixed in it first.
7. Linking with the phone and other devices and Simple mode come in P2, the first version does not depend on them.
8. We send nothing anywhere.

## What only the owner can decide

| What | By when | My proposal |
|---|---|---|
| Downloading and installing a test Linux | before the prototype | yes, into VirtualBox |
| Project name and renaming Leven Connect | before publication | a new name without the word Zima |
| GPL-3.0-or-later licence for both projects | before publication | yes |
| Changes to the Leven Connect repository | any time | start with fixes Z1 and Z2 |
| A real laptop for testing | before the end of P1 | an older one with integrated graphics |
