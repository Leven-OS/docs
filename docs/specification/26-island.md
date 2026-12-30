# 26. Island

State: **built on 25. 12. 2026** according to part 0 (`shell/qml/Ostruvek.qml`). The owner determined the placement and form, has not seen the finished one yet. Compared with the design the notification text has two lines, otherwise advice would be cut off ("Zavřete soubory…" (Close the files…)). Pictures: [navrh.png](../navrhy/2026-12-25-ostruvek/navrh.png), [index.html](../navrhy/2026-12-25-ostruvek/index.html).
Claims about our code come from reading it, not from running it. Numbers in brackets [ ] lead to the sources at the bottom.

## 0. The valid form (takes precedence over the rest of the document)

The rest of the document is a survey. It recommended the bottom panel, the owner decided otherwise. Where the text below writes about the panel, this applies:

| Matter | How |
|---|---|
| **How many things** | **always only one, even when expanded** (owner 25. 12.). Others by wheel, finger or arrows, dots show how many there are. The height does not change with it |
| Shape | a continuously black notch grown together with the top edge, bottom corners 8 px, 30 px high, width according to content. The same in light and dark appearance |
| Gaps | follows the same setting as windows and the panel. Without gaps grown together with the edge, with gaps it floats 8 px below it and has all corners rounded. **The thin strip is always stuck to the edge**, even with gaps |
| Choice "thin strip only" in Settings | the notch does not expand by itself: progress is only the strip, a notification lights it up for 6 s and the text is in the side panel. A mouse resting against the edge or a click expands it. An alarm always opens |
| Nothing running | not visible |
| Opened | by resting the mouse on it (140 ms, 300 ms over the thin strip) or by a click; it detaches into the floating form with all corners rounded, even without gaps, and closes 0.4 s after the mouse leaves (owner 28. 12., before only after a click). Width 336 px, grows downward |
| What opened shows | what exactly, how much of how much, speed, time left (estimated where an app reports only a share) and buttons: open folder or app, pause, cancel. At rest only the short form. No cards inside |
| Notification | slides out of the notch and replaces the cards above the clock. After 6 s it retracts, stays under the mouse, can be found in the list. Several at once go one after another, from one app they merge |
| Priority | alarm, notification, transfers and installations, timer (in the last minute to the front) |
| Maximized window or a window at the top edge in the middle | a 120 × 5 px strip with progress only. A click below it belongs to the window. It opens only when the mouse rests against the top edge for about 300 ms, so that the way to the tabs does not open it |
| Full screen | nothing, only the alarm |
| Alarm | shows in the notch, today's separate small window disappears |
| Dragging a window up | the notch retracts and makes room for the layout bar |
| Several screens | on the one being worked on |
| Music | no, stays in the side panel |

Technically its own window in a layer above windows, without reserved space. It is created with the first activity and disappears after the last. Only the notch's surface receives the mouse.
**Verify additionally:** that the top edge does not clash with clicking on a maximized window's title bar and with Firefox tabs, and how to cheaply learn from KWin of a maximized window under the notch.
The stages and content rules (parts 4 to 7) still apply, except "+2" and the list of rows. Questions 1 and 2 in part 10 are resolved.

## 1. Conclusion

- **Do it, but not as a copy from the iPhone.** One thing is useful: it shows by itself that the computer is working on something, how far it is and how to stop it.
- When nothing is running, nothing is visible. It is not a window, a clock or an ornament.
- Notifications show in the same column above the panel as its details. Messages are not squeezed into the island.
- Today it would be almost empty: only our Store reports progress. **Sources first, beauty after.**

### What problem it solves
Apple filled the space left around the smaller camera cutout [1]. We have no cutout, this reason does not apply to us. Another one does:

