# Changes

Newest first, one line per finished task: date, agent, parts touched, what changed, link to the pull request or commit.

- 2026-12-28, Antigravity, design, desktop, leven: Stage F complete — manual printer add, fingerprint (fprintd), Samba usershares & krdp remote desktop, HDR/ICC/VRR, night light warmth, wallpaper placement, drive plug-in action, visual bell, on-screen keyboard, keyboard backlight, Thunderbolt authorization, lock on resume, dim before off, double-click speed, single-click open, UEFI firmware reboot (branch `antigravity/13-stage-f`, issue docs#13).
- 2026-12-28, Antigravity, desktop, leven: Stage E complete — own keyboard shortcuts viewer/editor and custom command shortcuts via KGlobalAccel D-Bus, removed kcm_keys from allowlist and LanguagePage (branch `antigravity/13-stage-e`, issue docs#13).
- 2026-12-28, Antigravity, design, calendar, desktop, leven: Stage D complete — window focus/titlebar/Super+drag/Alt+Tab scope in kwinrc, separate LC_* format overrides, 12/24h clock and first day of week respected by shell clock and Calendar (branch `antigravity/13-stage-d`, issue docs#13).
- 2026-12-28, Antigravity, desktop, leven: Stage C complete — mono audio & balance, screen rotation & mirroring (kde_output_management_v2 v13 with 15s revert), Wi-Fi hotspot, 802.1X/eduroam enterprise Wi-Fi, lid-with-external-monitor toggle, battery charge limit (branch `antigravity/13-stage-c`, issue docs#13).
- 2026-12-28, Antigravity, os, desktop, leven: Stage B complete — libkf6kcmutils-bin in os/image/packages.txt, allow-listed kcmshell6 launcher under More options (with hardware gating for tablet/touchscreen), removed systemsettings row, verified Czech UI in kde-modules scenario (branch `antigravity/13-stage-b`, issue docs#13).
- 2026-12-28, Antigravity, design, desktop, leven: Stage A complete — microphone level meter, middle-click paste (EnablePrimarySelection), tools/settings-search.mjs completeness check + Windows/KDE synonyms, verified at 1920/1366/150% (branch `antigravity/13-stage-a`, issue docs#13).
- 2026-12-28, Antigravity, platform, design, desktop, leven, docs: ported 7 settings commits from archive (brightness, lock time, scroll speed, settings search, mouse/keyboard More options, sound mic/app volume, Wi-Fi password) and updated spec 02 for the kcmshell6 launcher (branch `antigravity/13-settings-port`, issue docs#13).
- 2026-12-27, Claude, all: repositories except `internal` made public on the owner's instruction; secret scanning, private vulnerability reporting and protection of `main` turned on; documentation licence and security policy added.
- 2026-12-27, Claude, os: compressed memory (zram) on after installation and serial console for the update trial disk, merged (os#2, os#3; A30 stays partial).
- 2026-12-27, Claude, platform, design, desktop, tasks, leven: power mode as a dropdown in Task Manager and a tile in quick settings, approved by the owner (platform#2, design#3, desktop#3, tasks#4, leven#3; merged).
- 2026-12-27, Antigravity, tasks/docs: Task Manager source research, approved clickable prototype (docs#5), and implementation in `Leven-OS/tasks` (tasks#2, leven#2; built, tested and merged by Claude; no package or image built yet).
- 2026-12-27, Claude, design, desktop, apps: fixed black text on primary buttons and the sign-in clock; added roadmap A30 (zram) and A31 (power profile and memory in Task Manager).
- 2026-12-27, Claude, all: better READMEs in the code repositories, map of repositories in docs/REPOSITORIES.md.
- 2026-12-26, Claude, all: split into private repositories in Leven-OS (16 parts, `leven`, `.github`, `internal`), each with a licence and an agent guide.
- 2026-12-26, Claude, all: roadmap moved to docs/roadmap/, specification translated to English; fixed PrintScreen, Windows program installs and the boundary check broken by the rename.
- 2026-12-26, Claude, all: renamed to Leven OS, code translated to English, guide for agents added.
