# LessonLog: design system

Every screen follows this design. It comes from the "LessonLog - Design System" board.
Put the mockup image in `docs/design/` as `lessonlog-design.png`.

The hex values were read from a small screenshot, so they are approximate. Check them against the
board when you can. All of them live in one place: `tailwind.config.js`.

## Look and feel
- Clean and light, like a modern diary app. Most screens are white cards on a very light grey background.
- Deep navy blue is the main brand colour, and red is the "L-plate" accent.
- Rounded cards (about 12–16 px radius), thin light outlines, soft spacing.
- A bottom tab bar on every main screen: **Today · Week · Learners · Missed · Settings**, with an icon above each label and the active tab in navy.
- Sheets (Book lesson, Lesson actions) slide up from the bottom over a dimmed screen. They have a title, a close ✕, and one full-width navy button at the bottom.

## Colour tokens
| Token | Approx. hex | Use |
|---|---|---|
| primary | `#1E3A8A` | Main buttons, active tab, selected chips, timer screen background |
| primary-container | `#DBEAFE` | Light blue fills, selected backgrounds |
| lplate | `#DC2626` | L-plate badge, destructive actions (Replace, Mark no-show), clash errors |
| surface | `#FFFFFF` | Cards and sheets |
| surface-variant | `#F1F5F9` | Inputs, segmented controls, subtle fills |
| background | `#F8FAFC` | Screen background |
| outline | `#E2E8F0` | Card borders, dividers |
| muted | `#64748B` | Secondary text, captions |
| lockscreen | `#0F172A` | Dark lock-screen notification preview |
| status-booked | `#DBEAFE` (text: primary) | "Booked" pill |
| status-running | `#DCFCE7` (text: green-700) | "Running" pill, "Slot free" check |
| status-done | `#F1F5F9` (text: muted) | "Done" pill |
| status-cancelled | `#FEF3C7` (text: amber-700) | "By learner" / "By me" pills |
| status-noshow | `#FEE2E2` (text: lplate) | "No-show" pill, clash warning box |

## Type
- Bold headline (screen titles such as "Friday 4 December", "Learners"), with a small muted subtitle under it ("3 lessons · 4.5 h").
- Body text in regular weight, captions in muted grey.
- Very large numerals for the timer ("48:00", "left" underneath) and the lock-screen clock.

## Components
- **Button**: primary (navy fill, white text, rounded), secondary (white with an outline), destructive (red fill). Small pill buttons such as "+ Book" and "+ Add learner".
- **Chip / segmented control**: rounded pills, with navy fill when selected. Used for lengths (1 h · 1.5 h · 2 h · Custom), reminder times (60 · 30 · 15 min), gap (0 · 10 · 15 min) and Missed filters (All · No-show · Cancelled by learner · Cancelled by me).
- **Status pill**: a small rounded label on the right of a lesson row (Running, Booked, Done, No-show, By learner, By me), coloured by the status tokens.
- **Lesson row (timeline)**: the time on the left, then a card with a coloured left bar, the time range, and the learner and length ("Tom · 1.5 h"). Missed or cancelled rows are struck through.
- **Free gap row**: a light green dashed card, "Free 12:00–14:00", with a ⊕ to book.
- **Learner avatar**: a circle with the initial, in a light blue fill with navy text. In the learner picker it becomes solid navy when selected.
- **Learner row**: avatar, name, "Next: Mon 7 Dec, 10:00", a stats line ("26.5 h done · 1 no-show · 2 cancelled"), and a › chevron.
- **Stat tiles** (Learner detail): 2×2 cards with "14 lessons", "26.5 h done", "1 no-show" (red), "2 cancelled" (amber).
- **Toggle**: navy switch (Ask if learner turned up, Weekly backup reminder).
- **Notification check row**: label, then a green "OK" pill or an amber "Fix" pill.
- **Empty state**: a centred illustration or icon in a soft circle, a bold title ("Clear road today", "No learners yet", "No missed or cancelled lessons this month 🎉"), a muted line of text, and a primary button.
- **Confirm dialog**: a centred card with a red warning icon, a title ("Replace your diary with this backup?"), counts, an explanation, and Cancel and Replace (red) buttons.

## Screens (from the board)
1. **Today**: date title, L-plate badge, a current-lesson card (Running pill, "Priya · 14:00–16:00", big "48:00 left", "Open timer" button), then "Today's diary" as a timeline with free gaps, and a floating "+ Book" button.
2. **Week**: "Mon 30 Nov – Sun 6 Dec" with ‹ › arrows, a summary line ("14 lessons · 22.5 h · 1 no-show · 2 cancelled"), a 7-day column grid with coloured lesson blocks ("Tap to book" in empty slots), and a "+ Book" button.
3. **Book lesson (sheet)**: learner avatar picker, date and start time fields, length chips, then a live result: a green "Slot free · 18:00–20:00", or a red box "Clashes with Priya, 14:00–16:00 · Mei is booked 16:15–17:45" with a "Use next free slot: 18:00" button. "Book lesson" button.
4. **Lesson timer**: full navy screen, "Priya · 2 h lesson", "Started 14:00 · ends 16:00", a large circular progress ring with "48:00 left", Extend 15 min and End now buttons, "Screen stays on".
5. **Lesson actions (sheet)**: lesson title and Booked pill, then rows: Start lesson, Edit time, Mark no-show (red), Cancelled by learner (amber), Cancelled by me (amber), a reason field, and Delete.
6. **Learners**: title, "+ Add learner", a search field, and learner rows.
7. **Learner detail**: back arrow, avatar, name, phone, notes, stat tiles, a "+ Book lesson" button, and the lesson history with status pills.
8. **Missed & cancelled**: filter chips, learner and date-range filters, a summary ("December: 2 no-shows · 3 cancellations · 7 h lost"), and rows with a status pill and reason.
9. **Settings**: Reminders chips (60/30/15), a "Did they turn up?" toggle, a travel-gap segmented control (0/10/15 min), the notification check list, Backup (Export backup and Import backup buttons, last backup date) and a weekly backup reminder toggle.
10. **Lock-screen notifications**: a dark preview of the reminder, the "Did Aisha turn up?" alert (Start lesson and Mark no-show buttons), and "Priya's lesson is over" (Done button).
11. **Empty states**: Today, Learners and Missed.
12. **Import backup confirm** dialog.