| Today | What it means for mum |
|---|---|
| The phone sends photos, a card comes only after saving | she does not know whether something is happening, and sends them again |
| Copying in Files is visible only in its window | she closes or hides the window and does not know whether she may pull out the USB stick |
| A backup runs without a window | she switches off the computer in the middle |
| The Store shows a strip on the icon | she does not know what it means, and it cannot be stopped from there |
| The timer is visible only in Clock | she has to open it again |

**Honestly against:** Windows makes do with a strip on the icon [2] and someone who downloads nothing will not see the island all day. That is right. If it were to be filled "so that there is something there", better not do it.

## 2. How others do it

| Who | How | What we take |
|---|---|---|
| Apple, iPhone [3] | forms small, minimal and expanded; an activity has a beginning and an end, at most 8 hours; no advertising or sensitive data; disappears right after ending | only things with a beginning and end, at most one primary button |
| Apple, Mac [4] | in the bar at the top, also on a monitor without a notch; when there is no room a mark remains; a click shows more; can be hidden | **on the computer Apple put it in the bar, not in a floating bubble** |
| Android 16 [5] | only ongoing, user-initiated and time-sensitive. Explicitly not messages, advertising, future events or shortcuts to apps. In the bar a symbol and short text | the rule of what must not go inside |
| Samsung Now Bar [6] | cards on the lock screen, started with about 20 supported apps | without sources it is empty |
| Xiaomi [7] | summary and expansion; expands by itself for 5 s, the newer one has priority | we do not want self-expanding, it disturbs |
| HarmonyOS [8] | in the bar and as a card; hides when that activity's page is open | do not show what the person has in front of them |
| Windows 11 [2][9][10] | a strip on the icon, I found no island of its own. Notchify lies at the top and covers windows; the Live Update add-on uses one spot directly in the bar | one spot in the bar works without a notch too |
| ChromeOS [11] | a playback button in the bar, only when something is playing | we already have the same |
| GNOME, KDE [12][13] | in GNOME only third-party extensions, mainly music. KDE: progress in notifications and on the icon, do not announce success unless the work took long | do not show short things |

**Mac with a notch:** boring.notch, NotchNook and Alcove make music, calendar and a file shelf out of it [14][15]. These are shortcuts, not ongoing activities, and we have the side panel for them.

**Criticism.** Music waves disturb while reading and cannot be turned off [16]. After a year the author had forgotten about the island, what stayed useful for him was music and timer; in a reader poll (680 votes, not a survey) 54 % called it a gimmick and 19 % use it all the time [17]. Lesson: nothing moves just to liven things up, every activity can be hidden and the sources determine the value.

## 3. Where it should be

| | A. At the top center | **B. In the panel, left of the status** | C. Floating above the clock |
|---|---|---|---|
| Advantages | most visible, iPhone impression, the owner wished it | covers nothing; follows on from today's player button; no further window | near the clock and notifications |
| Disadvantages | **with a maximized window covers browser tabs and title bar**; its own strip would take height from all windows | less conspicuous; takes width from icons | permanently lies over content, clashes with notifications |
| Clash | the alarm and the layout bar when dragging a window are already at the top | with a dock the middle shifts when it appears | the notification card is in the same place |

**The survey's recommendation: B. The owner decided A.** Mum looks down at the clock and icons. At the top the island would be in the way exactly where tabs are switched and windows closed. I reject placement by situation (at the top only when there is room): a thing that changes place cannot be learned.

| Situation | Behavior with B |
|---|---|
| Full screen, game, presentation | a full-screen window lies in KWin above the panel [18], so the island is covered. Work runs on, the result goes into the list |
| Screen sharing | symbol and progress remain, names are hidden. Needs detecting sharing, see part 8 |
| Several monitors | the small form in every panel like the clock, expands where the person clicked |
| Maximized windows and windows at the top edge | no clash |
| Panel narrower than 1200 px (also 1366×768 at 160 %) | only symbol and number. The player already has the same limit |
| Dock | always the narrow form, so that the middle shifts as little as possible |
| Hiding panel | does not slide out by itself. Done and error come as notifications |

