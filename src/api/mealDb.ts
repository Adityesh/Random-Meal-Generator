import type {
  AREA,
  BASE_RESPONSE,
  CATEGORY,
  INGREDIENT,
  MEAL_CATEGORY,
  MEAL_RESPONSE,
} from "#/api/types.ts";

const BASE_URL = "https://www.themealdb.com/api/json/v1/1";

export const fetchAllAreas = async () => {
  const URL = `${BASE_URL}/list.php?a=list`;
  try {
    const response = await fetch(URL);
    if (!response.ok) {
      throw new Error("Failed to fetch all areas!");
    }
    const data = (await response.json()) as BASE_RESPONSE<AREA>;
    return data.meals;
  } catch (e) {
    if (e instanceof Error) {
      throw e;
    }
  }
};

export const fetchAllCategories = async () => {
  const URL = `${BASE_URL}/list.php?c=list`;
  try {
    const response = await fetch(URL);
    if (!response.ok) {
      throw new Error("Failed to fetch all categories!");
    }
    const data = (await response.json()) as BASE_RESPONSE<CATEGORY>;
    return data.meals;
  } catch (e) {
    if (e instanceof Error) {
      throw e;
    }
  }
};

export const fetchAllIngredients = async () => {
  const URL = `${BASE_URL}/list.php?i=list`;
  try {
    const response = await fetch(URL);
    if (!response.ok) {
      throw new Error("Failed to fetch all ingredients!");
    }
    const data = (await response.json()) as BASE_RESPONSE<INGREDIENT>;
    return data.meals;
  } catch (e) {
    if (e instanceof Error) {
      throw e;
    }
  }
};

export const fetchMealBySearch = async (search: string) => {
  const URL = `${BASE_URL}/search.php?s=${search}`;
  try {
    const response = await fetch(URL);
    if (!response.ok) {
      throw new Error("Failed to fetch meals!");
    }
    const data = (await response.json()) as BASE_RESPONSE<MEAL_RESPONSE>;
    return data.meals;
  } catch (e) {
    if (e instanceof Error) {
      throw e;
    }
  }
};

export const fetchMealByIngredient = async (ingredient: string) => {
  const URL = `${BASE_URL}/filter.php?i=${ingredient}`;
  try {
    const response = await fetch(URL);
    if (!response.ok) {
      throw new Error("Failed to fetch meals!");
    }
    const data = (await response.json()) as BASE_RESPONSE<MEAL_RESPONSE>;
    return data.meals;
  } catch (e) {
    if (e instanceof Error) {
      throw e;
    }
  }
};

export const fetchMealById = async (mealId: string) => {
  const URL = `${BASE_URL}/lookup.php?i=${mealId}`;
  try {
    const response = await fetch(URL);
    if (!response.ok) {
      throw new Error("Failed to fetch meal!");
    }
    const data = (await response.json()) as BASE_RESPONSE<MEAL_RESPONSE>;
    return data.meals[0];
  } catch (e) {
    if (e instanceof Error) {
      throw e;
    }
  }
};

export const fetchRandomMeal = async () => {
  const URL = `${BASE_URL}/random.php`;
  try {
    const response = await fetch(URL);
    if (!response.ok) {
      throw new Error("Failed to fetch meal");
    }
    const data = (await response.json()) as BASE_RESPONSE<MEAL_RESPONSE>;
    return data.meals[0];
  } catch (e) {
    if (e instanceof Error) {
      throw e;
    }
  }
};

export const fetchMealCategories = async () => {
  const URL = `${BASE_URL}/categories.php`;
  try {
    const response = await fetch(URL);
    if (!response.ok) {
      throw new Error("Failed to fetch all areas!");
    }
    const data = (await response.json()) as BASE_RESPONSE<MEAL_CATEGORY>;
    return data.meals;
  } catch (e) {
    if (e instanceof Error) {
      throw e;
    }
  }
};

export enum FILTER_TYPE {
  AREA,
  INGREDIENT,
  CATEGORY,
  SEARCH,
  LETTER,
}

export interface MealFilterType {
  value: string;
  type: FILTER_TYPE;
}

export const fetchMealByFilters = async (
  mealFilterType?: MealFilterType | null,
) => {
  let URL = BASE_URL + "/";
  if (!mealFilterType) return;
  const { type, value } = mealFilterType;
  switch (type) {
    case FILTER_TYPE.AREA:
      URL = URL + `filter.php?a=${value}`;
      break;
    case FILTER_TYPE.CATEGORY:
      URL = URL + `filter.php?c=${value}`;
      break;
    case FILTER_TYPE.INGREDIENT:
      URL = URL + `filter.php?i=${value}`;
      break;
    case FILTER_TYPE.SEARCH:
      URL = URL + `search.php?s=${value}`;
      break;
    case FILTER_TYPE.LETTER:
      URL = URL + `search.php?f=${value}`;
      break;
    default:
      break;
  }

  try {
    const response = await fetch(URL);
    if (!response.ok) {
      throw new Error("Failed to fetch meals!");
    }
    const data = (await response.json()) as BASE_RESPONSE<MEAL_RESPONSE>;
    return data.meals;
  } catch (e) {
    if (e instanceof Error) {
      throw e;
    }
  }
};
