# 29. Splitting into repositories

The owner's wish of 25. 12. 2026: everything into the organization https://github.com/Leven-OS, parts separately, "so that it works perfectly together". Decided on 25. 12.: each app separately, repositories private until the trademark and code check, everything in English already at the split, the desktop environment is called Leven Desktop. **Approved as a whole on 25. 12. 2026.**

## Principle
A repository is something that has **its own version and can be replaced on its own**. Dependencies go only downward, never in a circle. Nobody reaches into another repository's folder, they use only an installed library or messages over the bus.

## Repositories
| Layer | Repository | What is in it | From |
|---|---|---|---|
| 0 | `design` | colors, fonts, elements, icons, wallpapers, sample sheet | `vzhled`, `tokens.json`, `nastroje/ikony`, `nastroje/tapety` |
| 0 | `platform` | shared libraries and windowless services: network, devices, backups, language and time, calendar core, program installation, calculator computing core, list of programs from Windows, description of bus messages, app template for building | `platform/` |
| 1 | `desktop` | Leven Desktop: panel, menu, window decorations, lock, sign-in, administrator password, Settings | `shell`, `ram`, `zamek`, `prihlaseni`, `overeni`, `relace`, `nastaveni` |
| 1 | `files`, `photos`, `player`, `pdf`, `editor`, `calculator`, `clock`, `calendar`, `tasks`, `screenshot` | each app separately | `aplikace/*` |
| 1 | `store` | Store, its service, install command, downloaded files, `.deb`, programs from Windows | `aplikace/obchod`, `aplikace/stazeny`, folder `obchod` |
| 2 | `installer` | installation onto a computer | `aplikace/instalator` |
| 2 | `os` | image, packages, updates and rollback, list of exact versions, whole-system tests | `tools/image`, `tools/packages`, `debian`, `updates` |
| – | `leven` | **entry point for development**: downloads everything side by side and builds it at once, test Linux and clicking scenarios | `tools/test-linux`, `tools/demo`, root `CMakeLists.txt` |
| – | `.github` | constitution, how to contribute, security, code of conduct, the organization's front page | new |
| – | `docs` | **central place**: `AGENTS.md`, collaboration, specification, tasks across parts, change overview `CHANGES.md`, known bugs | `AGENTS.md`, `docs/COLLABORATION.md`, `docs/CHANGES.md`, `docs/specification`, parts of `docs/STAV.md` |
| – | `internal` (always private) | decisions and quotes, plan, designs | the rest of `docs`, `CLAUDE.md`, `.claude` |

The website and user guide get a repository once they exist. Leven Connect stays a separate library, `platform` uses it as third-party. LinuxHello is not moved, it is frozen and not wired in.

