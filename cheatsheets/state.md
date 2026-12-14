# State and immutable updates

[All cheatsheets](README.md) · [Day 3](../lessons/day-03-state-management.md)

## Add, edit, remove and derive task data

| Task | Pattern |
| --- | --- |
| Initialize | `const [tasks, setTasks] = useState([])` |
| Toggle a flag | `setOpen(prev => !prev)` |
| Append | `setTasks(prev => [...prev, task])` |
| Remove | `setTasks(prev => prev.filter(t => t.id !== id))` |
| Update a nested field | `setUser(u => ({ ...u, profile: { ...u.profile, name } }))` |
| Lazy initialization | `useState(createDice)` passes the initializer function |

## Example

```jsx
import { useState } from "react"

export default function Tasks() {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Review homepage", done: false }
  ])
  const remaining = tasks.filter(t => !t.done).length

  function toggle(id) {
    setTasks(prev => prev.map(t =>
      t.id === id ? { ...t, done: !t.done } : t
    ))
  }

  return <>
    <p>{remaining} remaining</p>
    {tasks.map(t => <label key={t.id}>
      <input type="checkbox" checked={t.done}
        onChange={() => toggle(t.id)} />
      {t.title}
    </label>)}
  </>
}
```

## Quick checks

State is a snapshot. Logging `tasks` immediately after a setter reads the current render. Use an updater when the next value depends on the previous one. Generate new IDs in the event handler. Keep updaters pure. For shared filters, move state to the closest common parent.
