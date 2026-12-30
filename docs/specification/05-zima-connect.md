# 5. Leven Connect: code analysis and integration

State as of 23. 12. 2026, version 0.5.5, commit `b037859`. I read the core, the server, the desktop app and part of the Android app. **I ran nothing and changed nothing in the repository.** Line numbers apply to this commit.

## Verdict

**We will use the network core, not the window.** `zima-connect-net` has a good design: direct encrypted connection, a household with signed rules, a sealed queue for devices that are off. KDE Connect has no such combination. It is not ready for the public yet: I found a place where a file can be lost, and defaults that are too open.

The desktop environment must not depend on it. There are no devices in P1, they come in P2 once points Z1 to Z3 are met.

## What to use

| Part | Where in our desktop |
|---|---|
| Pairing by code, `Node` and events | Devices service |
| Sending files and text, queue for offline devices | Shelf |
| Shelf (polička) on the home server | Shelf, "Home" tab |
| Battery, ringing | My devices |
| Notifications, SMS, calls | our notifications |
| People and their colors | who sent what |
| LocalSend and Quick Share | "Nearby devices", turned on for a while |
| Phone files | file manager, P3 |
| Phone screen | separate window, P3 |

We will not use the Tauri window, its own updater, the tray icon or its notifications. We already have all of that.

## What to fix

### A. Before any wiring

| # | Finding | Where | Fix |
|---|---|---|---|
| A1 | **A file from the queue is lost.** The recipient confirms receipt even when saving failed, for example because of a full disk. The server then deletes the only copy | `lib.rs:1467–1474` | confirm only success and permanent rejection. On a temporary error leave it on the server |
| A2 | **The computer stops receiving.** With a burst of over 64 events the loop in the desktop app ends and does not start again. Android handles this state | `main.rs:121, 150, 217`, `lib.rs:367` | distinguish "I am lagging" from "end", after lagging load the state again |
| A3 | **The device secret key** is stored without restricted permissions. When it is damaged, a new one is silently created and all pairings stop being valid | `lib.rs:2289–2298` | permissions 0600, damaged key = error, not a new key |
| A4 | **Damaged file = silent reset.** A power failure during a write deletes the household or the pairings | `hub.rs:97, 134`, `store.rs:24, 29`, `lib.rs:2284` | write to the side and rename, backup, report the error |
| A5 | **Control of the computer is on from the start** and direct pairing allows absolutely everything | `settings.rs` (`allow_remote`), `lib.rs:823` | control, SMS, screen and files off, to be turned on per device |
| A6 | A received link opens by itself and a text overwrites the clipboard by itself | `main.rs:220, 281` | a notification with an Open or Copy button. Automatically only for own devices after permission |
| A7 | The local server with the phone's files has no password or address check. Any program and another user of the computer can read them | `webdav.rs:52, 179` | a random key in the address and a check of the Host header, later replace entirely |

### B. Before a public release

| # | Finding | Where | Fix |
|---|---|---|---|
| B1 | An update verifies only a hash from the same place as the file. Whoever takes over the account takes over all devices. The desktop continues even when the hash is missing | `updater.rs` (`download`), `update.rs` | signature with a key outside GitHub, missing hash = stop. On Linux only via packages |
| B2 | The server's admin password goes to whoever opens the page on the network first | server `main.rs`, `setup` | a one-time code from the server's output |
| B3 | The password is protected by 50,000 rounds of SHA-256, the brake on guessing does not prevent concurrent attempts. The page runs over HTTP | ibid., `hash_password`, `login` | Argon2id, per-address limit, HTTPS |
| B4 | An unknown request ends the connection. Older and newer versions stop understanding each other | `lib.rs:48`, `proto.rs` | exchange version and capabilities at the start |
| B5 | A removed device stays trusted until the others download the change. Without a server indefinitely | `lib.rs` (`authorize`), `household.rs` | expiry of signed data and a warning about old data |
| B6 | No limit on connections and no timeout for sending a request | `lib.rs` (`handle_incoming`) | limits and a 10 s timeout |
| B7 | A file being received is written directly under its final name. After a crash a half remains that looks complete | `lib.rs:1387, 1530, 2229` | a `.part` suffix and rename, as LocalSend already does. Check the space beforehand |
| B8 | The shelf (polička) is not encrypted on the server, the queue is | `shelf.rs` | encrypt for the devices of that person. Until then say so in the interface |
| B9 | The server can redeliver an old queue item | `lib.rs` (`open_entry`) | remember delivered numbers |
| B10 | Relies on public iroh servers. According to their documentation they are not for production use [1] | `lib.rs` (`presets::N0`) | paid shared ones or two of our own |
| B11 | LocalSend and Quick Share are visible all the time, even in a café, and a request pulls the window to the front | `settings.rs`, `main.rs` | visible for 10 minutes on demand, notification only |
| B12 | README and LICENSE say GPL-3.0, the core says MPL-2.0 | `core/Cargo.toml:8` | see Licence below |

