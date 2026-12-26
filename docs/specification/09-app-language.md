# 9. Design language of the apps

Every app of ours looks and behaves according to this. Values are in [tokens.json](tokens.json), basic rules in [1. Design system](01-design-system.md). What is not here is solved the same way as in the Settings app, nothing new is invented.

## Character

A tool, not a toy. A calm surface, precise alignment, one accent. The professional impression comes from nothing being extra:

- **Uniform surfaces.** One bar or panel has one background. It is not divided into differently colored blocks.
- **Green is the selected, switched-on or main thing.** Nothing else.
- **One corner radius** everywhere, even for an element inside an element.
- **One axis.** Texts below each other start on the same vertical line, even when they have different icons.
- **Data comes first.** Controls give way to content: in video and PDF they hide, in files they are muted.
- **No ornaments:** gradients as decoration, colored function icons, large empty tiles, welcome pictures, emoji.

## Window construction

```
┌ decoration 42 px: title centered, Hide · Maximize · Close ──┐
├ toolbar 48 px ──────────────────────────────────────────────┤
│ side 208 px│ content (side reaches the top, beside toolbar)  │
│            │                                                │
├────────────┴ status bar 32 px (only when it has something) ─┤
```

| Part | Background | Rule |
|---|---|---|
| Toolbar | `pruh` | on the left movement (back, forward), in the middle where I am, on the right search and "More". At most seven elements |
| Side | `bokPlocha`, lighter, over the full height of the window | navigation. Below 720 px width it hides and a button opens it |
| Content | `plochaHorni`, almost opaque | lists, pages, pictures. Legibility must not depend on the wallpaper |
| Status bar | `pruh` | count, selected, progress. Never buttons |
| Card above content | `zvednute` | menu, dialog, search in a document |

Smallest window 640 × 420. An app remembers the window size and the last view options, never the position (KWin controls it).

## Elements

All are in the shared library, the list is in [1. Design system](01-design-system.md#shared-library). There is only one primary button in a window. A menu has at most ten items, the destructive one is last and separated by a gap.

## Behavior

- **Opening:** the window shows at once with a skeleton, content flows in. Waiting over 300 ms has a progress indicator, over 5 s also "Cancel".
- **Long work never in the drawing thread.** Neither copying 10 GB nor a PDF with thousands of pages freezes the window.
- **Undo** instead of asking. We ask only about what cannot be undone (delete permanently, overwrite).
- **An error** says what failed, why and what now. It shows where it arose and stays until the person closes it.
- **Empty state:** one sentence and one action, at the top left of the content, without a picture.
- **Selection:** click selects, double-click opens, Ctrl adds, Shift a range, dragging in empty space a selection rectangle.
- **Full screen** (video, presentation): controls disappear after 2 s without mouse movement.
- **Drag and drop** between apps works everywhere a file is visible.

## Common shortcuts

| Shortcut | What it does |
|---|---|
| Ctrl+O, Ctrl+W, Ctrl+Q | open, close window, quit |
| Ctrl+F, Esc | search, close search or menu |
| Ctrl+Z, Ctrl+Shift+Z | undo, redo |
| Ctrl+plus, minus, 0 | zoom in, zoom out, default |
| F11 | full screen |
| Alt+arrows | back and forward in history |
| Menu or Shift+F10 | right-click menu |

Every action can be done by keyboard and has a name for the screen reader. Focus is visible only during keyboard operation.

## What an app is built from

- **Core in Rust**, look in the QML module `Vzhled`, connection through the `cxx` library and a thin bridge in C++. (CXX-Qt rejected: for CMake it needs further tools outside Ubuntu and crates.io and it would tie the core to the Qt version.) Apps then look the same as the rest of the environment and change with Settings at runtime, while work with files and data is fast and safe.
- Rejected: Slint, iced and GTK. Each would mean writing the whole look a second time and they could not do a blurred window or shared elements.
- We do not build from scratch what the Linux world already does well: video is played by **mpv** (libmpv), PDF is drawn by **Poppler**, thumbnails, trash, mounted disks and default apps go through freedesktop standards.
- Each app is its own program in the folder `aplikace/<jméno>`: `jadro/` (Rust without Qt, with tests), `src/` (bridge to QML), `qml/`, `preklady/`.
- Texts have English as the source, Czech in `preklady/*_cs.ts`. Colors, spacing and fonts only from `Tokeny`.
- Budget: window within 400 ms, 0 % CPU at rest, up to 120 MB of memory with no content open. These are targets, not measured.

## Files

```
│ ‹ › ↑ │ Home › Documents › Contracts          │ ⌕ │ ▦ ☰ │ ⋯ │
│ Home        │ Name             Modified        Size         │
│ Desktop     │ 📁 Contracts     yesterday 14:20 3 items      │
│ Documents…  │ 📄 nájem.pdf     12. 12. 2026    240 kB       │
│ Trash       │                                               │
│ Disks       │                                               │
├─────────────┴ 24 items, 2 selected (1.2 MB) ────────────────┤
```

- The path consists of clickable parts, a click in empty space (or Ctrl+L) turns it into text. Views: list and grid, remembered per folder.
- Renaming in place (F2), new folder, copy, cut, paste, trash, undo. A conflict offers Replace, Skip, Keep both.
- Copying has progress in the status bar and can be cancelled. A half-written file never pretends to be finished: it is written aside and renamed only at the end.
- A folder refreshes itself when something in it changes. Hidden files with Ctrl+H.

## Player

```
│                     picture or album cover                 │
│                                                            │
│ 01:12 ━━━━━━━━●───────────────────────────────── 04:35     │
│ title, artist      ⏮  ⏯  ⏭        🔊━━●──  subtitles ⋯  ⛶ │
```

- One app for both video and music. Controls lie over the picture on a translucent surface and disappear.
- Space pause, arrows 5 s, up and down volume, F full screen, M mute, double-click on the picture full screen.
- Queue from the opened folder, subtitles and audio track in the menu, speed 0.5 to 2. Continues where it left off.
- Also controlled from outside through MPRIS, so that the side panel and keyboard keys can do it.

## PDF

```
│ ☰ │  page 3 of 48  │  −  110 %  +  ↔ │         ⌕ │ ⋯ │
│ previews │                                                 │
│  1       │            page on a neutral background         │
│ [2]      │                                                 │
```

- Smooth scrolling through the whole document, only visible pages and their surroundings are drawn. Zoom with Ctrl+wheel towards the pointer.
- Side: previews or the document outline. Search highlights all occurrences and jumps through them. Text can be selected and copied.
- Remembers the last page. Links in the document work, it asks first before going to the web.
- Pages stay white even in the dark theme, "Dark pages" is an option in the menu.
