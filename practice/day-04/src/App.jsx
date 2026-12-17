import React, { useState } from "react"
import RecipePreferences from "./components/RecipePreferences"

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
  const remaining = Math.max(0, 3 - items.length)
  const [preferences, setPreferences] = useState(null)

  function savePreferences(data) {
    setPreferences(data)
    setShowRecipe(false)
  }

  function addIngredient(ingredient) {
    if (ingredient.length < 3) {
      setError(
        ingredient
          ? "Enter at least 3 characters."
          : "Enter an ingredient."
      )
      return false
    }

    if (items.includes(ingredient)) {
      setError("Already on your list.")
      return false
    }

    setItems(previous => [...previous, ingredient])
    setError("")
    setShowRecipe(false)

    return true
  }

  function removeIngredient(ingredient) {
    setItems(previous =>
      previous.filter(item => item !== ingredient)
    )

    setShowRecipe(false)
  }

  function clearAllIngredients() {
    setItems([])
    setError("")
    setShowRecipe(false)
  }

  return (
    <main>
      <small>Day 04 · Forms and shared state</small>
      <h1>Recipe generator</h1>
      <p>Add three or more ingredients to get a simple meal idea.</p>
      <p area-live="polite">
        {remaining === 0
        ? "Ready to generate a receipe.": `Add ${remaining} more ${
          remaining === 1 ? 'ingredient' : 'ingredients'
        }`
        }
      </p>
      <IngredientForm onAdd={addIngredient} />
      <p role="alert">{error}</p>
      <h2>My ingredients ({items.length})</h2>
      {items.length === 0 && <p>Your ingredient list is empty.</p>}
      <button onClick={clearAllIngredients} disabled={items.length === 0}>Clear all Ingredients</button>
      <ul>
        {items.map(item => <li key={item}>{item} <button onClick={() => removeIngredient(item)}>Delete</button></li>)}
      </ul>

      {items.length >= 3 && (
        <RecipePreferences onSave={savePreferences} />
      )}
    
      {remaining === 0 && (
        <button onClick={() => setShowRecipe(true)}>
          Suggest a dish
        </button>
      )}

      {preferences && (
        <section className="preferences-summary">
          <h2>Your Preferences</h2>

          <p>Cuisine: {preferences.cuisine}</p>

          <p>Servings: {preferences.servings}</p>

          <p>Spice Level: {preferences.spice}</p>

          <p>
            Dietary Preferences:
            {preferences.dietary.join(", ") || " None"}
          </p>

          <p>
            Cooking Time: {preferences.cookingTime} minutes
          </p>

          <p>
            Instructions: {preferences.instructions || "None"}
          </p>
        </section>
      )}
      {showRecipe && <p role="status">Try a bowl with {items.join(", ")}.</p>}
    </main>
  )
}
