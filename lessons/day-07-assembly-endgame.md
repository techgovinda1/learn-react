# Day 7 · Complex logic and accessibility

[Setup and overview](overview.md) · [Topic summary](react-topic-summary.md)

**Practice project** — Word rescue in `practice/day-07`  
**Time** — 2 hours 30 minutes

## Plan · 15 minutes

For the Assembly lesson, design a word puzzle with a trail of four mountain camps. A wrong letter closes one camp. Reveal every letter before the last camp closes. List the three possible statuses and decide which controls should work in each.

## Build the first version · 40 minutes

Follow the [setup instructions](overview.md) for day-07. Type the example into `src/App.jsx` in small sections. Predict what will appear before saving.

```jsx
import { useEffect, useRef, useState } from "react"

const words = ["valley", "summit", "river", "trail"]
const camps = ["Meadow", "Forest", "Ridge", "Peak"]
const alphabet = [..."abcdefghijklmnopqrstuvwxyz"]
const pick = pool => pool[Math.floor(Math.random() * pool.length)]

export default function App() {
  const [word, setWord] = useState(() => pick(words))
  const [guesses, setGuesses] = useState([])
  const restart = useRef(null)
  const misses = guesses.filter(g => !word.includes(g))
  const won = [...word].every(c => guesses.includes(c))
  const lost = misses.length >= camps.length
  const over = won || lost
  const mask = [...word].map(c => guesses.includes(c) ? c : "_").join(" ")

  useEffect(() => {
    if (over) restart.current?.focus()
  }, [over])

  function guess(c) {
    if (!over) setGuesses(prev => prev.includes(c) ? prev : [...prev, c])
  }

  function reset() {
    setWord(pick(words.filter(w => w !== word)))
    setGuesses([])
  }

  return <main>
    <h1>Word rescue</h1>
    <p>Find the word before four camps close.</p>
    <p role="status">{won ? "You reached the summit!" :
      lost ? "Trail closed. The word was " + word :
      (camps.length - misses.length) + " camps open. Word: " +
      mask.replaceAll("_", "blank")}</p>
    <ul>{camps.map((name, i) => <li key={name}>
      {name} — {i < misses.length ? "closed" : "open"}
    </li>)}</ul>
    <p aria-hidden="true">{mask}</p>
    <p>Misses: {misses.join(", ") || "none"}</p>
    {alphabet.map(c => {
      const used = guesses.includes(c)
      const result = word.includes(c) ? "hit" : "miss"
      return <button key={c} disabled={over || used}
        className={used ? result : "unused"}
        onClick={() => guess(c)}>{c}{used && " " + result}</button>
    })}
    <button ref={restart} onClick={reset}>New word</button>
  </main>
}
```

## Trace the code · 20 minutes

Store only the chosen word and unique guesses. Filtering gives misses. Every checks whether all positions are known, so one guess reveals both letters in a repeated pair. The status announces changes and the visible mask is hidden from assistive technology to avoid reading the word twice. The answer is revealed on loss.

## Practice · 50 minutes

1. Extract Status, CampList and Keyboard. Pass guesses and onGuess to Keyboard. Keep the answer in the parent and pass only the feedback the keyboard needs.
2. Style .hit and .miss and mark missed letters in the revealed answer. Preserve text feedback. Check focus after a used button becomes disabled and move it to the next unused letter if needed.
3. Build an independent three-question React quiz. Store answers by question ID, derive the score, announce the result and implement restart. Explain which state belongs in the parent.

## Verify · 15 minutes

Temporarily initialize word to "valley". Guess l once and check both positions. Try x, z, q and j for a loss. Restart and win with v, a, l, e, y. Check Tab, Enter and Space, end-of-game focus and cleared guesses.

## Recall · 10 minutes

How would this translate to a Laravel task dashboard?

<details>
<summary>Check your answer</summary>

Keep the server records and selected filter as inputs. Derive visible tasks and counts during rendering. Use callbacks for edits and effects for synchronization with an external source.

</details>

[Day 6](day-06-tenzies.md) · [Review the course checklist](react-topic-summary.md#7-concept-checklist)
