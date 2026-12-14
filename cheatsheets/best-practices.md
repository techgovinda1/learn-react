# React best practices

[All cheatsheets](README.md) · [Day 6](../lessons/day-06-tenzies.md) · [Day 7](../lessons/day-07-assembly-endgame.md)

## Review rendering, game logic and accessibility

| Task | Pattern |
| --- | --- |
| Stable identity | Use persistent IDs for list keys |
| Predictable rendering | Generate random values in event handlers or lazy initializers |
| One source of truth | Derive counts and win conditions from current data |
| Keyboard interaction | Use native buttons with visible focus |
| Toggle feedback | Pair a stable label with `aria-pressed` |
| Live feedback | Keep a `role="status"` region mounted |

## Example

```jsx
import { useState } from "react"

export default function PracticeBoard() {
  const topics = ["JSX", "Props", "State"]
  const [done, setDone] = useState([])
  const complete = topics.every(topic => done.includes(topic))

  function toggle(topic) {
    setDone(prev => prev.includes(topic)
      ? prev.filter(item => item !== topic)
      : [...prev, topic])
  }

  return <section aria-label="Revision topics">
    {topics.map(topic => (
      <button key={topic} aria-pressed={done.includes(topic)}
        onClick={() => toggle(topic)}>
        {topic} {done.includes(topic) && <span aria-hidden="true">✓</span>}
      </button>
    ))}
    <p role="status">{complete ? "Revision complete" :
      done.length + " of " + topics.length + " reviewed"}</p>
    <button onClick={() => setDone([])}>Reset</button>
  </section>
}
```

## Quick checks

Test with Tab, Space and Enter. Toggle a topic twice, finish the list, then reset. For Day 6, check a near miss and a winning roll. For Day 7, check repeated letters, duplicate guesses and focus after game over. `every()` returns true for an empty array, so guard with `topics.length > 0` when topics load asynchronously.
