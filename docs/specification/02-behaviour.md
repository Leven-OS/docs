# 2. Behavior of the desktop environment

Every sentence is a requirement for development and testing. **P1** = first usable version, **P2** = shortly after it, **P3** = later.

## The screen at rest

Panel at the bottom: menu, pinned and running apps, a gap, the Shelf, status, clock, a narrow "Show desktop" strip. On the desktop shortcuts on the left, widgets on the right. Nothing else.

## Panel (P1)

- Always at the bottom, on every monitor (see [3](03-multiple-desktops.md)). Shape: full width or dock. Size 40 to 64 px.
- **Hide automatically** (off by default): windows reach all the way down, the panel slides out over them when the pointer reaches the bottom edge and hides 0.6 s after it leaves. With the menu or quick settings open it stays. There is no vertical panel in the first version.
- **Apps:** one icon per app. A click launches, shows, and minimizes the active one. With several windows a click opens previews.
- A dot under the icon = running, a line = active. Right click: recent files, Pin, Close.
- Labels next to icons can be turned on. People coming from Cinnamon know them, but the default will be decided by a test with people.
- Full panel: icons shrink once, further ones go into "More". Never a second row.
- Right click on empty space: Panel settings, Task Manager. The panel cannot be deleted, torn off or moved by accident, edits are only in edit mode.
- **Third-party app icons** (Discord, Steam): hidden under an arrow, the user can pull them out.

## Main menu (P1)

- Opened by the Super key or a click at the bottom left. Typing searches right away. One scrolling surface, without columns or colored strips.
- From the top: search, two rows of pinned apps (12), the categories All, Internet, Office, Media, Games, Tools, the five most used (can be turned off, counted only on this computer) and an alphabetical list with letter headings.
- A click on a letter heading opens a grid of the whole Czech alphabet, letters with no apps are grayed out. Choosing one jumps to the letter.
- More than 12 pinned: further rows are not shown until the person expands them.
- Fixed at the bottom: account, Settings, Lock, Shut down.
- It never contains ads, recommended content, recent files or apps the person did not install.
- **Search** finds an app, a setting, a file. The app always comes first. It understands text without diacritics ("posta" → Pošta, the Czech word for Mail), common names ("Word" → text editor) and one typo. First result within 50 ms, files are added without rows jumping around.
  Files by name, below them documents by content (can be turned off in Privacy), from the home folder, without hidden ones. A sum or unit conversion shows the result, Enter copies it. A found file is only opened, never executed. An option from Settings opens right at its place; the Settings app is offered only when its name matches. From two letters on, until then only apps.
- It does not search the internet. It only offers "Search the web" as the last row.
- Right click: Add to favorites, Pin to panel, Add to desktop, Uninstall. Dragging onto the desktop creates a shortcut.
- Shut down shows: Shut down, Restart, Sleep, Sign out. Open unsaved work gets a chance to be saved.

## Windows (P1)

- Three buttons on the right: Hide, Maximize (Restore) and Close. Close turns red only on hover. Right click on Maximize or Super+Z opens the Layouts menu.
- **Layout bar:** while a window is being dragged it peeks out at the top center, and near the top edge it expands into six layouts. Dropping onto a spot places the window and offers the rest the same way the menu does. It can be turned off, as can snapping to edges.
- **Layouts** offers full screen, halves, two thirds and a third, thirds, a half and two quarters, quarters. Choosing a spot places the window; the free parts are then offered as below. Under the grid are "Hide to panel" and, for a snapped window, "Floating window". The boundary between windows can be dragged.
- Gaps around maximized and snapped windows follow the "With gaps" or "Without gaps" mode, see [1](01-design-system.md).
- Double-click on the title bar maximizes. Dragging to an edge snaps to a half, into a corner to a quarter, to the top to full screen. Before release it is visible where the window will land.
- **Offer of other windows** (owner 28. 12., as in Windows 11): after a window snaps (edge, keys, layout bar or menu), the free part shows the other windows with live pictures, hidden ones too. A click puts the window there and the next free part is offered. Escape or a click elsewhere leaves everything as it is; nothing moves without a choice. A system shortcut (Super, Alt) closes the offer so that it acts on the snapped window. With no other window, or when the other part is already taken, nothing is offered. It can be switched off in Settings > Windows and spacing.
- Two snapped windows share a boundary, dragging it resizes both.
- The first window opens in the center, each further one a bit lower and to the right of the last one, and never covers another window's title bar completely if there is room on the screen. A dialog stays with its window.
- A window that wants attention does not take focus. Its icon gets an accent dot.
- Unresponsive app: after 5 s "Aplikace neodpovídá. Počkat / Ukončit" (The app is not responding. Wait / End).
- There is no automatic tiling of all windows. Saving a custom layout will be possible in P3.

## Side panel (P1)

- One panel over the full height above the bottom panel, which it never covers. It always has a gap from the edges and the panel. It does not move windows.
- Three separate parts are switched at the top. Nothing is repeated between them:
  - **Calendar:** clock, month, the next event and below them notifications.
  - **Player:** cover art, controls, volume, sound output, the next tracks in the queue if the app offers them.
  - **Shelf:** shelved files and copied texts.
