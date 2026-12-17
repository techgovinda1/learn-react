# Learn React

A seven-day React study plan with JavaScript examples, quick references and standalone Vite projects. Each lesson takes about 2½ hours and ends with a practical exercise.

**Start here** · [Learning plan](lessons/overview.md) · [JavaScript for React](js-lesson/js-overview.md) · [Cheatsheets](cheatsheets/README.md)

## Learning roadmap

| Day | Lesson | Practice | Progress |
| --- | --- | --- | --- |
| 1 | [JSX and components](lessons/day-01-react-fundamentals.md) | [ReactFacts and team profiles](practice/day-01/) | Completed |
| 2 | [Props and dynamic data](lessons/day-02-data-driven-react.md) | [Travel Journal](practice/day-02/) | Completed |
| 3 | [State and events](lessons/day-03-state-management.md) | [Task Manager](practice/day-03/) | Completed |
| 4 | [Forms and shared state](lessons/day-04-forms-and-communication.md) | [Recipe Generator](practice/day-04/) | In progress |
| 5 | [Effects, APIs and refs](lessons/day-05-effects-and-api.md) | Meme Generator | Lesson ready |
| 6 | [Derived state and game logic](lessons/day-06-tenzies.md) | Three Pairs | Lesson ready |
| 7 | [Complex logic and accessibility](lessons/day-07-assembly-endgame.md) | Word Rescue | Lesson ready |

## Run a practice app

Each day has its own dependencies. Use Node.js 22.12 or newer with npm. From the repository root, run these commands in PowerShell to open Day 2.

```powershell
Set-Location practice/day-02
npm.cmd ci
npm.cmd run dev
```

Open the local URL printed by Vite. Save changes in `src/` to see them in the browser. Press Ctrl+C to stop the server.

For Day 1, use `practice/day-01` in the first command. Run `npm.cmd ci` on first setup or after the lockfile changes. For later sessions, run `npm.cmd run dev` inside the selected app.

To check a production build, run these commands from the same app directory.

```powershell
npm.cmd run build
npm.cmd run preview
```

## Where to practice

### Day 1 · ReactFacts

Follow a profile from [data.js](practice/day-01/src/data.js) through [App.jsx](practice/day-01/src/App.jsx) to [Profile.jsx](practice/day-01/src/Profile.jsx). Change one availability flag and predict how the available count, first busy profile and combined experience will change.

### Day 2 · Travel Journal

Add Pokhara, Mustang and Chitwan to [trips.js](practice/day-02/src/trips.js). Give every trip a unique ID and a country. In [App.jsx](practice/day-02/src/App.jsx), display the country in each entry and calculate the destination count, featured count and total nights.

### Day 3 · Task Manager

Run the setup commands above using `practice/day-03`. In [App.jsx](practice/day-03/src/App.jsx), trace a checkbox change through toggleTask. Add a remaining count and a button that restores the original three tasks with only the booking form checked.

### Day 4 · Recipe Generator

Use `practice/day-04` for setup. Follow the ingredient from FormData to the parent callback in [App.jsx](practice/day-04/src/App.jsx). Add three ingredients to unlock a local suggestion. Practice removing ingredients and hiding stale suggestions.

## Reference material

- [Course summary](lessons/react-topic-summary.md) covers the [Scrimba Learn React course](https://scrimba.com/learn-react-c0e) and the proposed Laravel and React task management project.
- [JavaScript overview](js-lesson/js-overview.md) connects array methods, closures, immutable updates and promises to the daily exercises.
- [Cheatsheet index](cheatsheets/README.md) links to examples for JSX, components, props, hooks, state, forms, API requests and best practices.

## Git conventions

Commit source files, public assets, `package.json` and `package-lock.json` for each app. The [root ignore rules](.gitignore) exclude installed dependencies, generated builds and local environment files across all practice folders.
