# Calendar

Design of 24. 12. 2026, went through an opponent review, the findings are incorporated. The owner left the decision to the technical lead. Built on 24. 12. 2026, what is not verified is in `STAV.md`.

## What the person will see
One window: on the left a small month and "New event", on the right a large month with events in the day cells. Details of a day open only after clicking, there is no permanent third column.
- **Views:** Month and List (what awaits me, by days). **Search** in title, place and note.
- **Event:** title, day, all day or from–to, place, note, repetition and reminder.
- **Repetition:** never, day, week, two weeks, month, year, and **repeat until** (otherwise a class cannot be ended without deleting history).
- **Quick entry:** click a day, type, Enter. From "zubař 14:30" (dentist 14:30) the time is taken and below the field one sees what will be created.
- **Birthdays:** every year, all day.
- **One calendar of one's own**, others only from a link.
- Public holidays as in the side panel: those of the country the time zone is in (KHolidays), named in the language of its holiday file. Name days once there is a list with a clear licence.

## Reminders
- An event with a time: on in advance, one hour before. All-day: the day before at 18:00 or the same day at 9:00, never at midnight.
- The shell announces it even with the app closed. The notification **stays up** until the person clicks it away ("Otevřít" (Open), "Za 10 minut" (In 10 minutes)).
- Missed ones from the last 7 days are announced all at once after switching on, even if the event has already ended.
- Do not disturb delays them, but only until the start of the event, then they show.
- The app says "Připomene jen zapnutý počítač" (Only a switched-on computer reminds you).
- The state is stored by event, occurrence and reminder. Clock shifting is tested as with the Clock.

## Invitations and import
A `.ics` file opens in Calendar. From the event number and the kind of message it recognizes a **new, changed, cancelled** event and a **file with many events** (count and one button, can be undone in one step). An unknown time zone is reported. Replying to the organizer is done by Thunderbird.

## Calendar from a link
Added 24. 12. 2026. Google, Outlook, iCloud and a school timetable can give a link under which the whole calendar can be read. It needs no account or registration with Google, which is why it comes before CalDAV.
- **Add from link** in the side. The window says where to find the link [1][2][3]. A `webcal://` link from the browser is only offered, it is not added without consent.
- Events have a colored dot of their calendar and are **read only**, the window says where they are changed.
- Reminders are **off** for them: a timetable would ring every hour and the phone already reminds. It is turned on for the whole calendar, one hour before, all-day the evening before.
- It refreshes every hour even with the app closed (`vyvoj-kalendar-stahni`, started by the shell) and when Calendar opens. Google itself may have changes in the link with a delay.
- During an outage the last downloaded form applies. The warning shows only after a day, for a cancelled link at once.
- The same event in several calendars is seen once, the newer one applies.
- **The link is secret**, whoever has it sees the whole calendar. Files in `kalendar/odkazy/` are readable only by their owner, downloading is only encrypted, the address is not written into the log. Links are also in the backup on the external disk.
- School and company accounts may have the link forbidden by the administrator.

1. https://support.google.com/calendar/answer/37648
2. https://support.microsoft.com/cs-cz/outlook/share-your-calendar-in-outlook-com
3. https://support.apple.com/cs-cz/guide/iphone/iph7613c4fb/ios

## How it will be built
- **KCalendarCore** reads and writes iCalendar, computes repetition and time zones.
- **Storage:** `~/.local/share/<projekt>/kalendar/`, one `.ics` per event, a repeating one has its exceptions in the same file. Backups do not take this folder by themselves: it must be a **mandatory item of backup and restore** and have a test.
- **Editing someone else's event** drops some of the unknown data (verified in the library source). Before the first edit the original is kept. Writing is done with our own safe write, `ICalFormat::save` leaves a `.ics~` copy alongside.
- **Change from outside:** before writing it compares whether the file is not newer. The same number twice is merged, a faulty file is only reported, never overwritten.
- **Change of a series with exceptions:** the exceptions are recalculated, otherwise the event would show twice.
- **The shell does not read third-party files.** A small helper process prepares for it an overview of the nearest days. The library has no index by date, thousands of events would stall the panel and a faulty file would crash it.
- 29. 2. is celebrated on 28. 2. in a non-leap year, "every month" from the 31st applies on the last day.
- Time is stored with the time zone name, all-day without it.
- Only the app writes, only the shell writes the reminder state.
- The month moves from `shell/qml/Mesic.qml` into the shared element library, it is not copied.

## Departures from earlier decisions
- The work with events will be in C++, because KCalendarCore is C++. The approved core of apps is Rust.
- The first version has no Google or phone. Without them the calendar will be empty for someone who has their events on the phone. Connecting to servers (CalDAV) should therefore be the very next step.

## Tests without which it is not done
Restore from backup, 5,000 events and damaged files, files from Google, Outlook and Thunderbird there and back, 2:30 at both clock changes, a change of the computer's time zone, a moved exception, the computer switched off over the weekend.
