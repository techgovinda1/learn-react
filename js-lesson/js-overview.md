# JavaScript for React

[Seven-day React plan](../lessons/overview.md) · [React cheatsheets](../cheatsheets/README.md)

Start with arrays, references and closures if you already write PHP. These three topics explain how React renders lists, updates state and remembers values between events.

## Study map

| Before | Focus | You are ready when you can… |
| --- | --- | --- |
| [Day 1](../lessons/day-01-react-fundamentals.md) | Scope, modules, expressions | Split a component into files and calculate a label |
| [Day 2](../lessons/day-02-data-driven-react.md) | Objects, destructuring, array methods | Transform API records into cards |
| [Day 3](../lessons/day-03-state-management.md) | References, spread, closures | Toggle one task without changing the original |
| [Day 4](../lessons/day-04-forms-and-communication.md) | Callbacks, events, conversion | Submit clean values to a parent |
| [Day 5](../lessons/day-05-effects-and-api.md) | Promises, JSON, cancellation | Handle failed and outdated requests |
| [Day 6](../lessons/day-06-tenzies.md) | Pure functions, predicates | Test a win condition without rendering UI |
| [Day 7](../lessons/day-07-assembly-endgame.md) | Strings, Set, derived values | Count distinct misses and repeated letters |

Run each **js** block separately in a browser console or Node.js. **jsx** blocks belong in a React project. Predict the output before running each example.

## 1. Scope, modules and expressions

Use `const` for a binding you will keep and `let` for reassignment. Both are block-scoped. A constant object can still be mutated. Prefer a new object when updating React state.

```js
const task = { title: "Review", hours: 0, owner: null }
const owner = task.owner?.name ?? "Unassigned"
const hours = task.hours ?? 2
const label = `${task.title} · ${owner} · ${hours}h`
console.log(label) // Review · Unassigned · 0h
```

- `?.` stops at a null or undefined value. `??` supplies a fallback for those two cases.
- `||` also replaces zero, false and empty strings. Try `task.hours || 2` above.
- Use `===` for predictable comparisons. Unlike PHP, JavaScript treats empty arrays and the string `"0"` as truthy.
- JSX braces accept expressions. Use a ternary to choose a label and `items.length > 0 && ...` to hide an empty list without displaying zero.

```jsx
// labels.js
export const appName = "My tasks"
export default function describe(count) {
  return count === 1 ? "1 task" : `${count} tasks`
}

// App.jsx (separate file)
import describe, { appName } from "./labels.js"
export default function App() {
  return <h1>{appName} — {describe(2)}</h1>
}
```

Named imports use braces. A default import can be renamed locally. A function without an explicit return yields undefined. An arrow like `x => ({ id: x })` uses parentheses so the braces describe an object.

**Try it:** Show “All caught up” for zero tasks. Keep the singular case.

## 2. Destructuring, rest and array transformations

Think of `map` and `filter` as counterparts to PHP's `array_map` and `array_filter`. JavaScript arrays have sequential positions. Use an object for named fields.

```js
const tasks = [
  { id: 10, title: "Design", done: true, hours: 2 },
  { id: 11, title: "Build", done: false, hours: 4 },
  { id: 12, title: "Test", done: false, hours: 1 }
]
const [first, ...others] = tasks
const { title: name, priority = "normal", ...details } = first
const open = tasks.filter(t => !t.done)
const titles = open.map(({ title }) => title)
const hours = open.reduce((sum, t) => sum + t.hours, 0)
console.log(name, priority, details.id, others.length) // Design normal 10 2
console.log(titles, hours) // ["Build", "Test"] 5
console.log(tasks.find(t => t.id === 11)?.title) // Build
```

| Need | Method | Watch for |
| --- | --- | --- |
| One result per record | map | A block callback needs return |
| Matching records | filter | Returns an array even for one match |
| First match | find | Can return undefined |
| At least one match | some | False for an empty array |
| All match | every | True for an empty array |
| One accumulated result | reduce | Supply an initial value |
| Sorted copy | [...tasks].sort((a, b) => a.hours - b.hours) | sort mutates its receiver |