**Corner radius.** In the panel no pill arises, the button is the same as its neighbor and the expanded card has 8 px. **No exception is needed.** If the owner chose A, I would also stay with 8 px: a pill is the shape of a notch we do not have.

## 4. What it should contain

Ordered by usefulness for mum.

| # | Activity | Where the data comes from | State | Missing |
|---|---|---|---|---|
| 1 | **Photos and files from the phone** | the `zarizeni` service | only the card after saving is done (`prijem`) | progress and cancel in Leven Connect (R3 in [25](25-zima-connect-integration.md)) |
| 2 | **Copying and extracting**, mainly to a USB stick | Files (`prace`) | progress and cancel only in the window | report outward |
| 3 | **Downloading from the browser** | browser | **nothing with Firefox**, see part 6 | biggest gap |
| 4 | **Installation from the Store** | Store service | done, cancel too | only draw. Do not show automatic updates |
| 5 | **Timer** | `Zvoneni` | done, knows the end time | pass time and cancel. Not the alarm until it rings |
| 6 | **Backup** | `Zalohy`, can stop | runs | share; show only one started by hand or when the person pulls out the disk or shuts down |
| 7 | **Screen recording** | our Screenshot app | cannot do video yet | only with the feature: time and Stop |
| 8 | Printing | the CUPS print service | we have no progress | only an error ("Out of paper"), and as a notification |

**Do not put in:**

| What | Why and where it belongs |
|---|---|
| **Music** | has a button and the Player in the side panel, the owner wished that. Next to the island it only narrows to the cover |
| **Microphone, camera, sharing** | the symbol in the panel must always be visible, must not compete for space |
| Call | third-party programs do not report it uniformly, guessing from the microphone would lie |
| Ringing alarm | has its own small window above everything, cannot be overlooked |
| Volume and brightness | a response to a key, not an activity. They deserve a short indicator, even over a film. I found none in the shell, proposal into the plan |
| Headphone battery | only when low, as a notification. Otherwise Quick settings |
| Reminders, messages | notifications. Android forbids it explicitly [5] |
| Clipboard | Shelf |
| Weather, world news, computer load | ornament, nothing is in progress |

## 5. Rules

**What may go inside.** All three conditions: it has a beginning and an end, the person started it (or it would harm them not to know), and one can do something about it or wait for it.

### Forms
| Form | When | What it shows |
|---|---|---|
| None | nothing running, or it takes less than 2 s | takes no space |
| Small | running | symbol, name, progress and percentages; without a known end only the word "Připravuje se" (Preparing), no spinning circle |
| Small narrow | little space, dock | symbol and number |
| Done | finished and there is nothing further to do | a tick and a word for 6 s |
| Expanded | only after a click, never by itself | a row for each activity: what, from where, how much is left, one button |

### Concurrency and priority
1. Screen recording, 2. transfers and installations, 3. timer. **In the last minute the timer goes to the front.** Within the same group the one that started earlier keeps the place, so that the text does not alternate under one's hand.
- Two activities: the first with text, the second as a symbol. Three or more: "+2". The expanded form shows all, over four it scrolls.
- We determine the order by kind. An app cannot ask for priority.

### How long
- Success: 6 s and gone. When there is something further (Show in folder), today's card comes instead. **Never both.**
- An error does not disappear by itself: it stays as a notification with an explanation.
- A program that crashed disappears at once. Progress that has not moved for 5 minutes says "Čeká" (Waiting).
- Right click: Hide this activity. The work runs on.

### Relation to other places
| Place | What it shows |
|---|---|
| Island | what **is running right now** |
| Card above the panel | what **happened** and waits for the person |
| List in the side panel | what **has already taken place**. Running work disappears from it, today it is there |
| Strip on the app icon | after the island is introduced disappears for everything the island shows |
| Icons in the panel | permanent state: network, sound, microphone, camera, USB stick |

