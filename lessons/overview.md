# Learn React in seven days

[React cheatsheets](../cheatsheets/README.md)

[JavaScript for React](../js-lesson/js-overview.md)

[Course summary](react-topic-summary.md) · [Scrimba](https://scrimba.com/learn-react-c0e) · [React learning guide](https://react.dev/learn)

Each day takes 150 minutes, or 17½ hours for the week. Use the first two exercises during practice and save the third for a stretch challenge if time runs short.

| Lesson | Focus | Practice |
| --- | --- | --- |
| [Day 1](day-01-react-fundamentals.md) | JSX, Vite and components | ReactFacts |
| [Day 2](day-02-data-driven-react.md) | Props, lists and keys | Travel Journal |
| [Day 3](day-03-state-management.md) | Events and immutable updates | Task Manager |
| [Day 4](day-04-forms-and-communication.md) | Forms and shared state | Chef Claude |
| [Day 5](day-05-effects-and-api.md) | Effects, APIs and refs | Meme Generator |
| [Day 6](day-06-tenzies.md) | Derived state and dice logic | Hold and roll |
| [Day 7](day-07-assembly-endgame.md) | Complex logic and accessibility | Word rescue |

## Start each practice session

Use Node.js with npm. From the learn-react directory, run these PowerShell commands once per new day. Change day-01 to the current day before running them.

```powershell
$day = "day-01"
New-Item -ItemType Directory -Force practice | Out-Null
Set-Location practice
npm.cmd create vite@latest $day -- --template react
Set-Location $day
npm.cmd install
npm.cmd run dev
```

If prompted about automatic installation and startup, decline to follow the explicit commands above. Open the local URL printed by Vite. Replace src/App.jsx with the day's example and retain src/main.jsx. Day 5 also needs the listed public files. To resume, go to the existing practice folder for that day and run npm.cmd run dev.

## Review routine

Stop the server with Ctrl+C. Run npm.cmd run build from the daily app. Record one bug, its cause and your fix. Rebuild the main interaction from memory before moving on.

Days 6 and 7 use original variations for the Tenzies and Assembly topics. After the week, revisit Day 3 and replace the local tasks with a Laravel endpoint using Day 5's loading and failure patterns.