Rest collects remaining values during destructuring. Spread expands values when creating an array or object. Destructuring defaults apply to undefined, including missing fields. Explicit null is preserved.

```jsx
function TaskList({ tasks = [] }) {
  return <ul>{tasks.map(({ id, title }) =>
    <li key={id}>{title}</li>
  )}</ul>
}
```

**Try it:** Return the open titles ordered by hours. Expect Test, then Build. Keep the source order unchanged.

## 3. Object identity and immutable updates

Assigning a JavaScript array to another variable shares the same array. PHP arrays usually behave differently on write. Spread copies only one level.

```js
const original = [
  { id: 1, meta: { done: false } },
  { id: 2, meta: { done: false } }
]
function toggle(tasks, id) {
  return tasks.map(t => t.id === id
    ? { ...t, meta: { ...t.meta, done: !t.meta.done } }
    : t)
}
const next = toggle(original, 1)
console.assert(next !== original)
console.assert(next[0].meta !== original[0].meta)
console.assert(next[1] === original[1])
console.assert(!original[0].meta.done && next[0].meta.done)
```

Use `setTasks(prev => toggle(prev, id))` with this helper. Copy each changed level. In `{ ...task, done: true }` the last property wins. Reversing the order can silently undo your change.

| Operation | State updater |
| --- | --- |
| Add | `setTasks(prev => [...prev, newTask])` |
| Delete | `setTasks(prev => prev.filter(t => t.id !== id))` |
| Rename | `setTasks(prev => prev.map(t => t.id === id ? { ...t, title } : t))` |

**Try it:** Toggle twice. Confirm the value returns to false and the second task still shares its original reference.

## 4. Closures, callbacks and forms

A closure lets a function access variables from its surrounding scope after the outer function returns. Each React render creates a fresh set of local bindings.

```js
function makeHandler(count) {
  return () => count + 1
}
const oldHandler = makeHandler(0)
const newHandler = makeHandler(5)
console.log(oldHandler(), newHandler()) // 1 6
```

In a click handler, two calls to `setCount(count + 1)` use the same captured count. Two calls to `setCount(c => c + 1)` each receive the latest queued value, increasing it by two.

```jsx
function TaskForm({ onAdd }) {
  function submit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const title = String(data.get("title") ?? "").trim()
    const raw = data.get("hours")
    const hours = Number(raw)
    if (!title || !raw || !Number.isFinite(hours) || hours < 0) return
    onAdd({ title, hours, tags: data.getAll("tags") })
    form.reset()
  }
  return <form onSubmit={submit}>
    <label>Title <input name="title" required /></label>
    <label>Hours <input name="hours" type="number" min="0" required /></label>
    <label><input name="tags" type="checkbox" value="web" />Web</label>
    <label><input name="tags" type="checkbox" value="seo" />SEO</label>
    <button>Add</button>
  </form>
}
```

Pass `onSubmit={submit}` to defer execution. Use `onClick={() => remove(id)}` to supply an argument. The form is available through currentTarget. Numeric fields arrive as strings and unchecked boxes are omitted. This example assumes a synchronous parent callback.

**Try it:** Render `<TaskForm onAdd={console.log} />`. Submit zero hours with both tags. Confirm hours is numeric and both values survive.

## 5. Promises, async/await and API data

An async function returns a promise. Await pauses that function while other work continues. A later request can complete first.

```js
console.log("A")
Promise.resolve().then(() => console.log("B"))
console.log("C") // A, C, B
```

Use this example in a React app with a Laravel JSON endpoint. It expects a list or a paginated response containing a data array.

