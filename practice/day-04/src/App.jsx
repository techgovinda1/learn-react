import React, { useState } from "react"

function IngredientForm({ onAdd }) {
  const [name, setName] = useState("")

  function submit(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const ingredient = data.get("ingredient").trim().toLowerCase()
    if (onAdd(ingredient)) setName("")
  }

  return (
    <form onSubmit={submit}>
      <label htmlFor="ingredient">Ingredient</label>
      <div className="row">
        <input id="ingredient" name="ingredient" required
          value={name} onChange={event => setName(event.target.value)}
          placeholder="Try rice, peas or carrots" />
        <button type="submit">Add ingredient</button>
      </div>
    </form>
  )
}

export default function App() {
  const [items, setItems] = useState([])
  const [error, setError] = useState("")
  const [showRecipe, setShowRecipe] = useState(false)

  function addIngredient(ingredient) {
    if (!ingredient || items.includes(ingredient)) {
      setError(ingredient ? "Already on your list." : "Enter an ingredient.")
      return false
    }
    setItems(previous => [...previous, ingredient])
    setError("")
    setShowRecipe(false)
    return true
  }

  // Practice 1: add removeIngredient here and hide any outdated suggestion.
  return (
    <main>
      <small>Day 04 · Forms and shared state</small>
      <h1>Recipe generator</h1>
      <p>Add three or more ingredients to get a simple meal idea.</p>
      <IngredientForm onAdd={addIngredient} />
      <p role="alert">{error}</p>
      <h2>My ingredients</h2>
      {items.length === 0 && <p>Your ingredient list is empty.</p>}
      <ul>
        {items.map(item => <li key={item}>{item}</li>)}
      </ul>
      {items.length >= 3 && (
        <button onClick={() => setShowRecipe(true)}>Suggest a dish</button>
      )}
      {showRecipe && <p role="status">Try a bowl with {items.join(", ")}.</p>}
    </main>
  )
}