Notification cards and the expanded island have the same width, place and motion. A card does not cover the expanded island, it waits above it. This fulfills the wish that the island take over notifications: it is one place with one look. A message's text would not fit into the narrow button and would push aside the running work.

### Special states
- **Do not disturb:** the small form stays, it is silent and the person started the work themselves. The card after completion does not show.
- **Lock:** neither transfer nor names are shown. Music and ringing are already there.
- **Privacy:** never the content of a received text. A file name only in the expanded form, in the small one "12 photos". Nothing into logs.
- **Keyboard:** the panel does not take the keyboard today, hence a shortcut (proposal Super+B, collision unverified). Arrows between rows, Tab to the button, Esc closes and returns typing to the window.
- **Screen reader:** announces beginning, end and error, not every percent. The state always also in a word, not only color.
- **Reduce motion:** appears with a fade in 80 ms, the width does not change smoothly.
- **Crash:** the island is part of the shell. The work belongs to other programs and runs on, after return it announces itself again (part 6).

## 6. Technically

**Layer.** The small form is another `Tlacitko` in `Panel.qml`, first in the group on the right, so nothing to the right of it shifts. The expanded one is a window in a layer like Quick settings (`Okno.Rychle`, `Plocha`), created only on click and released after closing. The row belongs once in `vzhled/komponenty/`, progress is drawn by the existing `Ukazatel`.

**One list of activities** in C++ (`Cinnosti`): kind, name, from where, share or end time, button, sensitive. Filled by adapters of the individual sources, the look knows only the list. We create no new public interface.

| Standard | What it can do | Use |
|---|---|---|
| `org.kde.JobViewServer` | name, percentages, size, speed, cancel [19] | **main path**, also for our Files and phone. KDE programs without modification |
| `LauncherEntry` | only app and share, without text and cancel | fallback: "Telegram, 40 %". `Prubehy` done |
| freedesktop notifications [20] and portal [21] | I found no progress in the documentation; the portal knows the kind "ongoing call" | messages and results, not progress |
| MPRIS, StatusNotifier | music, background icons | no change, outside the island |

**Findings that change earlier assumptions:**
1. **Firefox does not report its progress the way we write in [16](16-store.md) and in `fronta.cpp`.** According to the source code on Linux it writes it only into a window property for X11 [22], so on Wayland apparently nothing. It is the default browser. Paths: ask Mozilla to add it; until then watch partial files in Downloads and show only "Stahuje se" (Downloading) without percentages. The KDE add-on for the browser is unverified.
2. **The progress server apparently already runs.** Document 16 says it must not yet, because Dolphin would stop showing its own windows. But `OznameniShellu.qml` has `showJobs: true` and the KDE library thereby registers the server [23]. Verify as the first thing: either progress already arrives in the list, or it gets lost somewhere.
3. After the server returns, work from KDE re-registers by itself [24]. The timer is loaded from a file. `LauncherEntry` speaks up only with the next change.

**Memory and performance.** Targets, not measurements:

| | Target | Stop |
|---|---|---|
| At rest | at most 1 MB extra, no wake-ups | over 3 MB |
| Expanded | at most 8 MB, back after closing | over 15 MB or does not return |
| Redraw during work | at most 4× a second, only on a change of a whole percent | more |
| Timer | once a minute, the last minute by seconds | otherwise |

The session has 434 of 500 MB, the reserve belongs mainly to other things.

**Motion.** The small one widens in 200 ms, the expanded one grows from the panel in 240 ms, with existing curves. Progress only moves. Nothing pulses or bounces.

**Risks**
| Risk | Defense |
|---|---|
| **Few sources, an empty ornament** (main) | stage 1 only after sources 2 and 4; do not build without them |
| A program floods the panel with messages | merging to 4× a second, at most 20 activities, one app at most 3 rows |
| A program poses as another or sends a long text | name and icon from the installed app, text without formatting and shortened |
| Cancel does not take effect | the button only for those that can cancel; without a reply within 5 s it says so |
| The island pushes out icons | first the narrow form, only then icons shrink |
| Panel crash because of third-party data | adapters in C++ with tests on damaged messages |