### C. Speed and maintenance

| # | Finding | Where | Fix |
|---|---|---|---|
| C1 | Every request opens a new connection, even every mouse movement. On top of that the window tries all devices every 5 s | `lib.rs:1607`, `+page.svelte:154` | one persistent connection per device, state taken from it |
| C2 | A query to the server every 45 s even with no work | `lib.rs:52` | the server announces a change itself |
| C3 | Phone files go in chunks as text (base64 in JSON), about a third larger | `localfs.rs`, `proto.rs` | transfer directly, as with sending |
| C4 | Mouse control uses X11. On Wayland it does not reach native windows | `remote.rs`, `Cargo.toml:29` | the RemoteDesktop portal, the user confirms it |
| C5 | Errors are English sentences and the code makes decisions based on one of them | `lib.rs` (`sync`) | error codes, texts only in the interface |
| C6 | `lib.rs` has 2,343 lines, the same request-and-response block four times | `lib.rs` | split: connection, household, queue, devices |
| C7 | Nobody uses `zima-connect-core` and its description presents a different protocol as the real one | `core/` | remove. Rewrite README and docs to match reality |

Caution about encryption: it uses established libraries, but its own composition. This is my analysis, not a security audit. The queue is encrypted with a static device key, so its theft also reveals previously captured items. An independent expert should see the design before release.

## How it will be wired

```
Shelf, Notifications, Settings (our shell)
        │  D-Bus, interface Devices1
Devices service ── zima-connect-net ── phone, computer, home server
```

- A new program `zima-connectd` in the Leven Connect repository: only the core and D-Bus, no window. It starts only when there is a paired device or the user is adding one.
- The interface is ours and described in our repository. If Leven Connect does not hold up, an adapter to KDE Connect will implement the same interface.
- The Tauri window stays for Windows and other desktops. It is not installed on our desktop. Two copies with the same key must not run at once, a folder lock enforces this.
- The D-Bus session does not protect against programs of the same user. SMS and screen therefore require confirmation in our window, Flatpak must not access the interface.

### Proposed `Devices1` interface

```xml
<interface name="<ID>.Devices1">
  <property name="Version" type="u" access="read"/>
  <property name="State" type="s" access="read"/>        <!-- off, starting, ready, error -->
  <property name="NearbyVisibleUntil" type="t" access="read"/>
  <method name="ListDevices"><arg type="aa{sv}" direction="out"/></method>
     <!-- id, name, kind, owner, ownerHue, mine, online, battery, charging, can(as) -->
  <method name="StartPairing"><arg name="code" type="s" direction="out"/><arg name="expires" type="t" direction="out"/></method>
  <method name="Pair"><arg name="code" type="s" direction="in"/><arg name="id" type="s" direction="out"/></method>
  <method name="Unpair"><arg name="id" type="s" direction="in"/></method>
  <method name="SendFiles"><arg name="id" type="s" direction="in"/><arg name="files" type="ah" direction="in"/><arg name="names" type="as" direction="in"/><arg name="transfer" type="s" direction="out"/></method>
  <method name="SendText"><arg name="id" type="s" direction="in"/><arg name="text" type="s" direction="in"/><arg name="transfer" type="s" direction="out"/></method>
  <method name="CancelTransfer"><arg name="transfer" type="s" direction="in"/></method>
  <method name="Ring"><arg name="id" type="s" direction="in"/><arg name="on" type="b" direction="in"/></method>
  <method name="SetPermission"><arg name="id" type="s" direction="in"/><arg name="what" type="s" direction="in"/><arg name="allowed" type="b" direction="in"/></method>
  <method name="SetNearbyVisible"><arg name="seconds" type="u" direction="in"/></method>
  <method name="AnswerOffer"><arg name="offer" type="s" direction="in"/><arg name="accept" type="b" direction="in"/></method>
  <signal name="DeviceChanged"><arg type="a{sv}"/></signal>
  <signal name="DeviceRemoved"><arg type="s"/></signal>
  <signal name="TransferChanged"><arg type="a{sv}"/></signal>  <!-- transfer, state, done, total, error -->
  <signal name="Received"><arg type="a{sv}"/></signal>         <!-- from, kind, path or text -->
  <signal name="OfferReceived"><arg type="a{sv}"/></signal>    <!-- offer, from, pin, files -->
</interface>
```

