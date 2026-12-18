export const instructionLimit = 200

export default function validatePreferences(data) {
    const validationErrors = {}

    if(!data.cuisine) {
      validationErrors.cuisine = "Please select a cuisine."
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
    if ((data.instructions ?? "").length > instructionLimit) {
      validationErrors.instructions =
        `Maximum ${instructionLimit} characters allowed.`
    }

    return validationErrors

}
