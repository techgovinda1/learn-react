# Day 3 · Events and immutable updates

[Setup and overview](overview.md) · [Topic summary](react-topic-summary.md)

**Practice project** — Task Manager in `practice/day-03`  
**Time** — 2 hours 30 minutes

## Plan · 15 minutes

Model one task as an ID, title and completion flag. Predict which objects should change when you toggle only the second task.

## Build the first version · 40 minutes

Follow the [setup instructions](overview.md) for day-03. Type the example into `src/App.jsx` in small sections. Predict what will appear before saving.

```jsx
import { useState } from "react"

export default function App() {
  const [tasks, setTasks] = useState([
    { id: "1", title: "Review homepage", done: false }
  ])
  const [hideDone, setHideDone] = useState(false)

  function add() {
    const task = { id: crypto.randomUUID(), title: "Draft report", done: false }
    setTasks(prev => [...prev, task])
  }

  function toggle(id) {
    setTasks(prev => prev.map(t =>
      t.id === id ? { ...t, done: !t.done } : t
    ))
  }

  const visible = tasks.filter(t => !hideDone || !t.done)
  return <main>
    <h1>Tasks</h1>
    <button onClick={add}>Add draft</button>
    <button onClick={() => setHideDone(v => !v)}>
      {hideDone ? "Show all" : "Hide completed"}
    </button>
    <ul>{visible.map(t => <li key={t.id}>
      <label><input type="checkbox" checked={t.done}
        onChange={() => toggle(t.id)} />{t.title}</label>
      <button onClick={() => setTasks(prev =>
        prev.filter(item => item.id !== t.id))}>Delete</button>
    </li>)}</ul>
  </main>
}
```

## Trace the code · 20 minutes

Each render sees a snapshot of state. An updater receives the latest queued value. The map creates a new array and spread copies only the changed task. Generate IDs inside the event so updater functions stay pure. Passing add lets React call it later. Calling add() during rendering would repeatedly update state.

## Practice · 50 minutes

1. Display completed and total counts using filter and length. Calculate them on each render.
2. Add a priority field and a button that cycles one task between normal and high. Preserve its title and done flag.
3. Extract TaskRow with task, onToggle and onDelete props. Add a clear-completed action and distinguish an empty list from a filtered list.

## Verify · 15 minutes

Add two identical drafts. Complete one, hide completed tasks and delete the other. Show all again. Only the completed draft and original task should remain. Refreshing resets this in-memory example.

## Recall · 10 minutes

What happens if you call setHideDone(v => !v) twice in one click?

<details>
<summary>Check your answer</summary>

The second updater receives the first result and restores the original value. Two calls using !hideDone would both read the same snapshot.

</details>

[Day 2](day-02-data-driven-react.md) · [Day 4](day-04-forms-and-communication.md)
