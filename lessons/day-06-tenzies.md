# Day 6 · Derived state and dice logic

[Setup and overview](overview.md) · [Topic summary](react-topic-summary.md)

**Practice project** — Hold and roll in `practice/day-06`  
**Time** — 2 hours 30 minutes

## Plan · 15 minutes

Use the Tenzies lesson to practice a small original variation. Roll six dice and hold matching pairs. Finish with three different pairs, all held. Write down a winning set and a near miss before coding.

## Build the first version · 40 minutes

Follow the [setup instructions](overview.md) for day-06. Type the example into `src/App.jsx` in small sections. Predict what will appear before saving.

```jsx
import { useEffect, useRef, useState } from "react"

const roll = () => Math.floor(Math.random() * 6) + 1
function fresh() {
  return Array.from({ length: 6 }, (_, id) =>
    ({ id, value: roll(), held: false }))
}

function Die({ die, toggle, locked }) {
  return <button disabled={locked} aria-pressed={die.held}
    onClick={() => toggle(die.id)}>
    Die {die.id + 1}: {die.value} {die.held ? "Held" : "Free"}
  </button>
}

export default function App() {
  const [dice, setDice] = useState(fresh)
  const action = useRef(null)
  const values = dice.map(d => d.value)
  const won = dice.every(d => d.held) &&
    values.every(v => values.filter(x => x === v).length === 2)

  useEffect(() => {
    if (won) action.current?.focus()
  }, [won])

  function toggle(id) {
    setDice(prev => prev.map(d =>
      d.id === id ? { ...d, held: !d.held } : d))
  }

  function play() {
    if (won) return setDice(fresh())
    setDice(dice.map(d => d.held ? d : { ...d, value: roll() }))
  }

  return <main>
    <h1>Three pairs</h1>
    <p role="status">{won ? "Three pairs complete!" :
      "Hold three different pairs. Select a held die to release it."}</p>
    {dice.map(d => <Die key={d.id} die={d} toggle={toggle} locked={won} />)}
    <button ref={action} onClick={play}>{won ? "Play again" : "Roll"}</button>
  </main>
}
```

## Trace the code · 20 minutes

Passing fresh as a function defers initialization until React needs initial state. Each die keeps its ID across rolls. The win check counts occurrences of every face. With six dice, exactly two occurrences per face implies three distinct pairs. Focus is a DOM side effect. The win result itself can be calculated during rendering.

## Practice · 50 minutes

1. Extract hasWon(dice) and test it with fixed values. Compare this rule to a single matching group using values.every(v => v === values[0]).
2. Add a roll counter. Increase it only when a free die can roll. Reset it on replay and show a hint if all dice are held without winning.
3. Style button[aria-pressed="true"] and :focus-visible. Keep the Held label so color is optional.

## Verify · 15 minutes

With every die held, [1,1,2,2,3,3] wins and [1,1,1,1,3,3] fails. Release one die in the first set and check that the win disappears in your helper test. Verify replay clears all holds.

## Recall · 10 minutes

Why avoid a separate won state variable?

<details>
<summary>Check your answer</summary>

It can become stale after a toggle or reset. Deriving it from dice keeps every screen consistent with the current roll.

</details>

[Day 5](day-05-effects-and-api.md) · [Day 7](day-07-assembly-endgame.md)