**Central repository** (approved by the owner on 26. 12., created the same day, private: https://github.com/Leven-OS/docs). Until the split: `CHANGES.md`, rules and tasks are created there, the specification is only copied there from this repository. After that: every change in any part is recorded in `docs/CHANGES.md` with a link to the pull request. The other repositories have only a short `AGENTS.md` (how to build and test, a link to the center). Task templates stay in `.github`. Procedure in [COLLABORATION.md](../COLLABORATION.md).

## How it holds together
1. **Development as today.** `leven` downloads all repositories side by side and builds them with one command. A change to an element in `design` is visible right away in all apps.
2. **Every repository can also be built by itself** against the installed `design` and `platform` packages. That shows that nobody reaches where they should not.
3. **List of exact versions** in `os`: one file says which version of what makes up Leven OS. A release can be rebuilt at any time from the same sources. It is not byte-for-byte identical yet, cleaning of timestamps in icons is turned off for speed (`debian/rules`).
4. **Whole-system test.** Every change passes the tests of its repository. The newest versions of all are regularly built together and clicked through, and only then the list moves. So a broken part does not get into the system.
5. **A change across several repositories** goes in three steps: the library handles old and new, the others move over, the old is removed. Never changed at once.
6. **Version numbers.** Leven OS and Leven Desktop by release, libraries 1.2.3, where the first number means "old apps need to be adapted".
7. **Bus names, folders and packages** have a common prefix and are described in one place in `platform`.

## Untangling
`node tools/boundary.mjs` guards it: it knows the permitted directions and reports every reach into another part, in the build and in code. `--beh` additionally lists who starts whom at runtime.

**Done 25. 12. 2026**, `platform/` was created:
- `sluzby`, `zalohy`, `kalendar` unchanged inside; `programy` (AppImage, `.deb`, programs from Windows including their launchers and the administrator helper); `jazyk` (keyboard, time and time zones for Settings and the installer); `pocitani` (Calculator core, used by search too).
- A list of programs from Windows with installer recognition (`import SeznamProgramu`), stand-ins of system services for tests (`platform/testy`).
- The libraries carry their own translations. Service messages used to be only in the Settings translations and the installer and panel would show them in English.
- Instead of copying sources into each app they are libraries compiled once.
- The `aplikace()` recipe and the common app startup are in `vzhled` (the future `design`).

**Every part builds by itself** (done 26. 12. 2026): `node tools/split/split.mjs <folder>` splits the project into 16 future repositories from their own files only. All 16 built without the rest of the project and their tests passed.
- Order from the bottom: `platform` (also with the common recipe `cmake/Base.cmake` and the technical name) → `design` → the others.
- A repository brings shared parts itself in sources and at a pinned version (`cmake/parts.cmake`). Whoever has them side by side adds `-DPARTS=<folder>`. Reason: the resulting program is the same as today and there is no need to watch that installed library versions match. Price: each app compiles design again, about 2 to 3 minutes; `ccache` helps.
- Whoever wants only a piece of `platform` lists it in `PLATFORM_CASTI`.
- Where a button would lead into a part that is missing (Store → Settings, Settings → Store), it is not shown.

**Done 29. 12. 2026:** development happens in the repositories. Each has its own `debian/` and a CI workflow (`.github`, `part.yml`) that builds, tests and, on a version tag, releases the packages. `platform` and `design` are pinned to tags in `cmake/parts.cmake`; `os` lists the version of every part in `versions.txt` and assembles the packages and the image.

## Releasing
From the bottom: tag `platform`, then `design` (its `parts.cmake` names the platform tag), then the parts, then update `os/versions.txt` and tag `os`.

## Flatpak
| App | Flatpak | Reason |
|---|---|---|
| Calculator | yes | needs no files and no system access |
| Editor | yes | works on documents, with access to the files |
| Photos | yes | works on pictures, with access to the files |
| PDF | not yet | the Poppler library is not in the runtime and is not bundled yet |
| Player | not yet | libmpv and codecs are not in the runtime and are not bundled yet |
| Files | no | needs the whole disk, drives, trash and other apps |
| Clock | no | alarms are rung by Leven Desktop, which cannot see a sandboxed app's data |
| Calendar | no | the panel shows the same calendars |
| Task Manager | no | a sandbox hides the processes |
| Screenshot | no | needs direct access to the window manager |
| Store | no | installs apps on the host |
| Installer | no | writes to disks; the launcher for another computer does have a Flatpak |

**Remaining:**
- `.github` has the constitution and the shared workflow; contributing, security and code of conduct are partly written.
- The list of what opens with what now ships in `desktop` as a fixed file.
- The shell says nothing after pressing the key for Screenshot or Task Manager when the app is not installed.
- The description of messages between parts belongs in `platform`.
- Clicking scenarios need several parts at once, they stay in `leven`.

## How to go about it
1. Finish and save the merged software.
2. Inside today's repository untangle the ties above.
3. In the same place rename to Leven OS and convert to English, layer by layer. After each layer the whole test set, so that a bug is found right away.
4. Create the repositories **private** and move them over by layers: `docs`, `design`, `platform`, `desktop`, `store`, apps, `installer`, `os`.
5. The whole test set, a fresh download from GitHub, a new image and installation.
6. Today's `moderni-desktop` stays as a private archive with the whole history. The new repositories start with a clean first commit: the history contains private notes and quotes that do not belong in public.

## Language
The owner's decision: **everything in English already at the split**, that is names, code internals, comments, tests and public documentation. It is about 80 thousand lines, the biggest risk of the whole move. Therefore layer by layer, with tests after each, and without any change of behavior in the same step. Texts in windows already have an English original. `internal` stays Czech.

## How others have it
- **COSMIC**: 31 repositories by parts and apps, above them `cosmic-epoch`, which holds them at exact versions. From there we have `leven` and the version list. https://github.com/pop-os/cosmic-epoch
- **elementary**: even every settings page and every indicator in the panel separately, dozens of repositories. Too fine-grained for us. https://github.com/elementary
- **Linux Mint**: desktop environment, window manager, the `xapp` library and apps separately. https://github.com/linuxmint

## Price
- About 20 repositories. More repositories is more maintenance: tests, versions and bug reports multiply. So creating, testing and releasing is done by one script in `leven`. We do not separate Settings and small parts of the shell, because they almost always change together.
- Free plan: while the repositories are private, automated testing on GitHub has a monthly cap (according to the price list 12 USD of compute time). For public ones it is free. So until publication the whole-system tests run on our computer. https://docs.github.com/en/billing/concepts/product-billing/github-actions
- Licence: today's repository is missing the file with the licence text, every new one will get it.
