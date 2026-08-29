import type { MEAL_RESPONSE } from "#/api/types.ts";
import type { SearchFiltersAtomType } from "#/store";
import type { Key } from "@heroui/react/rac";
import { FILTER_TYPE, type MealFilterType } from "#/api/mealDb.ts";

type MealIngredient = {
  ingredient: string;
  measure: string;
};

export const getIngredientListFromMeal = (meal?: MEAL_RESPONSE) => {
  const mealIngredients: MealIngredient[] = [];
  if (!meal) return mealIngredients;
  for (let i = 0; i <= 20; i++) {
    const ingredientKey = `strIngredient${i}` as keyof MEAL_RESPONSE;
    const measureKey = `strMeasure${i}` as keyof MEAL_RESPONSE;
    const ingredient = meal[ingredientKey];
    const measure = meal[measureKey];
    if (!ingredient || !measure) continue;
    mealIngredients.push({
      measure: measure.trim(),
      ingredient: ingredient.trim(),
    });
  }
  return mealIngredients;
};

export interface SelectOptionType {
  id: string;
  name: string;
}

export function getSelectOptions<T>(
  data: T[],
  idKey: keyof T,
  nameKey: keyof T,
) {
  const selectOptions: SelectOptionType[] = [];
  data.forEach((option) => {
    selectOptions.push({
      id: option[idKey] as string,
      name: option[nameKey] as string,
    });
  });
  return selectOptions;
}

export function convertAtomFilterToSearchFilter(
  atomFilter: keyof SearchFiltersAtomType,
  value: string | Key | Key[] | null,
): MealFilterType | null {
  if (value == null) return null;
  const mealType: MealFilterType = {
    value: value.toString(),
    type: FILTER_TYPE.INGREDIENT,
  };
  switch (atomFilter) {
    case "search":
      mealType.type = FILTER_TYPE.SEARCH;
      break;
    case "ingredient":
      mealType.type = FILTER_TYPE.INGREDIENT;
      break;
    case "area":
      mealType.type = FILTER_TYPE.AREA;
      break;
    case "category":
      mealType.type = FILTER_TYPE.CATEGORY;
      break;
    case "letter":
      mealType.type = FILTER_TYPE.LETTER;
      break;
    default:
      return null;
  }
  return mealType;
}

export const getCachedImageUrl = (originalUrl: string, width?: number) => {
  if (!originalUrl) return "";
  const cleanUrl = originalUrl.replace(/\/(preview|medium)$/, "");
  const encodedUrl = encodeURIComponent(cleanUrl);
  let proxyUrl = `https://wsrv.nl/?url=${encodedUrl}&output=webp&q=75`;

  if (width) {
    proxyUrl += `&w=${width}`;
  }
  return proxyUrl;
};
