# Store

Our own app on top of Flatpak and Flathub. Replaces the recolored Bazaar, which stays as a fallback.
Look design: `docs/navrhy/2026-12-24-vlastni-obchod/`, approved by the owner on 24. 12. with gaps between the pictures. The app page was then rebuilt after the Google Play layout (the owner's wish). Finished window: `hotove/` next to the design.

## Who maintains what
| Part | Who |
|---|---|
| Downloading, installing, updates, removal, permissions | Flatpak (`libflatpak`) |
| App list, descriptions, icons, screenshots | Flathub (AppStream standard) |
| Window, home page, curation, search, Czech texts of the curation | us |

Bazaar does not work as an engine: from outside it can only open a window and search, it has no install command or progress reporting.

## Screens
1. **Home:** large pictures with 12 px gaps and a 24 px margin, "Co jste používali ve Windows?" (What did you use in Windows?) (the same data as Settings › Programs from Windows, only once), a selection by occasion.
2. **Sections:** Work and school, Messaging and calls, Photos and drawing, Music and films, Games, For children. At the top six recommended ones with a picture, below them groups of six (`deleni` in `Vyber.qml`), the complete list in cards only behind a button.
   Search: the best match large, the others in cards, with few results also similar apps.
   Nothing is installed from the overviews, one only sees what one already has. The Get button is on the app page, on the main tile and on the best match.
   There is 48 px between parts of a page, 16 px from heading to content (`Cast.qml`), page margin 32 px.
3. **App:** an unverified author with access to the whole computer has a warning right below the header. Large icon, name and author; below them data in a row (verified, size, open or closed source, version); Get; a scrolling strip of whole screenshots; description, what it can reach, what is new; beside it Similar apps. No ratings or download counts until we have an honest source.
4. **My apps and Updates:** open, remove, update.

## Download progress
Verified 24. 12. by a test installation outside real apps: Flatpak reports percentages, downloaded bytes and in advance the download size and the space needed on disk. Cancelling works.
- At first it only estimates progress (`is_estimating`) and for each part (translations, runtime, app) it starts from zero. We show the person one total over all parts that never goes down.
- The installation is held by a separate service, not the window. Closing the Store does not interrupt it.

### Interface for progress (also for the future island)
We do not create our own, we use established standards. Copying in KDE supports them too, so the island will see more than our Store. **Not Firefox:** it writes progress only as a window property for X11, on Wayland it reports it to nobody (verified 25. 12. in the source `widget/gtk/TaskbarProgress.cpp`, see [26](26-island.md), part 6).
- **`org.kde.JobViewServer`**: name, percentages, bytes, speed, cancel. The service is a client (`KUiServerV2JobTracker`). The island will be the server.
- A server in the shell **must not** run yet: Dolphin and others would stop showing their own progress windows. It comes only with the island, which is not being built yet (owner 24. 12.).
- **`com.canonical.Unity.LauncherEntry`**: the share of finished work for the icon in the panel. The shell reads it (`shell/src/prubehy.h`) from anyone, the strip is below the icon.
- The Store window additionally has `PROJEKT_ID.Instalace` (`sluzba/fronta.h`): queue, installed, updates, details. It is not a public interface.

## Construction
| Part | Where |
|---|---|
| Installation service, started by D-Bus and ending after a minute of idleness | `aplikace/obchod/sluzba/` |
| Reading the list, search, sections, similar apps | `aplikace/obchod/src/katalog.cpp` |
| Window, curation and Czech descriptions | `aplikace/obchod/qml/`, curation in `Vyber.qml` |
| Programs from Windows, shared with Settings | `platform/programy/seznam/ProgramyZWindows.qml` |

- The queue survives a crash and a restart. The service converts a renamed app. It rejects an unsigned source.
- It looks for updates once a day, called by the shell. Then apps update by themselves (can be turned off in Settings), at a suitable moment and without new permissions. Automatic updates are not mentioned even on failure, it tries next time.
- Tests: `zkouska-instalace.sh` (service against a local source), scenarios `obchod-okno` and `obchod-vzhled` (need the network because of pictures), `obchod-katalog`.

## Postponed
- An update that wants new permissions is not installed until the person approves it. The service enforces this during the installation itself, consent applies only to what the person saw, and renaming the app does not get around it. "Update all" leaves such an app out. After an update unused runtimes and drivers are cleaned up.
- Runtimes of system-wide apps are cleaned only when there is a single account on the computer. Flatpak counts the apps of the one who is updating (`flatpak_dir_list_unused_refs`), it does not see other accounts.
- Pausing, deleting the data of a removed app.

## When something goes wrong
- **An internet outage is not an error.** The download waits and continues by itself: after 5, 15 and 30 s, then every minute, and immediately when NetworkManager reports a connection. Only after half an hour does it report an error. It can be cancelled at any time. When merely nothing arrives for more than 15 s, the window writes "Čeká na internet" (Waiting for the internet) instead of the old estimate.
- An untrusted connection (clock off, a hotel's sign-in page) is not fixed by waiting, it has its own sentence.
- **Low space** is said already on the app page, including how much is missing, and a button leads to Settings › Disk space.
- A faulty record in the list is skipped, the rest is shown. Without a network the list from last time and My apps work.
- An error is said in human terms: no network, no space, the source does not respond. Always with a Try again button.
- 160 icons in the list have a name with the `.desktop` suffix, search for both forms.

## Things to keep in mind
- Only about 480 of 3,427 apps are described in Czech. The curation has its own Czech texts, for the rest show the original.
- The pictures on the home page are crops from screenshots on Flathub. Verify the rights to each before release.

## What apps are allowed to do, and how to change it (25. 12. 2026)
Settings › Apps › What apps are allowed to do › app. "Změnit" (Change) on an installed app leads there from the Store. Code `nastaveni/src/aplikace/prava.cpp`, `nastaveni/qml/PravaJedne.qml`, shared words in `vzhled/komponenty/PravaAplikace.qml`.

- **What is shown is what the app has or wanted.** Further folders only after clicking "Povolit další složku" (Allow another folder).
- Apps from the Store: files and folders, internet, sound and microphone, devices and printing through `flatpak override --user`. Camera, location, screenshots and running in the background through the portals' permission store, the same one the Privacy page changes. Notifications through the same rules as the Notifications page. Nothing is stored twice.
- Turning on returns exactly what the app had (perhaps read only), no more. "Vrátit" (Restore) puts everything into the state after installation.
- A running app's permission does not change until it is reopened. The page says so all the time, a notice only after a change would shift the rows under the mouse.
- Programs from Windows have the same page, our sandbox holds the permissions ([14](14-windows-programs.md)).
- Programs from the system and AppImage cannot be restricted. They are one step further under "Aplikace bez omezení" (Apps without restrictions) and the page says so. Only notifications can be turned off.
- An app that may run other programs on the computer gets a warning: it can bypass the switches.
- The microphone cannot be separated from sound, Flatpak cannot do it. Turning off all devices keeps the graphics card, without it the app would not open.

## Waiting list: what is missing in software installation (25. 12. 2026)
Ordered by benefit for an ordinary person, the yardstick is the owner's mum. Taken from the top.

| # | What | Why so high | Done when | State |
|---|---|---|---|---|
| 1 | **Flatpak security fixes** ([22](22-dependencies.md)) | an app from the Store can escape the sandbox to all files, Ubuntu 26.04 has not fixed it | we know where from, the newer version passes our tests | ✔ code and tests; still to be included in the image |
| 2 | **A downloaded `.deb`, `.rpm`, `.flatpakref` and others on double-click** ([18](18-downloaded-installers.md)) | vendors' websites offer Linux precisely `.deb`, and after double-clicking nothing understandable happens | a known program leads to the Store, an unknown one gets a clear sentence | ✔ |
| 3 | **Network outage in the middle of a download** | everyone's Wi-Fi drops; today it ends in an error and the person has to start again themselves | after the network returns it continues by itself, the window says what it is waiting for | ✔ |
| 4 | **Full disk** | "free up space" does not say how much | says how much is missing and leads to space cleanup | ✔ |
| 5 | **Cleaning unused runtimes for system-wide apps too** | after updates of Firefox and LibreOffice over 1 GB stays on the disk | the old runtime disappears, another's app does not lose its own | ✔ |
| 6 | **App permissions in human terms** | an unverified author with access to everything should be seen before the button | a warning on the app page | ✔ |
| 7 | **Installation requested by another program** ([23](23-installing-programs.md)) | the method `instaluj` does not ask | it asks everyone except the Store, an app added elsewhere is announced | ✔ |
| 8 | **Programs from Windows via Wine** ([14](14-windows-programs.md)) | the owner wished it, people from Windows expect it | from double-click to removal without a third-party wizard, three real programs | ✔ |
| 9 | **App permissions in Settings** | what an app may do should be changeable in one place | after turning off the internet a real app does not have it, the same for files | ✔ |

**Tried 25. 12. 2026:** `zkouska-instalace.sh` (9 parts against a local source), `zkouska-flathub.sh` (real LibreOffice, 742 MB, internet switched off in the middle: it resumed, it runs, no runtime was left after removal), scenarios `obchod-potize`, `stazeny-obchod`, `obchod-okno`, `obchod-prava`, `aktualizace`, `zadost`. Screenshots at 1366×768, 1920×1080, 2560×1440 and 2560×1440 at 150 %.

The tests found two bugs, both fixed: a disk that filled up only during the download reported "something went wrong", and for LibreOffice 4.5 GB was reported instead of the real 2.1 GB, because Flatpak counts translations in all languages. So on an almost full disk the Store would refuse an app that fits. Now it says 2.6 GB, it is an estimate.