Files are passed open, not as a path, so that they can be sent from sandboxed apps too. `state`: `sending`, `delivered`, `queued`, `failed`. Errors as codes: `Offline`, `NotAllowed`, `NoSpace`, `TooLarge`, `CodeExpired`, `Internal`.
SMS, calls and the shelf (polička) get their own interfaces when their turn comes.

### What the person will see

- **Add a phone:** QR code, a link to the app, "Připojeno: Telefon Jana" (Connected: Jana's phone). Nothing more. Permissions only at first need.
- **Send:** drag onto the phone in the Shelf. "Posílám" (Sending), "Doručeno" (Delivered), "Dorazí, až se telefon připojí" (It will arrive when the phone connects).
- **Without a home server:** "Telefon teď není dostupný. Zkusit znovu, až bude?" (The phone is not available now. Try again when it is?) We will offer to hold it on the computer.
- **Received:** a notification with a preview, Open, Show in folder. Saved into Downloads.
- Only Settings and the phone app show the name Leven Connect.

**Android limits:** a background app must not read the clipboard, so phone → computer requires one tap. Computer → phone can be automatic. Google Play allows SMS and calls only with an exception. One exists for companion device apps, but it has to be requested and is not certain [2].

## Order of work

| Step | Content | Done when |
|---|---|---|
| Z1 | A1 to A4 | tests: full disk, 1,000 events at once, damaged files. Nothing is lost |
| Z2 | A5 to A7, safe defaults | a newly paired device can do only files, text and ringing |
| Z3 | B4, C1, C2, C5: persistent connection, version, error codes | at rest under 0.5 % CPU with three devices for an hour |
| Z4 | `zima-connectd` and `Devices1` | the Shelf sends a file to the phone and back, the panel does not notice a service crash |
| Z5 | the other B points, signatures, own servers, audit | first public release |
| Z6 | SMS, shelf (polička), then phone files and screen | according to interest |

Z1 and Z2 make sense on their own too, they help today's users of the app as well.

## Licence and name

- **Licence:** all of it GPL-3.0-or-later, same as the desktop. MPL-2.0 for the core would make sense only if you wanted closed apps to use it too. Check third-party libraries with the `cargo deny` tool. If anyone else has contributed to the repository, they must agree.
- **Name: I recommend renaming before a public release.** The maker of ZimaBoard servers and the ZimaOS system (IceWhale) has filed ZIMA trademark applications for computers and network storage [4]. Moreover your app is packaged directly for ZimaOS, so confusion is easy. I have not verified whether the marks were registered and where they apply. A lawyer should assess it.

## Sources

1. [iroh: public servers](https://docs.iroh.computer/iroh-services/relays/public), [shared servers](https://docs.iroh.computer/iroh-services/relays/shared)
2. [Google Play: SMS and calls](https://support.google.com/googleplay/android-developer/answer/10208820?hl=en)
3. [Leven Connect](https://github.com/jirkacepelka/zima-connect), [enigo 0.3, optional Wayland support](https://crates.io/crates/enigo/0.3.0)
4. [Justia: IceWhale trademark applications](https://trademarks.justia.com/owners/shanghai-icewhale-technology-limited-4701136)

Sources 1, 2 and 4 read through search results.
