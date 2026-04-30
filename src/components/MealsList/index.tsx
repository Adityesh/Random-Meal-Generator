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
          "grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-7 gap-8 mx-10 sm:mx-4 mb-10"
        }
      >
        {meals &&
          meals.map((meal) => {
            return <MealCard key={meal.idMeal} meal={meal} />;
          })}
      </div>
      {meals?.length === 0 && (
        <p className={"text-center text-2xl w-full"}>No Meals Found</p>
      )}
    </>
  );
};

export default MealsList;
