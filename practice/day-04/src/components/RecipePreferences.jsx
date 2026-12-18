import React, { useState } from "react"

const dietaryOptions = ["Vegetarian", "Vegan", "Gluten-free", "Dairy-free", "Low-carb"]
const instructionLimit = 200

export default function RecipePreferences({ onSave, onReset }) {
  const [instructions, setInstructions] = useState("")
  const [errors, setErrors] = useState({})

  function handleReset() {
    // The browser resets uncontrolled fields. React owns the textarea.
    setInstructions("")
    onReset()
  }

  function validateForm(data) {
    const validationErrors = {}

    if(!data.cuisine) {
      validationErrors.cuisine = "please select a cusine."
    }
    if (
      !Number.isInteger(data.servings) ||
      data.servings < 1 ||
      data.servings > 20
    ) {
      validationErrors.servings =
        "Servings must be a whole number between 1 and 20."
    }
    if (!data.spice) {
      validationErrors.spice = "Please select a spice level."
    }
    if (![15, 30, 60].includes(data.cookingTime)) {
      validationErrors.cookingTime =
        "Please select a valid cooking time."
    }
    if (data.instructions.length > 200) {
      validationErrors.instructions =
        "Maximum 200 characters allowed."
    }

    return validationErrors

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

    const validationErrors = validateForm(preferences)

    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      return
    }

    onSave(preferences)
  }

  return (
    <form onSubmit={handleSubmit} onReset={handleReset} onChange={onReset} noValidate>

      <h2>Recipe Preferences</h2>

      <label htmlFor="cuisine">Cuisine</label>

      <select id="cuisine" name="cuisine" required>
        <option value="">Select cuisine</option>
        <option value="Nepali">Nepali</option>
        <option value="Indian">Indian</option>
        <option value="Italian">Italian</option>
        <option value="Chinese">Chinese</option>
      </select>
      {errors.cuisine && (
        <p className="error" role="alert">
          {errors.cuisine}
        </p>
      )}

      <label htmlFor="servings">Servings</label>

      <input
        type="number"
        name="servings"
        id="servings"
        defaultValue="2"
        min="1"
        max="20"
        className={errors.servings ? "input-error" : ""}
        aria-invalid={Boolean(errors.servings)}
      />
      
      {errors.servings && (
        <p className="error" role="alert">
          {errors.servings}
        </p>
      )}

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
        {errors.spice && (
          <p className="error" role="alert">
            {errors.spice}
          </p>
        )}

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
