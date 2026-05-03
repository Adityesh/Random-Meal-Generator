import type { MEAL_RESPONSE } from "#/api/types.ts";

export const generateMealResponse = (
  overrides?: Partial<MEAL_RESPONSE>,
): MEAL_RESPONSE => {
  const baseMeal: MEAL_RESPONSE = {
    idMeal: "10001",
    strMeal: "Test Chicken Parmesan",
    strMealAlternate: null,
    strCategory: "Chicken",
    strArea: "Italian",
    strInstructions: "1. Cook chicken. 2. Add sauce. 3. Add cheese. 4. Bake.",
    strMealThumb: "https://www.themealdb.com/images/media/meals/test.jpg",
    strTags: "Meat,Poultry,Cheese",
    strYoutube: "https://www.youtube.com/watch?v=test",

    // Ingredients
    strIngredient1: "Chicken Breast",
    strIngredient2: "Tomato Sauce",
    strIngredient3: "Mozzarella",
    strIngredient4: "Parmesan",
    strIngredient5: "Basil",
    strIngredient6: "",
    strIngredient7: "",
    strIngredient8: "",
    strIngredient9: "",
    strIngredient10: "",
    strIngredient11: "",
    strIngredient12: "",
    strIngredient13: "",
    strIngredient14: "",
    strIngredient15: "",
    strIngredient16: "",
    strIngredient17: "",
    strIngredient18: "",
    strIngredient19: "",
    strIngredient20: "",

    // Measures
    strMeasure1: "2",
    strMeasure2: "1 cup",
    strMeasure3: "100g",
    strMeasure4: "50g",
    strMeasure5: "Leaves",
    strMeasure6: "",
    strMeasure7: "",
    strMeasure8: "",
    strMeasure9: "",
    strMeasure10: "",
    strMeasure11: "",
    strMeasure12: "",
    strMeasure13: "",
    strMeasure14: "",
    strMeasure15: "",
    strMeasure16: "",
    strMeasure17: "",
    strMeasure18: "",
    strMeasure19: "",
    strMeasure20: "",
  };

  return {
    ...baseMeal,
    ...overrides,
  };
};
