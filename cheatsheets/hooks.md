# Hooks

[All cheatsheets](README.md) · [Day 5](../lessons/day-05-effects-and-api.md)

## Choose a hook and manage its lifecycle

| Task | Pattern |
| --- | --- |
| Value changes the UI | `useState(initial)` |
| Keep a DOM reference | `useRef(null)` |
| Synchronize with an external system | `useEffect(setup, [dependency])` |
| Compute from current data | Calculate during render |
| Handle a specific click | Use an event handler |

## Example

```jsx
import { useEffect, useRef, useState } from "react"

export default function Timer() {
  const [seconds, setSeconds] = useState(0)
  const [running, setRunning] = useState(false)
  const start = useRef(null)

  useEffect(() => {
    if (!running) return
    const id = setInterval(() => setSeconds(s => s + 1), 1000)
    return () => clearInterval(id)
  }, [running])

  return <>
    <p>{seconds} seconds</p>
    <button ref={start} onClick={() => setRunning(v => !v)}>
      {running ? "Pause" : "Start"}
    </button>
    <button onClick={() => {
      setRunning(false)
      setSeconds(0)
      start.current?.focus()
    }}>Reset</button>
  </>
}
```

## Quick checks

Call these hooks at the top level of a component or custom hook before any early return. Omitting the dependency array runs an effect after every commit. `[]` is appropriate when setup reads no changing props or state. Cleanup runs before setup repeats and on unmount. If the timer doubles in development, check cleanup.
