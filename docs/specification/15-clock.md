# Clock

Alarm, timer and stopwatch. Design of 24. 12. 2026, went through an opponent review, the findings are incorporated.

## What the person will see
One window, three parts at the top: **Alarms**, **Timer**, **Stopwatch**. The same elements as elsewhere, no drawn dials.
- **Alarms:** a list, each with a time, repetition and switch. Repetition: once, weekdays, every day. Under an enabled alarm the sentence "Zazvoní za 7 hodin 20 minut" (Will ring in 7 hours 20 minutes).
- **Timer:** ready options 1, 5, 10, 15 and 30 minutes and a custom time. The remaining time in large thin type, pause and cancel.
- **Stopwatch:** start, stop, reset.

Left out of the first version: lap times, alarm names, arbitrary day combinations, waking a sleeping computer (needs a system permission).

## Ringing
- It rings even with the **app closed**. The shell watches it, not the window.
- **Its own small window above everything**, not a notification. A notification can be closed, muted for the whole app or covered by the side panel, and the sound would keep playing.
- In the window there is the time and two buttons: "Vypnout" (Turn off) and "Odložit o 10 minut" (Snooze 10 minutes). It has no cross. Do not disturb does not stop it.
- A **locked screen** shows the same two buttons without a password.
- The sound repeats for at most 10 minutes, then a notification "Zmeškaný budík" (Missed alarm) remains. When the sound cannot be played, the window shows anyway.
- Alarm and timer at the same moment: one sound, both in the window.
- If ringing is at most 2 minutes late, it rings. Later it is only reported as missed.

## So that the alarm does not sleep with the computer
- A running timer and an alarm within 12 hours **prevent automatic sleep**, the screen may turn off. On battery only the timer, for an alarm it says so.
- A closed lid, manual sleep or shutdown we do not stop. That is why alarms carry the sentence "Počítač musí zůstat zapnutý a otevřený" (The computer must stay on and open).
- When the sound is muted, the app says so at an enabled alarm. It does not change the volume itself.

## How it will be built
- **Two files, each with one writer.** `budiky.json` is written only by the app (alarms, timer), `zvoneni.json` only by the shell (snoozed, rung, ringing now). The app turns a one-time alarm off according to the state from the shell.
- "Ringing now" is stored with the alarm number and due time. After a shell crash the ringing is restored, but one already dealt with is not repeated.
- The timer has its end time in UTC, not a countdown. An alarm is computed from local time. The time 2:30 at the autumn change rings once, at the spring one at the nearest valid time.
- Setting the clock back must not suppress further ringing.
- Computing the next ringing is a pure function with tests for all of the above.
- The shell compares real time once a minute and the last minute precisely. Without an alarm and timer it does nothing.

## Unverified and open
- After three shell crashes ordinary Plasma takes over and it does not know our alarms.
- Preventing sleep against a real PowerDevil, it is not in the test Linux.
- Sound: `alarm-clock-elapsed` is in both the ocean and freedesktop sets, `pw-play` plays it. Verify the set's licence before release.