- Each part has its own button in the bottom panel that opens it directly. A second click, Escape or a click on the desktop closes the panel. The Shelf stays open while a file is fetched from another window, so it can be dragged in; a file held over its panel button opens it on that display.
- The player button is in the bottom panel only when something is playing.
- A file can be dragged onto the Shelf button: the panel opens on it.
- **Quick settings** (network, Bluetooth, sound, brightness) is a separate small card by its icons. Only one of the two is ever open.

## Switching and shortcuts (P1)

| Shortcut | What it does |
|---|---|
| Super | menu |
| Alt+Tab, Alt+Shift+Tab | switch window, with large previews |
| Super+Tab | overview of all windows and virtual desktops |
| Super+Z / Super+N | window layout / side panel |
| Super+D | show desktop, again to return |
| Super+arrows | snap, maximize, minimize |
| Super+E / Super+I / Super+L | Files / Settings / lock |
| Super+V | Shelf and clipboard history |
| Super+A / Super+N | quick settings / notifications |
| Super+1 to 9 | apps on the panel by order |
| Ctrl+Alt+arrows | adjacent virtual desktop |
| Print, Shift+Print, Alt+Print | screenshot of the whole screen, a selection, the active window |
| Ctrl+Shift+Esc | Task Manager |

Shortcuts can be changed. Settings names a collision and offers a swap.

## Quick settings (P1)

- A click on the status on the right. Large toggles with name and state: Wi-Fi, Bluetooth, Do not disturb, Night light, Dark theme, Airplane mode. Sliders: volume, brightness. At the bottom the battery and a way into Settings.
- A click on a toggle switches it, the arrow next to it opens the list of networks or devices in place. A click on the sound slider shows the choice of speakers.
- Missing hardware is not shown (a desktop PC has no battery, and no brightness unless the monitor supports it).

- Done so far: Wi-Fi, Bluetooth (only when present), Dark theme, Night light, Window gaps, Hide panel, volume, mute, choice of sound output, battery, way into Settings. The list of networks and brightness not yet.
- The wheel over the status icon and the keyboard keys change the volume by 5 %.

## Notifications (P1)

- They appear at the bottom right above the panel. They disappear after 6 s, with the pointer over them they wait. An urgent one waits for the person.
- At most three at once, the rest go straight into the list. Grouped by app.
- Each has "Vypnout oznámení z této aplikace" (Turn off notifications from this app) within two clicks.
- Full screen (film, game, presentation) and screen sharing turn on Do not disturb by themselves.
- The list is opened by the clock, together with the calendar.
- The system itself sends no ads, tips or "Did you know".

## Desktop and widgets (P1)

- Shortcuts in a grid, movable between monitors too, several at once by selection. The desktop shows the Desktop folder, there is no second truth.
- An icon is never lost: at a lower resolution they rearrange and after returning they go back to their places.
- Right click: New, Paste, Add widget, Change wallpaper, Arrange. It works in every state: a menu left open closes when another window is used, and a right click elsewhere moves it there at once.
- Widgets sit on the same grid as the icons, each over a block of cells (owner, 2026-12-28): Clock and Note 3×2, Calendar 3×3. Never a free position, never over an icon or another widget. P1: Clock, Weather, Note, Calendar. P2: Player, Device battery, Photo.
- A widget behaves like an icon: it is dragged straight away (no edit mode), snaps to the nearest free block and is removed from its right-click menu. In a note the first click starts writing; while writing, dragging selects text.
- On a smaller screen a widget that does not fit moves for the time being and returns on the larger one. New widgets go to the free block nearest the top right.
- Drags, as in Windows 11: icons over the grid; onto a folder (same disk moves, another copies, Ctrl copies); onto a program shortcut (opens there); between the desktop and Files, landing where dropped; a program from the menu onto the desktop (shortcut) or the panel (pin); pinned programs within the menu and icons on the panel (reorder); a shortcut onto the panel (pin); a folder onto the free part of the Files sidebar (pins it there, right click unpins; the list is the one GTK file dialogs read); files held over a panel icon (its window comes up); files and texts onto the Shelf.
- **Every display has a desktop:** right click, selection and drops work on all of them, icons and widgets are dragged between them and stay where they were put. New files appear on the main display; icons of an unplugged display move there and return with it.
- Done so far: the above with Clock, Calendar, Note, added from the right-click menu. The gallery with previews and Weather not yet.
- Weather needs the internet: it asks for a city, it does not secretly determine the location.

## Shelf (P1 basics, P2 devices)

A place where a person puts a file, picture or text aside for a moment and pulls it out elsewhere.

