import {
  convertAtomFilterToSearchFilter,
  getIngredientListFromMeal,
  getSelectOptions,
} from "#/utils/index.ts";
import type { MEAL_RESPONSE } from "#/api/types.ts";
import { generateMealResponse } from "#/factory";
import { FILTER_TYPE } from "#/api/mealDb.ts";

describe("getIngredientListFromMeal test", () => {
  it("should return an empty array, when no meal is passed", () => {
    const ingredientsList = getIngredientListFromMeal(undefined);
    expect(ingredientsList).toHaveLength(0);
  });

  it("should return valid array when meal is passed", () => {
    const meal: MEAL_RESPONSE = generateMealResponse({
      strIngredient1: "Ingredient 1",
      strIngredient2: "Ingredient 2",
      strIngredient3: "Ingredient 3",
      strIngredient4: "Ingredient 4",
      strIngredient5: "Ingredient 5",
      strMeasure1: "Measure 1",
      strMeasure2: "Measure 2",
      strMeasure3: "Measure 3",
      strMeasure4: "Measure 4",
      strMeasure5: "Measure 5",
    });

    const ingredientList = getIngredientListFromMeal(meal);

    expect(ingredientList).toHaveLength(5);
    expect(ingredientList).toStrictEqual([
      {
        ingredient: "Ingredient 1",
        measure: "Measure 1",
      },
      {
        ingredient: "Ingredient 2",
        measure: "Measure 2",
      },
      {
        ingredient: "Ingredient 3",
        measure: "Measure 3",
      },
      {
        ingredient: "Ingredient 4",
        measure: "Measure 4",
      },
      {
        ingredient: "Ingredient 5",
        measure: "Measure 5",
      },
    ]);
  });
});

describe("getSelectOptions test", () => {
  it("should return the select options when correct parameters are passed", () => {
    type TestSelectOption = {
      idProperty: string;
      nameProperty: string;
    };

    const selectOptions = getSelectOptions<TestSelectOption>(
      [
        {
          idProperty: "1",
          nameProperty: "name1",
        },
        {
          idProperty: "2",
          nameProperty: "name2",
        },
      ],
      "idProperty",
      "nameProperty",
    );

    expect(selectOptions).toHaveLength(2);
    expect(selectOptions).toStrictEqual([
      {
        id: "1",
        name: "name1",
      },
      {
        id: "2",
        name: "name2",
      },
    ]);
  });
});

describe("convertAtomFilterToSearchFilter test", () => {
  it.each([
    ["ingredient", FILTER_TYPE.INGREDIENT],
    ["letter", FILTER_TYPE.LETTER],
    ["area", FILTER_TYPE.AREA],
    ["category", FILTER_TYPE.CATEGORY],
    ["search", FILTER_TYPE.SEARCH],
  ] as const)(
    "should return correct meal filter type when filter type is '%s'",
    (atomFilter, expectedType) => {
      const result = convertAtomFilterToSearchFilter(atomFilter, "value");

      expect(result).toStrictEqual({
        value: "value",
        type: expectedType,
      });
    },
  );

  it("should stringify non-string values (like arrays or numbers)", () => {
    const result = convertAtomFilterToSearchFilter("search", [
      "key1",
      "key2",
    ] as any);

    expect(result).toStrictEqual({
      value: "key1,key2",
      type: FILTER_TYPE.SEARCH,
    });
  });

  it("should return null when value is null", () => {
    const result = convertAtomFilterToSearchFilter("search", null);

    expect(result).toBeNull();
  });

  it("should return null when atomFilter is invalid", () => {
    const result = convertAtomFilterToSearchFilter(
      "invalidFilter" as any,
      "value",
    );

    expect(result).toBeNull();
  });
});
