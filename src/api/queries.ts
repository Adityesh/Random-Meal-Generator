import {
  queryOptions,
  useQuery,
  type UseQueryOptions,
} from "@tanstack/react-query";
import {
  fetchAllAreas,
  fetchAllCategories,
  fetchAllIngredients,
  fetchMealByFilters,
  fetchMealById,
  fetchMealByIngredient,
  fetchMealBySearch,
  fetchMealCategories,
  fetchRandomMeal,
  type MealFilterType,
} from "#/api/mealDb.ts";

export const getAllAreasQueryOptions = () =>
  queryOptions({
    queryFn: () => fetchAllAreas(),
    queryKey: ["meal", "areas"],
    staleTime: 1000 * 60 * 60,
  });

export const useGetAllAreas = () => {
  return useQuery(getAllAreasQueryOptions());
};

export const getMealByIdQueryOptions = (mealId: string) =>
  queryOptions({
    queryFn: () => fetchMealById(mealId),
    queryKey: ["meal", mealId],
    staleTime: 1000 * 60 * 10,
    enabled: !mealId || mealId.length === 0,
  });

export const useGetMealById = (mealId: string) => {
  return useQuery(getMealByIdQueryOptions(mealId));
};

export const getMealSearchQueryOptions = (search: string) =>
  queryOptions({
    queryFn: () => fetchMealBySearch(search),
    queryKey: ["meal", search],
    staleTime: 1000 * 60 * 10,
  });

export const useGetMealSearch = (search: string) => {
  return useQuery(getMealSearchQueryOptions(search));
};

export const getAllCategoriesQueryOptions = () =>
  queryOptions({
    queryFn: () => fetchAllCategories(),
    queryKey: ["categories"],
    staleTime: 1000 * 60 * 60,
  });

export const useGetAllCategories = () => {
  return useQuery(getAllCategoriesQueryOptions());
};

export const getAllIngredientsQueryOptions = () =>
  queryOptions({
    queryFn: () => fetchAllIngredients(),
    queryKey: ["ingredients"],
    staleTime: 1000 * 60 * 60,
  });

export const useGetAllIngredients = () => {
  return useQuery(getAllIngredientsQueryOptions());
};

export const getAllMealCategoriesQueryOptions = () =>
  queryOptions({
    queryFn: () => fetchMealCategories(),
    queryKey: ["meal-categories"],
    staleTime: 1000 * 60 * 60,
  });

export const useGetAllMealCategories = () => {
  return useQuery(getAllMealCategoriesQueryOptions());
};

export const getRandomMealQueryOptions = () =>
  queryOptions({
    queryFn: () => fetchRandomMeal(),
    queryKey: ["meal", "random"],
    staleTime: 1000 * 60 * 10,
  });

export const useGetRandomMeal = () => {
  return useQuery(getRandomMealQueryOptions());
};

export const getMealByIngredientQueryOptions = (ingredient: string) =>
  queryOptions({
    queryFn: () => fetchMealByIngredient(ingredient),
    queryKey: ["meal", ingredient],
    staleTime: 1000 * 60 * 10,
  });

export const useGetMealByIngredient = (ingredient: string) => {
  return useQuery(getMealByIngredientQueryOptions(ingredient));
};

export const getMealByFilterQueryOptions = (
  mealFilterType?: MealFilterType | null,
  options?: Omit<UseQueryOptions, "queryKey">,
) =>
  queryOptions({
    queryFn: () => fetchMealByFilters(mealFilterType),
    queryKey: ["meal", mealFilterType],
    staleTime: 1000 * 60 * 10,
    ...options,
  });

export const useGetMealByFilter = (
  mealFilterType?: MealFilterType | null,
  options?: Omit<UseQueryOptions, "queryKey">,
) => {
  return useQuery(getMealByFilterQueryOptions(mealFilterType, options));
};