- **A file is not moved aside, only referenced.** The original stays. Shelved text and a picture from the web are saved as a copy.
- Putting in: drag onto the icon in the panel, or right-click "Put on the Shelf". Picking up: drag out, or a click copies. Files are tiles with a preview, two per row, texts are cards below them.
- The content survives a restart. Things disappear by themselves after 7 days, pinned ones stay. Deleting from the Shelf never deletes the file and says so.
- Original gone: the item turns gray, "Soubor už na svém místě není" (The file is no longer in its place), and it offers Remove.
- **Clipboard history** is the second tab, Super+V opens it directly. Off by default, turned on where it is used. Nothing that a password manager marks as secret. At most 50 items and 24 hours.
  - An item is chosen by clicking or with arrows and Enter, the panel closes and it is pasted with Ctrl+V. It is not pasted automatically: only a program with a special permission may type into another program's window.
  - It is only in memory, it disappears on sign-out. Pictures sit in a temporary folder for that person only. A text can be moved permanently among the shelved ones with a pin.
  - Copied files are not in it, the Shelf is for those.
- **What was copied survives closing the app** even with history off. Without this, on Linux it would disappear with the window it came from. Passwords are not kept this way.
- **Devices** (P2): a "My devices" row at the bottom, dragging sends. See [5](05-zima-connect.md).
- **Correction of an earlier idea:** the icon cannot enlarge already at the start of a drag anywhere on the screen. On Wayland the panel learns about a drag only when the pointer arrives over it. That is why the Shelf has a permanent place on the panel and enlarges above the panel. Whether the signal can be obtained from KWin will be found out by the prototype.

## Locking, sleep, sign-in (P1)

- Lock: clock, wallpaper, name, password. Only notification counts are visible, content only after choosing so.
- Wrong password: it says so, shows Caps Lock and the keyboard layout. An eye shows the typed password.
- The lock at rest shows the clock, music and status. After a key press or click the wallpaper blurs and a card with the password comes. The password can be typed right away, the first letter is not lost. After 30 s the card hides. In the corners are music, status, accessibility and shutdown with a warning about unsaved work, on the card user switching and advice for when signing in fails. The password is verified by a program from KDE, and when our look fails to load, it shows its built-in one.
- Power menu (from the menu or Ctrl+Alt+Delete): Lock, Sleep, Sign out, Restart, Shut down. What the computer cannot do is not shown. Shut down is preselected.
- The monitor turns off after 10 minutes, the computer sleeps after 30 (on battery 5 and 15). Playback and presentations prevent it.
- A crash of the lock must not unlock. This is a hard condition of the tests.

## Settings

Our own app, ten sections: Overview, Internet, Devices, Display and sound, Appearance, Apps, People and accounts, Time and language, Protection, About the computer. At the top the account and a search "Co chcete nastavit?" (What do you want to set?).

- Two levels: common options on the page, complex ones (VPN, proxy, font, transparency, windows, panel) only after clicking a row with an arrow that shows the current value. At the top of the page is a card with the most important status. Test: if a screen has more than seven common options, something belongs a level down.
- A change applies immediately, without an Apply button. What could black out the screen reverts by itself after 15 s.
- Every screen has "Vrátit výchozí" (Restore defaults) and every option can be found from the main menu.
- **Appearance:** theme, color, transparency, blur, wallpaper. **Windows:** with or without gaps, corner radius, reduce motion, snapping, offer of other windows, layout bar. **Panel and menu:** shape, size, hiding, date and seconds in the clock, most frequent apps. **Sound:** volume and output. **Display:** night light, size of text and controls 100 to 200 %, only sizes at which the menu fits are offered. KWin remembers it for each screen separately.
- "Vrátit výchozí vzhled" (Restore default appearance) restores the whole appearance, it does not touch pinned apps.
- A second launch shows the already open window.
- What Leven does not have of its own opens a single vetted KDE settings page from the "More options" row of the matching page (owner, 27 December 2026), never the whole KDE settings program. None of the ten test tasks leads there.

## First run (P1)

Six steps, each can be skipped: font size, light or dark, Wi-Fi, take over settings from Cinnamon (when present), phone (P2), done. No account, no e-mail, no tour.
From Cinnamon we take the wallpaper, pinned apps and custom shortcuts. We only read its settings, we do not change them.
Done (`nastaveni/qml/Uvod.qml`, test `uvod`): size, appearance with color, Wi-Fi (only when the computer has it), Mint (wallpaper and pinned apps, only when something is found), done. A closed window is not shown again. Custom shortcuts from Cinnamon are missing, the shell cannot handle them yet. Language, keyboard and account are handled by the installation.

## When something goes wrong

| Situation | What the person sees |
|---|---|
| The panel crashes | it disappears for a second and comes back, windows stay |
| It crashes three times in a minute | safe mode is offered: default settings, no widgets, nothing is deleted |
| A widget crashes | in its place "Widget se nepodařilo načíst" (The widget could not be loaded), Try again, Remove |
| The window manager crashes | see [4](04-architecture.md), some apps may close |
| A USB stick is plugged in | it is announced and Open is offered, it does not mount by itself. It can be ejected from the panel and from Files. While data is being written the system warns, and says when it can be pulled out |
| Double-click on an archive | opens like a folder, read-only. It is extracted only on "Extract all" or by selecting items |
| Damaged or locked archive | it says which one and why, nothing is left behind after a failed extraction |
| Low disk space | warns at 5 GB, offers Free up space |
| Update | in the background, takes effect after a restart, never restarts by itself |

## What will not be in the environment

Advertising, recommended content, a mandatory account, a voice assistant, news, badges on icons, two places for the same thing.
