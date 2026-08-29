import type { FC } from "react";
import type { MEAL_RESPONSE } from "#/api/types.ts";
import MealCard from "#/components/MealCard";

interface MealsListProps {
  meals: MEAL_RESPONSE[] | undefined;
}

const MealsList: FC<MealsListProps> = ({ meals }) => {
  return (
    <>
      <div
        className={
          "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 lg:gap-8 mx-4 sm:mx-8 pb-12"
        }
      >
        {meals &&
          meals.map((meal, index) => {
            return <MealCard key={meal.idMeal} meal={meal} priority={index === 0} />;
          })}
      </div>
      {meals?.length === 0 && (
        <div className={"text-center py-16 px-4 w-full"}>
          <p className={"text-2xl font-bold mb-2 text-neutral-700 dark:text-neutral-200"}>
            No Meals Found
          </p>
          <p className={"text-sm text-neutral-500 dark:text-neutral-400"}>
            Try clearing or adjusting your search filters.
          </p>
        </div>
      )}
    </>
  );
};

export default MealsList;
