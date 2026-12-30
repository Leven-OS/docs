# 25. Wiring in Leven Connect

State: **the owner approved building on 25. 12. 2026. The service, adding a phone and receiving are built (S0 and S2 without the question "Whose is it?"). "Everyone" with LocalSend is built, see part 7a.** Preview: `docs/navrhy/2026-12-25-zima-connect/index.html`.
I read a large part of the network core and substantial parts of the desktop app in version 0.6.0, commit `802f585`, the server and Android only in the affected places. **I ran nothing**, line numbers apply to this commit. Paths without a folder are in `core/zima-connect-net/src/`.

## 1. Conclusion

- The fixes are real: of 26 earlier reservations 17 are met, 6 partly, 3 not. Z1 is met in the code, Z2 except for old installations, Z3 almost completely in the code (error codes partly), its measurement is missing.
- **We will wire in the library, not the app.** Our small service `zarizeni` runs separately, only when there is something for it, and talks to the desktop environment over D-Bus.
- **A file from your own phone is saved right away and we ask afterwards what to do with it. A stranger's is asked about beforehand.** Nothing waits for a person who has left the computer, and nothing of a stranger's is saved without "Yes".
- It is possible to start even without an app on the phone: Quick Share is in Android, it is enough to turn on "Everyone".
- Before building Leven Connect must add six things (part 9). The most serious: files from Quick Share and LocalSend can be overwritten and anyone on the network can fill up the program's memory.

## 2. Earlier reservations

✔ met · ◐ partly · ✘ no. The repository has no issues or PRs, the evidence is code, commit and test.

| # | State | Evidence and what remains |
|---|---|---|
| A1 loss from the queue | ✔ | `0176d8c`, `queue.rs:188–196`: deleted only after saving or a permanent defect. Test `queue_retry.rs:79`. Remainder: a text is confirmed as soon as the app takes it, its crash loses it |
| A2 end of receiving on a burst | ✔ | `f55486a`, `events.rs:19–25`, desktop `main.rs:253–258`. Test with 1,000 events |
| A3 device key | ✔ | `ed22809`, `lib.rs:871–886`: permissions 0600, a damaged key is an error. `identity.rs` |
| A4 damaged files | ✔ | `7a72ea5`, `safefile.rs:28–55, 105–150`: write to the side, second copy, damaged one set aside. `durability.rs` |
| A5 open defaults | ◐ | `e4f7437`, `household.rs:52`: a new pairing only files, text, ringing. Old pairings and old settings stayed open (`store.rs:300–306`, `settings.rs:19`). Does not concern us, we start clean |
| A6 link and clipboard | ✔ | `09420f3`, `offers.rs:37–43`, on the phone `3d1f053` |
| A7 local file server | ✔ | `4caff87`, `webdav.rs:67–70, 197–213` |
| B1 updates | ◐ | `941222f`: without a hash it does not install, **the signature is still missing** (`updater.rs:317`). For us it comes as a package, no matter |
| B2, B3 server password | ✔ ◐ | `ac43ebf`, `admin.rs`: code from the output, Argon2id, waiting. The page still goes over HTTP |
| B4 protocol version | ✔ | `2df28b7`, `proto.rs:131–165`, `versions.rs` |
| B5 removed device | ✘ | the household list has no expiry (`household.rs:128–138`). Connected ones are told of a change at once, without a server they learn nothing |
| B6 limits | ◐ | `c2a209a`, `links.rs:33–44` apply to the own protocol. **LocalSend reads the whole request and only then measures** (`localsend.rs:939–941`), even when the computer is hidden (`:596–603`) |
| B7 half files | ◐ | `51f709e`, `receiving.rs:41–77` own protocol only. **Quick Share writes directly under the final name** (`quickshare/mod.rs:697`), LocalSend checks neither space nor the write to disk (`localsend.rs:740–774`) |
| B8 shelf not encrypted | ✘ | `e27a3f3` only admits it. So we will not offer the shelf (polička) |
| B9 repeated delivery | ✔ | `3ea9b44`, `delivered.rs`, `replay.rs` |
| B10 public iroh servers | ✘ | `lib.rs:415`. According to iroh only for development and hobbyists [1]. An own server can be set |
| B11 permanent visibility | ✔ | `9a3a606`, `visibility.rs`. The port, however, stays open even when hidden (`localsend.rs:338`) |
| B12 licence | ✔ | `802f585`: core MPL-2.0, app GPL-3.0. The core may go into our GPL-3.0-or-later |
| C1, C2 connections and queries | ✔ | `832cd72`, `9ccbb4c`, `links.rs:226–262`, `lib.rs:617–630` |
| C3, C4 file transfer, Wayland | ✔ | `1458329`, `66893e0` |
| C5 error codes | ◐ | `7cf5fa0`, `proto.rs:359`. "Unavailable", LocalSend and Quick Share still return only English sentences |
| C6, C7 cleanup | ✔ | seven C6 commits, `77b7100` |

