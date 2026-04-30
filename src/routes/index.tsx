import { createFileRoute } from "@tanstack/react-router";
import { queryClient } from "#/api/queryClient.ts";
import { useSuspenseQuery } from "@tanstack/react-query";
import {
  getAllAreasQueryOptions,
  getAllCategoriesQueryOptions,
  getAllIngredientsQueryOptions,
  getMealSearchQueryOptions,
  useGetMealByFilter,
} from "#/api/queries.ts";
import SearchFilters from "#/components/SearchFilters";
import MealsList from "#/components/MealsList";
import type { MealFilterType } from "#/api/mealDb.ts";
import type { MEAL_RESPONSE } from "#/api/types.ts";
import { useAtom } from "jotai";
import { mealFilterTypeAtom } from "#/store";

export const Route = createFileRoute("/")({
  loader: async () => {
    return await Promise.all([
      queryClient.ensureQueryData(getAllAreasQueryOptions()),
      queryClient.ensureQueryData(getAllCategoriesQueryOptions()),
      queryClient.ensureQueryData(getAllIngredientsQueryOptions()),
      queryClient.ensureQueryData(getMealSearchQueryOptions("")),
    ]);
  },
  component: App,
});

function App() {
  const [mealFilterType, setMealFilterType] = useAtom(mealFilterTypeAtom);

  const { data: areas } = useSuspenseQuery(getAllAreasQueryOptions());
  const { data: categories } = useSuspenseQuery(getAllCategoriesQueryOptions());
  const { data: ingredients } = useSuspenseQuery(
    getAllIngredientsQueryOptions(),
  );
  const { data: meals } = useSuspenseQuery(getMealSearchQueryOptions(""));
  const { data: filteredMeals } = useGetMealByFilter(mealFilterType, {
    enabled: mealFilterType !== null,
  });

  const onFilterChange = (mealFilterType: MealFilterType | null) =>
    setMealFilterType(mealFilterType);

  return (
    <>
      <SearchFilters
        ingredients={ingredients}
        categories={categories}
        areas={areas}
        onFilterChange={onFilterChange}
      />
      <MealsList
        meals={
          mealFilterType == null ? meals : (filteredMeals as MEAL_RESPONSE[])
        }
      />
    </>
  );
}
