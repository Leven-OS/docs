# Map of repositories

All are in [Leven-OS](https://github.com/Leven-OS). All are public since 27. 12. 2026 except `internal`.

```mermaid
flowchart BT
  platform --> design
  design --> desktop & store & installer & apps["apps: files, photos, player, pdf, editor, calculator, clock, calendar, tasks, screenshot"]
  desktop & store & installer & apps --> os
  os --> leven["leven (puts it together)"]
```
Arrows go from a part to what uses it. Parts may use only what is below them.

| Repository | What is in it | Uses |
|---|---|---|
| [docs](https://github.com/Leven-OS/docs) | rules, specifications, roadmap, changes | – |
| [design](https://github.com/Leven-OS/design) | look: elements, tokens, icons, fonts, wallpapers | platform |
| [platform](https://github.com/Leven-OS/platform) | libraries and services without windows | – |
| [desktop](https://github.com/Leven-OS/desktop) | shell, window frames, lock, sign-in, Settings | design, platform |
| [store](https://github.com/Leven-OS/store) | Store and downloaded installers | design, platform |
| [files](https://github.com/Leven-OS/files) | the file manager | design, platform |
| [photos](https://github.com/Leven-OS/photos) | picture viewer with basic editing | design, platform |
| [player](https://github.com/Leven-OS/player) | video and music player | design, platform |
| [pdf](https://github.com/Leven-OS/pdf) | reads pdf documents | design, platform |
| [editor](https://github.com/Leven-OS/editor) | plain text editor | design, platform |
| [calculator](https://github.com/Leven-OS/calculator) | calculator with history and unit conversion | design, platform |
| [clock](https://github.com/Leven-OS/clock) | alarms, timer and stopwatch | design, platform |
| [calendar](https://github.com/Leven-OS/calendar) | calendar with reminders | design, platform |
| [tasks](https://github.com/Leven-OS/tasks) | shows what is running and how busy the computer is | design, platform |
| [screenshot](https://github.com/Leven-OS/screenshot) | takes and annotates screenshots | design, platform |
| [installer](https://github.com/Leven-OS/installer) | installing on a computer | design, platform |
| [os](https://github.com/Leven-OS/os) | image, packages, updates | the whole tree |
| [leven](https://github.com/Leven-OS/leven) | assembles everything, builds and tests | all |
| [.github](https://github.com/Leven-OS/.github) | constitution, organisation page, shared build workflow | – |
| [internal](https://github.com/Leven-OS/internal) | private decisions, plans, designs (Czech) | – |

## Where do I change it
| I want to change | Repository |
|---|---|
| a button, colour, icon, animation | `design` |
| panel, menu, window frame, Settings, lock, sign-in | `desktop` |
| one app | the app's repository |
| network, devices, backups, how programs install | `platform` |
| the Store or what opens a downloaded file | `store` |
| installation, image, updates | `installer`, `os` |
| click tests, test system | `leven` |
| a rule, specification, plan | `docs` |

Code is changed only in these repositories, on a branch with a pull request. Releases and Flatpak: [29](specification/29-repositories.md).

A change that crosses repositories goes from the bottom: first the library handles old and new, then the users move, then the old is removed.
Details: [29. Splitting into repositories](specification/29-repositories.md).