**Cannot be verified by reading:** condition Z3 "below 0.5 % CPU with three devices for an hour", condition D8 "100 transfers even with a full disk", memory and Quick Share with a real phone. The core tests on GitHub passed for the last commit.

## 3. What it can do and what it lacks

| | |
|---|---|
| Own protocol | iroh: QUIC with TLS 1.3, both sides prove a key. At home via mDNS, otherwise directly or through a relay that does not see the content |
| Pairing | one-time code in a QR, valid 15 minutes; or a household with its own server |
| Nearby | LocalSend (port 53317 TCP and UDP), Quick Share (same Wi-Fi only, the protocol is not published and may change) |
| What it sends | files up to 20 GB, texts, links, ringing, notifications, battery, SMS, calls, screen, control |
| For other programs | a Rust library, the interface may change between versions. **D-Bus, a command or a windowless service do not exist** |
| Data | a folder with the key, pairings and settings, files in `Stažené/Leven Connect` |
| Memory | not measured. The app carries a whole browser (WebKitGTK), the library does not |

What we lack for wiring in, verified in the code:
1. **No progress or cancelling of a transfer.** The event comes only when the file is complete (`answers.rs:200–215`).
2. **Without a server there is no "my device".** Direct pairing has `mine: false` hard-coded (`contacts.rs:55`). The phone then sends no notifications, battery, SMS or calls, because it sends them only to its own (`NotificationMirror.kt:36`, `ConnectService.kt:242`). Mum will not have a server.
3. **LocalSend and Quick Share cannot be turned off,** only hidden; after starting they listen until the program ends.
4. **Nothing prevents two copies over the same key.**
5. From a person of the household or a paired stranger it accepts a file without asking, into the folder given at startup.
6. The Android app is only an APK file on GitHub and the QR code is not a link. A phone camera will do nothing with it.

## 4. How others do it

| | What it does | The reason we take over |
|---|---|---|
| AirDrop | by default contacts only, "Everyone" for 10 minutes and it reverts by itself, the recipient confirms [2][3] | openness is a temporary state, not a setting one forgets about |
| Quick Share | Your devices, Contacts, Everyone for 10 minutes; **accepts from your own devices by itself** [4] | asking about your own photo is pointless |
| Windows, Nearby sharing | my devices or everyone; a notification "Save and open" or "Save"; over Wi-Fi only on a private network [5] | the choice of what to do with the file belongs in the notification. A café is not home |
| KDE Connect | pairing on both sides, saves to Downloads, ports 1714 to 1764 [6] | one place for files. We do not want an open port range |
| GSConnect | files can be refused per device, sends from the file manager [7] | the permission belongs to the device, not to general settings |
| LocalSend | asks by default, can receive only from favorites [8] | the same split of own and stranger |
| Huawei Share | the recipient confirms [9]; turning off after 10 minutes is stated only by a news site [10], **unverified** | the same direction |

I did not verify Phone Link at the source.

## 5. Architecture

| Variant | Advantages | Disadvantages |
|---|---|---|
| **A. Our service over the library** | no window or browser in memory, a crash does not bring down the panel, our rules and texts, the engine can be replaced | we write and maintain a small program, the library changes its interface |
| B. A service `zima-connectd` in the Leven Connect repository (proposal from [5](05-zima-connect.md)) | one author for everything | our rules, folders and D-Bus would live in another project, every change through two releases |
| C. The ready-made app in the background | least work | a second window, second settings, browser memory, own updates |
| D. The library directly in the shell | no D-Bus | a network crash brings down the panel, contradicts [4](04-architecture.md) |

