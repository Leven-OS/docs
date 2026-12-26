# 6. Quality: speed, accessibility, security, tests

## Performance budget

Targets, not measured values. They apply to the reference weak machine: a quad-core laptop from around 2018 with integrated graphics, 8 GB RAM, SSD, 1920×1080. We do not have it yet, see [7](07-project.md).

| What | Target | Unacceptable |
|---|---|---|
| Opening the menu, first frame | 50 ms | 120 ms |
| First search result | 50 ms | 150 ms |
| Animation frames delivered on time | 99 % | below 95 % |
| CPU at rest, the whole environment | 0.5 % | 2 % |
| **Memory of the whole system after sign-in**, with no apps open | 1.5 GB | 2 GB |
| Of that our session including the window manager and KDE services | 500 MB | 700 MB |
| Shell memory after sign-in | 300 MB | 500 MB |
| Our apps with no content open (Store with pictures 200 MB) | 120 MB | 200 MB |
| Shell memory after a week | at most 10 % more | 30 % |
| From password to a usable desktop | 4 s | 8 s |
| CPU wake-ups when nothing is happening | clock once a minute | anything every second |

**Memory is guarded by the `pamet` scenario**, and in the full set it fails when the limit is exceeded. The total is counted as used memory without the disk cache, which the system releases at any time. The limits in the test are stricter than in the table, so that consumption does not grow quietly. After the savings of 25. 12. 2026: session 434 MB, shell 191. The first (underestimated) measurement of 25. 12. 2026 without a graphics card: session 395 MB, of that shell 190 and window manager 95; Files 117, Settings 109, Editor 105, Calculator 94. The whole system after boot will be measured only with our own image (B0), the 1.5 GB limit is a target until then. What is not working is not running: every new background service must have a written reason and must end after its work.

A per-second widget or repeated polling must have a written reason. Blur turns itself off when graphics run only in software.

## Accessibility from the first version

- Everything operable by keyboard: Tab between groups, arrows inside, Escape closes, focus returns to where it was.
- Every element has a name, role and state for the Orca screen reader. It reads incoming notifications.
- Contrast according to the [design system](01-design-system.md), guarded by a script.
- Font at 150 % and scaling at 200 % at the same time, nothing may be cut off.
- Reduce motion, high contrast (opaque surfaces, stronger lines), larger pointer, magnifier, with one click in Settings and on the sign-in screen.
- Nothing depends only on color, sound or dragging. Dragging always has a substitute in the right click.

## Languages

- Czech and English from the start, texts never in code. The source language is English, so that others can translate too. Czech, however, is the first one we approve.
- Czech needs the forms "1 soubor, 2 soubory, 5 souborů" (1 file, 2 files, 5 files). Sentences are not assembled from pieces.
- The layout can take text 40 % longer. Right to left: write the code so that it is possible, officially later.
- Date, time and start of the week follow the region, not the language.

## Security and privacy

- **We send nothing.** No statistics, not even "anonymous" ones. A crash report only by hand, the user sees its whole content.
- Only these reach the internet by themselves: updates, weather (after adding the widget), devices away from home (after pairing). Each can be turned off and Settings lists them.
- The lock uses KWin and sign-in uses PAM. We do not write our own password verification.
- Clipboard, Shelf and notifications are never written into logs. Files with them have permissions only for the user.
- Flatpak apps go through portals: screenshot, camera and files always with a prompt.
- While the screen, camera or microphone is being shared there is a permanent symbol on the panel. Microphone and sharing can be ended with a click. The camera cannot, it cannot be taken away from a third-party program without the administrator, a click shows who is watching.
- Only the system window asks for the administrator password. Our apps never ask for it themselves. The window says who is asking for what, a click outside does not close it and only it has the keyboard.
- Security bugs: a private address and a reply within three days, at the latest with the first release.

## Tests

| Level | What | When |
|---|---|---|
| Code check | format, QML lint, no color or size outside tokens | before commit |
| Units | search, settings migration, icon ordering, token conversion | every change |
| Environment | shell in KWin without a screen: starts, no QML warnings | every change |
| Look | screenshots in four forms: light, dark, 100 and 150 %. A difference over 0.1 % is judged by a person | every change of look |
| Resilience | kill the shell, the devices service, damage settings, fill the disk, disconnect a monitor | every release |
| Long run | 7 days with random work, watches memory and crashes | every release |
| People | ten tasks from the brief, five people without Linux, without help | after P1 and before release |

**A virtual machine will not show** smoothness, battery life, sleep, several monitors with different refresh rates or NVIDIA. Without a real computer it must not be claimed that it works.

**A release is stopped by:** data loss, an unlocked lock, a crash in the ten tasks, unreadable text, the Unacceptable column exceeded.
A task from the test with people is passed when 4 of 5 manage it. Otherwise the design changes, not the help.

## Definition of a finished part

Works according to [behavior](02-behaviour.md), has all states, keyboard, screen reader, both themes, both languages, 150 % font, reduced motion, a test and a screenshot compared with the design.