```jsx
import { useEffect, useState } from "react"

export default function Search({ query = "" }) {
  const [result, setResult] = useState({ rows: [], message: "Loading" })
  useEffect(() => {
    const controller = new AbortController()
    async function load() {
      try {
        const params = new URLSearchParams({ search: query })
        const res = await fetch("/api/tasks?" + params, {
          signal: controller.signal,
          headers: { Accept: "application/json" }
        })
        if (!res.ok) throw new Error("HTTP " + res.status)
        const body = await res.json()
        const rows = Array.isArray(body) ? body : body?.data
        if (!Array.isArray(rows)) throw new Error("Expected tasks")
        if (!controller.signal.aborted)
          setResult({ rows, message: rows.length ? "" : "No matches" })
      } catch (error) {
        if (!controller.signal.aborted)
          setResult({ rows: [], message: error.message })
      }
    }
    load()
    return () => controller.abort()
  }, [query])
  return result.message ? <p role="status">{result.message}</p> :
    <ul>{result.rows.map(t => <li key={t.id}>{t.title}</li>)}</ul>
}
```

- Fetch can resolve with HTTP 404 or 500. Check ok before parsing. A 204 response has no JSON body.
- Use `JSON.stringify(payload)` for a JSON request body and set the Content-Type header to application/json.
- The effect returns cleanup. The inner async function handles the promise. Changing query cancels the previous request. This example retains previous results while a new query loads.
- For independent requests, `await Promise.all([loadTasks(), loadUsers()])` starts both and rejects if either fails.

**Try it:** Use a delayed response, change query twice and verify that the newest results remain. Test an empty list and a failed request.

## 6. Pure functions and derived values

A pure function depends on its inputs and leaves them unchanged. Keep randomness in a separate step so game rules can be tested with fixed data.

```js
function hasThreePairs(dice) {
  if (dice.length !== 6 || !dice.every(d => d.held)) return false
  const counts = new Map()
  for (const { value } of dice) {
    counts.set(value, (counts.get(value) ?? 0) + 1)
  }
  return [...counts.values()].every(n => n === 2)
}
const held = values => values.map(value => ({ value, held: true }))
console.assert(hasThreePairs(held([1, 1, 2, 2, 3, 3])))
console.assert(!hasThreePairs(held([1, 1, 1, 1, 3, 3])))
console.assert(!hasThreePairs([]))
```

The Map is created inside the function, so updating it leaves the inputs untouched. Compute `const won = hasThreePairs(dice)` during rendering. Storing a second copy of the answer in state creates another value to keep synchronized.

**Try it:** Release one die in a winning set. Verify the result becomes false.

## 7. Strings, Set and unique guesses

Use a Set for unique values and a Map for key-value pairs. A string can be spread into an array of Unicode code points. This exercise uses English letters.

```js
function progress(word, guesses) {
  const letters = [...word.toLowerCase()]
  const seen = new Set(guesses.map(g => g.toLowerCase()))
  const mask = letters.map(c => seen.has(c) ? c : "_").join("")
  const misses = [...seen].filter(c => !letters.includes(c))
  return { mask, misses, won: letters.length > 0 && !mask.includes("_") }
}
const result = progress("Valley", ["L", "l", "x", "x"])
console.assert(result.mask === "__ll__")
console.assert(result.misses.length === 1)
console.assert(!result.won)
```

If your React state contains a Set, copy before adding an item with `setSeen(prev => new Set(prev).add(letter))`. Mutating the same Set and returning it keeps the previous reference.

**Try it:** Guess every distinct letter in “valley”. Five unique correct guesses should reveal all six positions.

## Final practice: task dashboard

Use the Day 2 task array in section 2 as your starting data. Build a search field, an open-only checkbox and a list with completion toggles.

1. Store tasks, query and the checkbox flag in state.
2. Derive visible tasks with trim, toLowerCase, includes and filter.
3. Compute remaining hours for visible unfinished tasks using reduce.
4. Toggle by ID with map and spread. The sample has a top-level done field.
5. Replace the local data with an API response once the local behavior works.

**Acceptance checks:** Initially five hours remain. Searching for BUILD shows four. Completing Build reduces that total to zero. Clearing search with open-only enabled leaves Test and one hour. A query with no matches should show an empty message and zero hours.

[State patterns](../cheatsheets/state.md) · [Forms](../cheatsheets/forms.md) · [API requests](../cheatsheets/api.md) · [Hooks](../cheatsheets/hooks.md)