**Recommendation: A.** Compared with document 5 it changes only where the program lives: with us in `platform/sluzby/zarizeni`, as document 4 already says. The library version is pinned to a commit and recorded in [22](22-dependencies.md), we approve a new one. General things (progress, cancel, turning off) belong in Leven Connect, they serve Windows and Android too.

```
Quick settings · notifications · Shelf · Files · Settings
                    │ D-Bus <ID>.Devices1
        service zarizeni (Rust, for the signed-in person)
                    │ zima-connect-net, pinned version
   own protocol · LocalSend and Quick Share (only when needed)
```
**Who decides:** the service makes the safe decision even without the shell (save own, reject a stranger's). The shell only shows and passes on clicks.

### When it runs
| State | What runs |
|---|---|
| Off, or nothing paired | **nothing**, not even listening. Only D-Bus on a click starts it |
| My devices and at least one paired | the service without LocalSend and Quick Share |
| Everyone, or the "Send to whom" picker | nearby as well, until the person turns it off or closes the picker |
| Guest, switched person | no, two people would take each other's port |

Memory ceiling **40 MB, unacceptable 60**, guarded by the `pamet` scenario. It is a target, not a measurement; today the session has 395 of 500 MB. When it does not fit, the cause is sought, the ceiling is not raised. At rest no wake-up every second.

### Interface `Devices1`
The base from [5](05-zima-connect.md), with changes: `Mode` (off, mine, everyone until when), `SetOwner(id, mine)`, `Pending()` and `Done(id)` for things the person has not seen yet, `Transfers()` with share, speed and group, `CancelTransfer`, `AnswerOffer(id, ano)`. Errors only as codes, the desktop environment writes the sentences.

### When something goes wrong
| Situation | What happens |
|---|---|
| Service crash | systemd starts it again, three times a minute and no more; the panel shows "Sdílení se nepodařilo spustit, Zkusit znovu" (Sharing could not be started, Try again). A file in progress disappears, sending starts again |
| Shell crash | receiving keeps running, the shell takes `Pending()` after start. A received text is until then on disk for that person only |
| Sleep | during a transfer the computer does not fall asleep by itself. A closed lid applies, the transfer is interrupted and after waking sending is repeated |
| Network change | the connection is re-established, the "Everyone" choice stays |
| Full disk | rejected beforehand, sender and recipient see it with a way to Free up space |
| Interruption | the half file (`.part`) is deleted. The protocol cannot resume in the middle, it is sent whole again, at most three times |
| Two transfers at once | own ones run side by side. With LocalSend a second stranger gets "busy" (`localsend.rs:666–673`) |
| Second copy (the app from GitHub) | folder lock, the service says "Zařízení používá jiná aplikace" (Another app is using Devices) |

## 6. Receiving

### When to ask
| From whom | Before saving | After saving |
|---|---|---|
| **My device** | does not ask, saves to Downloads | card: Open · Show in folder · More |
| **A family member, paired** | asks the first time, may choose "Od Petra vždy přijmout" (Always accept from Petr) | the same card |
| **A stranger nearby** (only with "Everyone") | always **a window in the middle**: who, what, size and for Quick Share a four-digit code | the same card |

**The question window** has the form and behavior of the installation request and the administrator password request (`aplikace/obchod/potvrzeni`), it is not a notification:
- Reject and Accept, the primary one on the right. It does not take the keyboard by itself and for the first half second does not react to a click, so that someone just typing does not click it away. Esc rejects.
- Only one at a time, others wait behind it. After the second rejection in a row it offers "Turn off sharing", so that a stranger cannot flood the screen with windows.
- Confirmed by clicking. No password, fingerprint or face needed, these are not administrator rights.

**Cards** (done, progress, link, text) are a temporary form. The service sends the thing, the progress and the offered actions through one interface and today `RadekOznameni` draws them; the island will later replace it without changing the service.

- **More:** Save elsewhere, To Shelf, Copy, Delete. Three choices at once are enough, five would be a wall.
- **Several files** are one card: "12 photos from Jana's phone", Show in folder. The service puts them together as long as Leven Connect does not send them as a whole.
- **Large file:** after 2 s a card with progress and Cancel, then it changes into the finished one.
- **Link:** shows the web address, an Open button. **Text:** Copy, To Shelf. The content of the text is not shown, it may be a password; "Show" reveals it.
- Copying texts from my devices automatically: a choice in Settings, off by default.

### When the person is not there
| Situation | Own | Stranger's |
|---|---|---|
| Nobody reacts | saved, the card goes into the list after 6 s | rejected after 60 s, "Someone wanted to send 3 files" stays in the list |
| Do not disturb, full screen | saved quietly, list only | rejected during screen sharing and presentation, otherwise stays only in the list and is rejected after 60 s: a window does not pop up over a film or game |
| Locked | saved, only a count on the lock | rejected, the "Everyone" choice stays after unlocking |
| Signed out | the service does not run, the phone says "unavailable" | the same |

A stranger's window waits 60 s and does not count down the remaining time, so as not to pressure.

### Dangerous files
- A received file never gets execute permission and **never opens by itself**.
- For programs and scripts (`.exe`, `.msi`, `.AppImage`, `.deb`, `.desktop`, `.sh`, `.jar`…) the main button is not Open but Show in folder, and the card says "Je to program. Otevřete ho, jen když ho čekáte." (It is a program. Open it only if you expect it.) Further [18](18-downloaded-installers.md) applies. The type is recognized by content and name.
- The file gets a mark of where it came from, so that Files recognizes it too.
- The name is cleaned of characters that reverse text direction: a program `….exe` could otherwise pose as a picture `….jpg`.

## 7. Where the person meets it

**Quick settings.** A **Sharing** tile, under the name the state: "Off", "My devices", "Everyone". A click opens details in place as with the sound choice; three states cannot be switched with one click without the person guessing.
- Off · My devices · Everyone (LocalSend and Quick Share). Below it Send file and More settings.
- "Everyone" applies **until the person turns it off** (the owner decided). The whole time there is a symbol in the panel and a click on it turns it off. After sign-out and restart it starts at "My devices" again, so that an open computer is not forgotten.
- **Tiles can be scrolled** by pages with the wheel, finger and arrows, dots on the right show the page. The six most important are on the first, Window gaps on the second. The volume slider and the bottom row stay in place.
- **Public network** (zone from Settings › Protection): "My devices" works, but the computer does not announce itself on the network. At "Everyone" it says "Uvidí vás každý v síti Kavárna" (Everyone on the Café network will see you).
- Turning off only LocalSend, or only Quick Share, permanently is possible in Settings. In quick settings mum would not have to read it.

**Sending.** One "Send to whom" window for all places: at the top my devices, below them nearby, which is searched only while the window is open.
- Files and Photos: right click and Share. A folder is first packed into a ZIP.
- Shelf: a **My devices** row at the bottom, sends by dragging or clicking. It can also be dragged over the Shelf button in the panel.
- Clipboard: Send on an item. Nothing is sent by itself.
- Phone off: "Pošle se, až se telefon objeví." (It will be sent when the phone appears.) The computer holds it at most 7 days and only while running, the card says so. If the original disappears meanwhile, it is reported.

**Progress.** The service emits the established `LauncherEntry` signal under its own name, `Prubehy` already reads it. The strip is drawn on the Shelf button. The card takes words and speed from `Transfers()`. The future island gets the same, it is not being built.

**Adding a phone**, three steps: 1. QR for the app. 2. QR for the connection, beside it "Don't have the app? A file can be received without it too". 3. "Připojeno: Telefon Jana. Čí je?" (Connected: Jana's phone. Whose is it?) **Můj** (Mine) / **Někoho jiného** (Someone else's). Nothing more, permissions only at first need. The numeric code is under "It cannot be scanned".

**Settings › Devices › Phone and sharing.** At the top the state and three choices, then the list of devices, Add phone. For a device: whose it is, what it may do (files and texts, notifications, ringing), Ring, Remove. Under the More row: where to save, copy texts automatically, LocalSend, Quick Share, name nearby, connection outside home too.

**Notifications from the phone.** Off by default. They show like others, with the phone's name, only a count on the lock, and can be muted separately. As long as Leven Connect does not send their number, they cannot be deleted or replied to from the computer. Android 15 hides sensitive notifications from other apps [6].

## 7a. "Everyone" as built (29. 12. 2026)

**LocalSend is the library's** (`zima_connect_net::localsend`), used by `platform/services/devices/src/strangers.rs`; the window, tile, panel symbol and settings are ours. The library was fixed for it at commit `1da9858`: it presents the client certificate the official app (1.19.1) requires, limits requests (B6), writes a file aside and checks space (B7) and listens on nothing while hidden. The same library serves the Leven Connect apps, so they get the fixes too. The protocol is [LocalSend v2](https://github.com/localsend/protocol), checked against the source of the official app. Quick Share is unchanged, so its parts of B6 and B7 remain.

- Off by default. The port (53317) is open only while "Everyone" is on; the choice lives in the runtime folder, so it ends with the session.
- Nothing is written before "Yes". A file is written aside and renamed only when whole; size, count, name, time and connection limits; 100 MB of disk stays free.
- The question, the panel symbol, the quick settings tile (Off · My devices · Everyone) and the row in Settings work as described above.
- Tried: `tools/test-linux/trial-nearby.sh` (both directions against the official command line client on a private virtual network), `scenario-nearby.sh` (clicking).

Not as designed yet:
- Quick Share is not built, so there is no four-digit code.
- There is no "Send to whom" window. Nearby devices are among the Shelf, clipboard and Calendar targets for as long as "Everyone" is on; the Shelf shows only the first two targets.
- No card with progress and Cancel for receiving; outgoing has the card.
- Under Do not disturb and full screen the refusal note appears after the 60 s, not at once.
- The warning naming the public network is missing; the text in Settings says that anyone on the same network sees the computer.
- The firewall ports are opened by the existing helper when the ports change, not for 10 minutes at a time: after a crash of the service they stay allowed until the next change.
- The tile has no "Send file" entry.

## 8. Security and privacy

| Threat | Defense | What remains |
|---|---|---|
| A stranger on the same network sends unsolicited things | hidden without "Everyone", always a question in a window, one window at a time, after two rejections an offer to turn off | while "Everyone" is on, the computer is visible on the network |
| Poses as someone ("Mum") | for a stranger always "calls themselves", a code with Quick Share | LocalSend does not verify identity |
| Floods the program | limits in the library, memory ceiling on the service | a hole today, R1 |
| A planted program | part 6, no opening by itself | the person can run it themselves |
| A stolen phone | Remove in Settings applies at once | in a household, switched-off devices learn it later (B5) |
| Tracking the computer by a permanent number | does not announce itself on a public network | with "outside home" on, the relay sees address and time |
| Another program of the same person | Flatpak must not access the interface, SMS and screen only after confirmation | a program outside Flatpak has the same rights as the person, D-Bus will not stop it |

- **Firewall:** *(corrected after measurement 25. 12.)* the own protocol also needs an open port: without it neither a new nor a paired phone can reach the computer. `platform/sluzby/zarizeni/ochrana` opens it, and with it also discovery on the network (mDNS): otherwise a paired phone does not find the computer (test in the image 25. 12.). If the person turns it off in Settings › Protection, it is not turned on again. For "Everyone" 53317 and the Quick Share port are always opened for 10 minutes and the service extends the time while the choice applies; when it crashes, firewalld closes them itself [11]. A small helper that can only do these ports opens them, otherwise it would want the administrator password. **Unverified** whether Quick Share and mDNS pass the "In public" zone.
- **Service rights:** no administrator, writing only into its own folder and Downloads, no new privileges, memory ceiling. Never content, file names or pairing code into logs.
- **Internet:** "outside home" is off by default, because today it goes through public iroh servers. Settings lists it among the things that reach outside ([6](06-quality.md)).

## 9. Brief for the Leven Connect repository

By importance. R1 to R6 before our building, others in parallel. Nothing sent to GitHub.

| # | Brief | Done when |
|---|---|---|
| **R1** | LocalSend: limit the request size **while reading** (today only after it, `localsend.rs:939`), number of connections and time; hidden does not respond. The same for the local file server | a 1 GB request from a stranger does not raise memory by more than 5 MB, test of hidden and visible |
| **R2** | LocalSend and Quick Share save through `Receiving` like the own protocol. Today two identically named files at once get the same place and one disappears (`localsend.rs:740`, `quickshare/mod.rs:742`) | two `IMG_1.jpg` in one shipment = two complete files; killing in the middle leaves no half; a full disk is rejected beforehand |
| **R3** | Progress and cancel: event start, share at most 4× a second, end with a code; `cancel(id)` on both sides, also for LocalSend and Quick Share | cancel within 1 s, nothing remains, the other side knows |
| **R4** | `stop()` for LocalSend and Quick Share, a fixed Quick Share port in settings | after `stop()` no port is open |
| **R5** | "My device" without a server too: a choice at direct pairing, is saved and told to the other side | notifications and battery work without a server, not for a paired stranger |
| **R6** | Lock of the folder with the key | a second launch ends with an understandable error |
| **R17** | `shutdown()` does not close the port, it stays open until the program ends (measured). So on our side the service exits after turning off | after `shutdown()` no port is open |
| R18 | A fixed port of the own protocol in settings | the firewall can be set once and permanently |
| R7 | A question before accepting: the app answers yes, no or a different folder; plus the number and count of files of the whole shipment | a paired stranger without an answer saves nothing; older versions keep working |
| R8 | Confirm a text only after the app takes it | killing the app between receiving and saving does not lose the text |
| R9 | Error codes everywhere: unavailable, rejected, busy, full disk | no decision based on a sentence |
| R10 | Clean names of characters reversing text direction and a leading dot (`receiving.rs:92`) | a program does not show as a picture |
| R11 | Announcing on the network can be turned off at runtime (the mDNS library can [12]), `internet` too | the device number is not in a network capture |
| R12 | Send an open file, not only a path | a file from a sandboxed app goes through |
| R13 | QR as a web link that opens the app directly; publishing in an app store. Separate SMS and all-files access, otherwise Google Play will apparently refuse | mum connects with just the phone camera |
| R14 | Notification number and its cancellation, later reply | deleted on the phone disappears on the computer too |
| R15 | Expiry of the household list (B5), resuming an interrupted file, encrypted shelf (B8), release signature (B1) | according to [5](05-zima-connect.md) |
| R16 | Measure memory and CPU of the library alone, three devices, an hour | the number in README, below 0.5 % CPU |

## 10. Stages

| # | What | Done when (scenario) |
|---|---|---|
| **S0** ✔ | Experiment: an empty service over the library. **Measured 18 MB and 0.08 % CPU over 2 minutes with two devices, not an hour with three** | measured memory below 40 MB and CPU below 0.5 % over an hour. **Above 60 MB we stop** |
| **S1** | Receiving from nearby: service, tile, question, card after saving (after R1 to R4, R6) | `sdileni-okoli`: Yes saves, No and 60 s without an answer nothing; the window cannot be clicked away by typing; after turning off no port or process; a locked computer rejects. Manually a real Android |
| **S2** | Adding a phone, receiving from your own, Settings (after R5; the choice "Someone else's" only with R7) | `sdileni-telefon`: pairing, saving without a question, a text does not show content, a program does not have Open. **100 transfers with a full disk, a crash of the service and shell: nothing is lost** (D8) |
| **S3** | Sending from Files, Photos, Shelf and clipboard, holding | `sdileni-odeslat`: a switched-off phone gets the file after switching on, a disappeared original is reported, cancel within 1 s |
| **S4** | Notifications from the phone, battery, ringing (R14) | `sdileni-oznameni`: only a count on the lock, muting one phone does not mute another |
| **S5** | Outside home, home server | home server done 25. 12. (only at home and via own server); outside home after deciding about servers; off = no connection outward |
| S6 | SMS, calls, phone screen | according to interest, own design |

Every stage: screenshots in dark and light, 1366×768, 4K and 150 % font, keyboard operation, the `pamet` scenario. In tests the phone is played by `examples/device.rs` from the repository. Four people out of five must connect a phone without advice.

## 11. Opponent review

| Objection | Result |
|---|---|
| **Stability:** the repository had 35 commits in two days and does not promise its interface | pinned version, own `Devices1`, S0 as a gate. KDE Connect stays as a replacement |
| Quick Share is reverse-engineered, Google can change it | it is not the only way. When it fails, the card says "Try it through the app" |
| Holding sent items promises what a switched-off computer cannot fulfill | the card says the computer must be running; 7 days and done |
| **Understandability:** the owner wanted it to ask what to do with the file | it asks, only after saving. Asking beforehand would mean an undelivered photo when leaving the desk |
| Three states, two technologies and devices are too much for mum | LocalSend and Quick Share are named only by Settings › More. The tile has three sentences |
| "Whose phone is it?" is an extra question | without it we do not know whom to trust. It has two answers and is never repeated |
| **Speed and memory:** another permanent service | runs only with a paired device, nearby only for a while |
| Searching nearby reveals the computer's name even when it is hidden (`localsend.rs:417`) | searched only with the Send to whom window open, on a public network only after a click |
| **Beauty:** a seventh tile leaves a hole in the grid | tiles scroll by pages, nothing disappears (the owner decided) |
| Open until the person turns it off invites forgetting | a permanent symbol in the panel, a question for every file, back after sign-out. AirDrop and Quick Share have 10 minutes, the owner does not want that |
| A window in the middle disturbs more than a notification | only for a stranger and only when the person turned it on; does not pop up during a film, game or Do not disturb |
| Progress on the Shelf icon confuses when nothing is being shelved | kept: sending goes from there and received things can be sent there. The test with people will check |
| **Options:** who wants to always be asked? | for each device a choice "Always ask", off the main page |

Ruled out: automatic opening of received things, a shared clipboard by itself, a shelf on the server, a separate window for transfers.

**Comparison with ROZHODNUTI.md:** the island is not being built · quick settings is one surface without headings and dividers, tiles separate · the side panel still has three parts · color only on the switched-on and the primary · the more complex only after clicking · nothing in the background without a reason. **One departure:** the service lives with us, not in Leven Connect.

## 12. What the owner decided and what remains

The owner 25. 12. 2026: likes the design, with four changes. The island will in time take over notifications, cards are temporary. A file that has to be confirmed asks with a window like the administrator password. "Everyone" applies until turned off, not 10 minutes. Quick settings may scroll.

Remaining: first version only at home (I recommend), or also remotely through servers somebody has to pay for? Until decided, only home is counted on.

## Sources
Read 25. 12. 2026.
[1] https://docs.iroh.computer/iroh-services/relays/public · [2] https://support.apple.com/guide/security/airdrop-security-sec2261183f4/web · [3] https://support.apple.com/en-us/119857
[4] https://support.google.com/android/answer/9286773 · [5] https://support.microsoft.com/en-us/windows/share-things-with-nearby-devices-in-windows-0efbfe40-e3e2-581b-13f4-1a0e9936c2d9 · [6] https://userbase.kde.org/KDEConnect
[7] https://github.com/GSConnect/gnome-shell-extension-gsconnect/wiki/Features · [8] https://github.com/localsend/localsend, favorites only from search results: https://localsend.org/changelog · [9] https://consumer-tkbdownload.huawei.com/ctkbfm/applet/simulator/en-gb15773480/index.html (from search results only)
[10] https://www.huaweicentral.com/new-update-adds-10-minutes-auto-shutdown-for-huawei-share/ (from search results only) · [11] https://firewalld.org/documentation/man-pages/firewalld.dbus.html (`addPort` with a time) · [12] https://docs.rs/iroh-mdns-address-lookup/latest/iroh_mdns_address_lookup/struct.MdnsAddressLookupBuilder.html (`advertise`)
