# LessonLog

A free, offline diary app for driving instructors, built with React Native (Expo).

LessonLog replaces the paper lesson diary. It books lessons for each learner and refuses any booking that clashes with another lesson. It reminds you before every lesson, times the lesson while you teach, and keeps every missed and cancelled lesson in one list. Everything is stored on the phone: there's no server, no account and no cost.

> **Status:** in development. Stage 1 of 10 is done (app shell with five tabs). See the [Roadmap](#roadmap).

## Features (v1)

- **Learners**: name, phone, notes, usual lesson length, plus totals for hours done, lessons missed and lessons cancelled.
- **Booking with a no-clash rule**: a lesson that overlaps another one can't be saved. The app says who already has that time and suggests the next free slot. You can set an optional travel gap between lessons.
- **Today and Week views**: a timeline of your lessons, with free gaps shown.
- **Reminders**: local notifications 60, 30 and 15 minutes before each lesson.
- **Lesson timer**: a countdown that alerts you when the lesson is over, even if the app is closed.
- **Missed and cancelled**: mark no-shows and cancellations. Their slot is freed straight away, and a filterable list shows them all.
- **Backup**: export everything to one small file and import it on a new phone.

## Tech stack

| Area | Choice |
|---|---|
| Framework | [Expo](https://expo.dev) SDK 58 (React Native), JavaScript |
| Navigation | Expo Router (file-based tabs) |
| Styling | NativeWind v4 (Tailwind CSS for React Native) |
| Storage | expo-sqlite (on the phone only) |
| Tests | Jest (jest-expo) for logic, Maestro for end-to-end flows |

## Getting started

### Requirements
- [Node.js](https://nodejs.org) LTS and Git
- The **Expo Go** app on your phone ([Android](https://play.google.com/store/apps/details?id=host.exp.exponent) / [iOS](https://apps.apple.com/app/expo-go/id982107779))

### Run it
```bash
git clone https://github.com/Vishalvirdi/LessonLog.git
cd LessonLog
npm install
npx expo start
```
Scan the QR code with Expo Go (Android) or the Camera app (iPhone). Your phone and computer must be on the same Wi-Fi network.

### Scripts
| Command | What it does |
|---|---|
| `npm start` | Start the Expo dev server |
| `npm test` | Run the Jest tests once |
| `npm run test:watch` | Run the tests in watch mode |
| `npx expo-doctor` | Check dependencies and config |

## Project structure

```
src/
  app/            Screens (Expo Router). (tabs)/ holds Today, Week, Learners, Missed, Settings
  components/     Shared UI (Screen layout, cards, pills)
  logic/          Pure functions (clash rule, free gaps, reminders), with no React Native imports
    __tests__/    Jest tests, named *-test.js
  db/             SQLite access and migrations
  notify/         Local notification scheduling
  theme.js        Colour tokens for raw colour props
docs/DESIGN.md    Design system: colours, components, screens
CLAUDE.md         Project rules for Claude Code
```

All business rules live in `src/logic/` as plain functions, so they can be tested in milliseconds without a phone.

## Design

The UI follows the design system in [docs/DESIGN.md](docs/DESIGN.md): a navy primary colour, a red "L-plate" accent, white cards on a light background, and colour-coded status pills (Booked, Running, Done, No-show, Cancelled). The colour tokens are defined once in `tailwind.config.js`.

## Roadmap

| Stage | Work | Status |
|---|---|---|
| 0 | Turn the paper diary into rules and test data | |
| 1 | Setup: Expo Router tabs, NativeWind, Jest | ✅ |
| 2 | SQLite database and learners | ⏳ next |
| 3 | Booking and the no-clash rule | |
| 4 | Today and Week views | |
| 5 | Reminders (local notifications) | |
| 6 | Lesson timer | |
| 7 | No-shows, cancellations and the Missed tab | |
| 8 | Backup and restore | |
| 9 | End-to-end tests and the installable app | |

Each stage is built on its own `stage-N-*` branch and merged into `main` once its tests pass.

## Privacy

There's no server, no login and no analytics. Your diary never leaves your phone unless you export a backup yourself.
