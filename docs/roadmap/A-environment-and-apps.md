# A. Environment and apps

**Goal:** an environment and apps usable every day
**Gate:** everything in A that can be checked without a computer and an image (A6, A8 to A10 and A12 close during B and C); test suite without a failure; the owner works in the demo for an hour

How to read and update the table: [README](README.md).

| ID | What | Done when | Status | Finished, or waits for | Where it stands |
|---|---|---|---|---|---|
| A1 | Panel, dock, menu, window layouts, side panel, notifications, widgets | click tests pass | done | 2026-12-24 | Already finished when the plan was written that day |
| A2 | Icons of running programs in the panel (tray) | Steam, Discord and Nextcloud show their icon and menu | partial | waits: work | Discord, Nextcloud and Telegram checked; Steam is left |
| A3 | Overview of windows and desktops in our look | it replaces the KWin overview; desktop switcher in the panel from two desktops up; touchpad gesture | partial | waits: computer | Overview and switcher done; the gesture needs a real touchpad |
| A4 | **Clipboard history** (Super+V as in Windows) | opens in the Stash and is turned on there; 50 items, 24 hours; whatever a password manager marks as secret is not stored | done | 2026-12-25 | Skipping secrets checked by a test, not with a real KeePassXC |
| A5 | **Emoji and character picker** (Super+period) | searches in Czech, inserts into other programs | done | 2026-12-25 | Not checked with programs running through X11 |
| A6 | Administrator password in our window | installing a system package asks in our window | partial | waits: computer | In the test image a wrong password is refused and the right one accepted; the whole path of installing a package is left |
| A7 | Password storage without a setup wizard | a program saves a password and nothing pops up | partial | waits: computer | Works in a simulated sign-in; left: a real sign-in, and the window for sign-in without a password |
| A8 | Lock, sleep, sign-out, switching people | works on a real computer | partial | waits: computer | Unlock, sign-out and power-off work in a virtual machine; sleep not checked |
| A9 | Sign-in screen in our look | choice of person, keyboard language, accessibility before sign-in | partial | waits: computer | Both screens built and working in a virtual machine; a real computer and two monitors are left |
| A10 | Start without text on the screen | from power-on to sign-in only our picture; an error is shown in Czech | not started | waits: work, computer | Status to be confirmed: an opening picture and a start menu in our look already exist from the work on C4 and C7 |
| A11 | Restoring work after sign-in | once turned on, programs start again; window positions are not promised ([3](../specification/03-multiple-desktops.md)) | partial | waits: computer | Saving the list works; a real sign-out and sign-in is left |
| A12 | Touch screen and on-screen keyboard | a password and a message can be typed without a keyboard, on a real computer | not started | waits: work, computer | |
| A13 | Settings: internet, ports, accounts, Bluetooth, language, power | run against the real services, not stand-ins | partial | waits: computer | Built, so far run against stand-ins |
| A14 | Files: network drive, phone, cloud | copying survives an outage and says what is missing | partial | waits: work | Network drive not tried |
| A15 | Player, PDF, Photos, Editor, Calculator, Task manager, Clock, Screenshot | no known data loss, items from the "not verified" list resolved | partial | waits: work, computer | The list is in the status file of the project repository |
| A16 | Calendar in both directions (CalDAV) | an event from the phone is on the computer and the other way round | partial | waits: work, owner | Reading from a link works; writing back is left. Google needs N3 |
| A17 | Contacts | shared by Calendar, Thunderbird and the phone | not started | waits: work | |
| A18 | Camera, Sound recorder, Notes | simple, or a chosen existing app in our look | not started | waits: work | |
| A19 | Terminal | an existing one (Konsole) in our look; we do not write our own | done | 2026-12-25 | A window already open keeps its old colours after a theme change |
| A20 | Search: document contents, sums, unit conversion | result within 0.2 s; does not drain the battery | partial | waits: computer | Speed met; battery is left |
| A21 | Accessibility: screen reader, everything by keyboard | a blind person manages the ten tasks from the brief | partial | waits: work, people | Screen reader not checked |
| A22 | Consistent look of other programs (GTK, Qt, Electron) | Firefox, LibreOffice, Steam and Spotify do not feel foreign | partial | waits: work | LibreOffice done; Steam and Spotify not checked |
| A23 | First-run guide | a new person reaches the desktop with Wi-Fi and the right keyboard without advice | partial | waits: computer, people | Built, not tried with real Wi-Fi |
| A24 | Emergency mode and spare sign-in to Plasma | when the shell crashes three times in a minute, the person keeps working without commands | partial | waits: computer | The emergency panel after repeated crashes passed in the test image |
| A25 | USB sticks, locked and failing disks, formatting | open, eject and format without commands; a dying disk is reported and a backup offered | partial | waits: work, computer | Opening and ejecting built, tried only on simulated disks |
| A26 | **Choosing the sign-in screen in Settings** (on greetd, after A9) | variants as large previews without technical names; own ones can be added; a change made outside Settings shows there at once, even an unknown look; what is chosen really appears after sign-out | partial | waits: computer | Built; the real administrator confirmation and saving into the system are left |
| A27 | **Installing for programs and AI agents** ([23](../specification/23-installing-programs.md)) | an agent finds an app and asks for it, nothing installs without a person's click; checked with two agents | partial | waits: work | A direct call to the service asks too and an app added by the `flatpak` command is announced; the test with real agents is left |
| A28 | **Flatpak without its pains** ([24](../specification/24-app-format.md), layer a) | we know where security fixes come from; the Store asks about new permissions; it says in plain words what an app may do; permissions can be changed in Settings; it cleans up unused runtimes itself | partial | waits: work | Left: a newer Flatpak in the image ([22](../specification/22-dependencies.md)). A review on 2026-12-26 also found that the comparison of new permissions is too coarse |
| A29 | **One place for all installed software** (Store and Settings) | Flatpak (from the Store or the terminal), `.deb` (ours and any installed by hand), AppImage and Windows programs, however they were installed, appear in both, with the same actions; parts of the system are marked and removing one warns that it is not recommended | not started | waits: work | Stays on `.deb` for our apps. Today the Store lists no preinstalled or terminal-installed `.deb`, and permissions in Settings skip our own apps. AppImage and Windows programs added by hand are to be found by their menu entries and files. Where a source cannot offer an action (permissions of a `.deb`), the app says so |
