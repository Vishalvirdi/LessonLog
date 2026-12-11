# LessonLog — rules for Claude Code
- Expo (React Native) + Expo Router + NativeWind. JavaScript only, no TypeScript.
- All rules live in src/logic/ as pure functions with NO react-native imports.
  Every function there gets Jest tests before we use it in a screen.
- Times are stored as integer minutes since 1970 (UTC); show them in Europe/London.
- Never save a lesson without findClash() inside the same SQLite transaction.
- Notifications use identifiers like L{lessonId}-{kind}; always cancel before rescheduling.
- No server, no login, no analytics. Data never leaves the phone except by Export backup.
- No new library without asking me. Do one step at a time, then explain it simply.

## Design
- Every screen must follow docs/DESIGN.md (navy primary, L-plate red, white cards, status pills).
- Use the colour tokens in tailwind.config.js (or src/theme.js for raw colour props). No ad-hoc hex colours.

## Layout
- Screens (Expo Router): src/app/. Shared UI: src/components/. Logic: src/logic/. Database: src/db/. Notifications: src/notify/.
- Tests sit next to the logic in __tests__/ and are named *-test.js (jest-expo preset).
- Install packages with `npx expo install`. See AGENTS.md for Expo-specific guidance.