## 7. Stages

| # | What | Done when |
|---|---|---|
| **O0** | Verification from part 8 | every point has an answer written here |
| **O1** | List of activities; sources Store and Files; small and expanded form | scenario `ostruvek`: copying 2 GB can be followed and cancelled with the Files window closed; under 2 s nothing shows; after killing the shell it returns; memory limits hold |
| **O2** | Timer, manual backup, concurrency and "+2" | three activities at once have the right order; over an hour of timer at most 120 redraws |
| **O3** | Phone (after R3) and browser | 100 photos have one row; cancel within 1 s; downloading from Firefox is visible at least as a word |
| **O4** | Common column with notifications, cleanup of strips and list | no thing is in two places; earlier notification tests pass |
| O5 | Screen recording | once the feature is in Screenshot |

Every stage: dark and light, 1366×768 at 160 %, 4K, dock, 150 % font, keyboard, the `pamet` scenario. **After O1 a test with mum:** she recognizes without advice that something is being copied, and stops it. If not, do not continue and change the design.

## 8. What to verify before starting

1. Does the shell really hold the progress server, and what do Dolphin and Archives do then?
2. What do Firefox and Chrome from Flathub report on Wayland and does their sandbox let them to the bus?
3. Can it be learned from KWin that the screen is being shared? [02](02-behaviour.md) promises automatic Do not disturb during a film and sharing, I did not find it in the shell.
4. How much does the dock jump when the button appears?
5. The real memory of the small and expanded form.

## 9. Opponent review

| View | Objection | Result |
|---|---|---|
| **Stability** | another thing in the panel that a third-party program can bring down | no new process or interface, limits on count and frequency. The risk stays small, not zero |
| | cancelling a backup or copying by mistake | the button only after expanding. Copying keeps the finished files and says so |
| **Understandability** | mum will not notice a small button | the work does not suffer for it, she gets the result as a card. The test after O1 decides |
| | "+2" says nothing | accepted only for the rare case of three jobs, a click shows everything |
| | the word "island" | appears nowhere in the system, the screen reader says "Probíhá" (In progress) |
| **Speed, memory** | a strip on the icon would be enough | not enough: backup, phone and timer have no window and a strip cannot be cancelled |
| **Beauty** | in the panel it is not "wow" like on the iPhone | yes. The charm is in the smooth widening and in nothing being in the way. The owner wanted professional, not childish |
| | the panel fills up: island, music, icons | the longest state is on a screenshot of a small screen and fits. With many pinned apps unverified |
| **Options** | someone will want it at the top | do not offer. Two placements are double testing and a clash with the alarm |

### Check against ROZHODNUTI.md

| Decision | Design |
|---|---|
| Ordinary people; stability and understandability first | ✔ nothing at rest, texts in words |
| Frosted, no "liquid glass", transparency like the panel | ✔ colors `panel` and `vrstva` |
| Professional, not childish; `panel-roste` rejected | ✔ the panel does not change, only the button's width grows |
| Without superfluous things | ✔ seven things ruled out |
| The side panel has three parts, music and calendar belong there (**do not change**) | ✔ the island does not control music |
| Quick settings only connection, modes, brightness, sound | ✔ does not touch them |
| The panel has a uniform background, blocks looked choppy | ✔ the small form has no background of its own; green only when open, like other buttons |
| With gaps and without, dock, hiding | ✔ part 3 |
| Pop-up surfaces have a gap from the edges | ✔ 8 px |
| Layout bar at the top when dragging | ✔ B does not meet it, A does |
| Flat elements, without borders and gradients; a single radius of 8 px | ✔ without exception. Only the expanded layer has a 1 px line, as approved for layers |
| Sora font, system color only on the switched-on and primary | ✔ additionally only the progress fill, as with a slider |
| The surroundings are not darkened, surfaces grow from the button | ✔ |
| One library of elements | ✔ the row once, progress done |
| Menu like Windows 11 | not concerned |
| Shell over KWin, ordinary Linux standards | ✔ KWin unchanged |
| Memory 500 MB, nothing needlessly in the background | ✔ as a target, O1 measures |
| Store: "progress later in the island **at the top of the screen**" | **✘ the place changes, question 1** |
| The island takes over notifications, cards are temporary | **◐ one place and look, but cards remain, question 2** |
| A stranger's file is confirmed by a window | ✔ the island confirms nothing |
| Apps, icons, wallpapers, sign-in, system base, installation, backups | not concerned |

