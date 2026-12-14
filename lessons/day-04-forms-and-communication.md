# Day 4 · Forms and shared state

[Setup and overview](overview.md) · [Topic summary](react-topic-summary.md)

**Practice project** — Chef Claude in `practice/day-04`  
**Time** — 2 hours 30 minutes

## Plan · 15 minutes

Draw the form, ingredient list and recipe panel as siblings. Put shared ingredients in their closest common parent. This exercise uses a local recipe suggestion so you can practice the UI without an AI account.

## Build the first version · 40 minutes

Follow the [setup instructions](overview.md) for day-04. Type the example into `src/App.jsx` in small sections. Predict what will appear before saving.

```jsx
import { useState } from "react"

function IngredientForm({ onAdd }) {
  const [name, setName] = useState("")
  function submit(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    if (onAdd(data.get("ingredient").trim())) setName("")
  }
  return <form onSubmit={submit}>
    <label>Ingredient <input name="ingredient" required
      value={name} onChange={e => setName(e.target.value)} /></label>
    <button>Add</button>
  </form>
}

export default function App() {
  const [items, setItems] = useState([])
  const [error, setError] = useState("")
  const [show, setShow] = useState(false)
  function add(value) {
    const item = value.toLowerCase()
    if (!item || items.includes(item)) {
      setError("Enter a new ingredient.")
      return false
    }
    setItems(prev => [...prev, item])
    setError("")
    setShow(false)
    return true
  }
  return <main>
    <h1>Recipe ideas</h1>
    <IngredientForm onAdd={add} />
    <p role="alert">{error}</p>
    {items.length > 0 && <ul>{items.map(i => <li key={i}>{i}</li>)}</ul>}
    {items.length >= 3 &&
      <button onClick={() => setShow(true)}>Suggest a dish</button>}
    {show && <p>Try a bowl with {items.join(", ")}.</p>}
  </main>
}
```

## Trace the code · 20 minutes

The input is controlled by local state. FormData reads fields by name. The callback returns a success flag so the form can keep rejected input. A comparison produces a boolean and prevents JSX from displaying a stray zero. With React 19, try a form action={save} where save receives FormData directly. Remove the onSubmit handler for that version.

## Practice · 50 minutes

1. Create a preference form with a notes textarea, a cuisine select, serving-size radios and two checkboxes named diet. Read single values with Object.fromEntries(data) and all diets with data.getAll("diet").
2. Extract IngredientList. Pass a remove callback from App and reset show after a removal. Reuse this pattern for a row of sound pads with an active flag per pad.
3. Sketch a POST /api/recipes request with { ingredients: items }. Laravel should validate the list, call the provider through a service and return a recipe string. Keep credentials server-side. Plan loading, failure and retry states.

## Verify · 15 minutes

Submit spaces, then Rice and rice. Only one rice should appear. Add two more ingredients and request a suggestion. Adding a fourth must hide the old result.

## Recall · 10 minutes

Why can the input stay local while items live in App?

<details>
<summary>Check your answer</summary>

Only the form needs the draft. Both the list and the suggestion need accepted values, so their parent owns those values.

</details>

[Day 3](day-03-state-management.md) · [Day 5](day-05-effects-and-api.md)
