import React, { useState } from "react"
import FormError from "./FormError"
import validatePreferences, { instructionLimit } from "../utils/validatePreferences"

const dietaryOptions = ["Vegetarian", "Vegan", "Gluten-free", "Dairy-free", "Low-carb"]

export default function RecipePreferences({ onSave, onReset }) {
  const [instructions, setInstructions] = useState("")
  const [errors, setErrors] = useState({})

  const counterClass =
    instructions.length >= 180
      ? "danger"
      : instructions.length >= 150
        ? "warning"
        : "normal"

  function handleReset() {
    // The browser resets uncontrolled fields. React owns the textarea.
    setInstructions("")
    onReset()
    setErrors({})
  }


  function readPreferences(form) {
    const formData = new FormData(form)
    return {
      ...Object.fromEntries(formData),
      dietary: formData.getAll("dietary"),
      servings: Number(formData.get("servings")),
      cookingTime: Number(formData.get("cookingTime"))
    }

  }

  function handleChange(event) {
    // Invalidate the saved recipe while keeping the current form inputs.
    onReset()
    const field = event.target.name
    if (!errors[field]) return

    const updated = validatePreferences(readPreferences(event.currentTarget))
    if (!updated[field]) {
      setErrors(previous => {
        const next = { ...previous }
        delete next[field]
        return next
      })
    }
  }

  function handleSubmit(event) {
    event.preventDefault()
    const preferences = readPreferences(event.currentTarget)
    const validationErrors = validatePreferences(preferences)

    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      return
    }

    onSave(preferences)
  }

  return (
    <form onSubmit={handleSubmit} onReset={handleReset} onChange={handleChange} noValidate>

      <h2>Recipe Preferences</h2>

      <label htmlFor="cuisine">Cuisine</label>

      <select id="cuisine" name="cuisine" required aria-invalid={Boolean(errors.cuisine)}>
        <option value="">Select cuisine</option>
        <option value="Nepali">Nepali</option>
        <option value="Indian">Indian</option>
        <option value="Italian">Italian</option>
        <option value="Chinese">Chinese</option>
      </select>

      <FormError message={errors.cuisine} />

      <label htmlFor="servings">Servings</label>

      <input
        type="number"
        name="servings"
        id="servings"
        defaultValue="2"
        min="1"
        max="20"
        required
        className={errors.servings ? "input-error" : ""}
        aria-invalid={Boolean(errors.servings)}
      />
      
      <FormError message={errors.servings} />

      <fieldset aria-invalid={Boolean(errors.spice)}>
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
        <FormError message={errors.spice} />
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

      <select id="cookingTime" name="cookingTime" aria-invalid={Boolean(errors.cookingTime)}>
        <option value="15">15 minutes</option>
        <option value="30">30 minutes</option>
        <option value="60">60 minutes</option>
      </select>
      <FormError message={errors.cookingTime} />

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
        aria-invalid={Boolean(errors.instructions)}
      />
      <p id="instruction-count" className={counterClass}>
        {instructions.length} / {instructionLimit} characters
      </p>
      <FormError message={errors.instructions} />

      <div className="row">
        <button type="submit">Save Preferences</button>
        <button type="reset">Reset Preferences</button>
      </div>

    </form>
  )
}