## 10. Questions for the owner

1. **May the island be at the bottom in the panel instead of at the top?** I recommend yes. At the top it would cover browser tabs and window title bars.
2. **Is it enough for notifications and the island to share place and look, and for messages to stay cards?** I recommend yes. A message does not fit into a small button.
3. **May the strip on the app icon disappear when the island shows the same?** I recommend yes, otherwise one thing is in two places.

## Sources
Read 25. 12. 2026. Without a note = page or source code read directly (some through a machine extract).

[1] https://www.macrumors.com/2022/10/02/iphone-14-pro-dynamic-island-interview/ · [2] https://learn.microsoft.com/windows/win32/api/shobjidl_core/nf-shobjidl_core-itaskbarlist3-setprogressvalue (from search results only)
[3] https://developer.apple.com/design/human-interface-guidelines/live-activities · [4] https://support.apple.com/en-my/120684 · [5] https://developer.android.com/develop/ui/views/notifications/live-update
[6] https://www.androidauthority.com/samsung-now-bar-double-apps-3580334/ · [7] https://help.aliyun.com/en/document_detail/3037956.html (description from Alibaba Cloud, not from Xiaomi)
[8] https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/liveview-create-locally (**unverified**, from search results only) · [9] https://www.windowscentral.com/software-apps/want-your-pc-to-be-a-bit-more-like-a-mac-the-dynamic-island-for-windows-just-got-a-big-update
[10] https://github.com/ramensoftware/windhawk-mods/blob/main/mods/live-update-for-windows-widget.wh.cpp (author's description) · [11] https://www.howtogeek.com/727394/how-to-pin-media-player-controls-to-a-chromebooks-bottom-shelf/
[12] https://extensions.gnome.org/extension/11268/dynamic-island/ · [13] https://develop.kde.org/hig/status_changes/ · [14] https://github.com/TheBoredTeam/boring.notch
[15] https://macsources.com/notchnook-mac-app-review/ (NotchNook and Alcove **unverified**, from search results only) · [16] https://bgr.com/tech/apples-dynamic-island-is-intrusive-and-im-still-not-a-fan (2022)
[17] https://www.androidauthority.com/apple-iphone-dynamic-island-failure-3355250/ (2023) · [18] KWin 6.6, `src/window.cpp`, `src/layershellv1window.cpp`, `src/effect/globals.h`: https://github.com/KDE/kwin/tree/Plasma/6.6/src
[19] https://github.com/KDE/plasma-workspace/blob/master/libnotificationmanager/job.h · [20] https://specifications.freedesktop.org/notification/latest/ · [21] https://flatpak.github.io/xdg-desktop-portal/docs/doc-org.freedesktop.portal.Notification.html
[22] https://github.com/mozilla-firefox/firefox/blob/main/widget/gtk/nsWindowX11.cpp and `browser/components/downloads/DownloadsTaskbar.sys.mjs` (development branch, through code search)
[23] `libnotificationmanager/notifications.cpp` and `jobsmodel_p.cpp`: https://github.com/KDE/plasma-workspace/tree/Plasma/6.6/libnotificationmanager · [24] https://github.com/KDE/kjobwidgets/blob/master/src/kuiserverv2jobtracker.cpp
