import React, { useState } from "react"

const dietaryOptions = ["Vegetarian", "Vegan", "Gluten-free", "Dairy-free", "Low-carb"]
const instructionLimit = 200

export default function RecipePreferences({ onSave, onReset }) {
  const [instructions, setInstructions] = useState("")

  function handleReset() {
    // The browser resets uncontrolled fields. React owns the textarea.
    setInstructions("")
    onReset()
  }

  function handleSubmit(event) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)

    const preferences = {
      ...Object.fromEntries(formData),
      dietary: formData.getAll("dietary"),
      servings: Number(formData.get("servings")),
      cookingTime: Number(formData.get("cookingTime"))
    }

    onSave(preferences)
  }

  return (
    <form onSubmit={handleSubmit} onReset={handleReset} onChange={onReset}>

      <h2>Recipe Preferences</h2>

      <label htmlFor="cuisine">Cuisine</label>

      <select id="cuisine" name="cuisine" required>
        <option value="">Select cuisine</option>
        <option value="Nepali">Nepali</option>
        <option value="Indian">Indian</option>
        <option value="Italian">Italian</option>
        <option value="Chinese">Chinese</option>
      </select>

      <label htmlFor="servings">Servings</label>

      <input
        type="number"
        id="servings"
        name="servings"
        min="1"
        max="20"
        defaultValue="2"
        required
      />

      <fieldset>
        <legend>Spice Level</legend>

        <label>
          <input
            type="radio"
            name="spice"
            value="Mild"
          />
          Mild
        </label>

        <label>
          <input
            type="radio"
            name="spice"
            value="Medium"
            defaultChecked
          />
          Medium
        </label>

        <label>
          <input
            type="radio"
            name="spice"
            value="Hot"
          />
          Hot
        </label>
      </fieldset>

      <fieldset>
        <legend>Dietary Preferences</legend>

        {dietaryOptions.map(option => (
          <label key={option}>
            <input type="checkbox" name="dietary" value={option} />
            {option}
          </label>
        ))}
      </fieldset>

      <label htmlFor="cookingTime">
        Cooking Time
      </label>

      <select id="cookingTime" name="cookingTime">
        <option value="15">15 minutes</option>
        <option value="30">30 minutes</option>
        <option value="60">60 minutes</option>
      </select>

      <label htmlFor="instructions">
        Special Instructions
      </label>

      <textarea
        id="instructions"
        name="instructions"
        rows={4}
        value={instructions}
        onChange={event => setInstructions(event.target.value)}
        maxLength={instructionLimit}
        aria-describedby="instruction-count"
        placeholder="Enter cooking instructions..."
      />
      <p id="instruction-count">{instructions.length} / {instructionLimit} characters</p>

      <div className="row">
        <button type="submit">Save Preferences</button>
        <button type="reset">Reset Preferences</button>
      </div>

    </form>
  )
}
