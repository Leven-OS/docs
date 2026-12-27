# Recurring traps in KWin, QML and D-Bus

- Buttons from KDecoration already have their own actions, disconnect them before connecting ours (`decoration/decoration.cpp`).
- Do not rebuild the owner's running demo under their hands: test with `BUILD=~/build-trial`.
- `wsl … -- příkaz` goes through a shell again: it expands `$X` and runs a pipe character, even in quotes, as a further command. Put anything with `$`, `|` or `;` into a script.
- Build packages only through `tools/packages/build.sh`, never `dpkg-buildpackage` in the project folder.
- The technical name must not end in `.desktop`, shortcuts stop working.
- A Repeater over a JS array is rebuilt on change and the click is lost: give it a count and read the data by `index`.
- `HoverHandler` belongs on an ancestor of the clickable elements. Next to them it does not know about the mouse and the window closes under it.
- ListView overwrites the rows' `x`, an indented element belongs in a wrapping Item.
- In a KWin script `workspace.cursorPos` is a live reference, copy the position.
- `visible: opacity > 0` on a control that appears on mouse movement loses a quick click. Write `visible: ukazane || opacity > 0`.
- A shadow under a translucent surface darkens it, it must be cut out inside.
- Write `kdeglobals` whole at once and only then send the messages, otherwise KDE programs keep the old version.
- Create a window in QML through `Instantiator`. A `Loader` that is not itself in a window leaves it hidden without a single error.
- Never put an empty `QVariant` into a D-Bus reply, libdbus terminates the shell.
- A QML file in the shell must not have a name that is already in `design/components/`: the shared one gets created.
- A QML property or color role must not be named `on` plus a capital letter: QML reads it as a signal handler and drops it silently (black text on buttons).
