import { Button } from "@heroui/react/button";
import { Chip } from "@heroui/react/chip";
import { Surface } from "@heroui/react/surface";
import type { MEAL_RESPONSE } from "#/api/types.ts";
import { type FC } from "react";
import { createLink } from "@tanstack/react-router";
import { ChevronsRight } from "@gravity-ui/icons";
import ImageSkeleton from "#/components/ImageSkeleton";
import clsx from "clsx";
import { useAtomValue } from "jotai";
import { darkModeAtom } from "#/store";

type MealCardProps = {
  meal: MEAL_RESPONSE;
  priority?: boolean;
};

const ButtonLink = createLink(Button);

const MealCard: FC<MealCardProps> = ({ meal, priority = false }) => {
  const darkMode = useAtomValue(darkModeAtom);
  return (
    <Surface
      variant={"default"}
      className={clsx(
        "w-full h-full rounded-2xl overflow-hidden flex flex-col shadow-lg hover:shadow-xl transition-shadow",
        darkMode && "dark text-white",
      )}
    >
      <div className={"aspect-4/3 w-full relative shrink-0"}>
        <ImageSkeleton
          imgUrl={meal.strMealThumb}
          width={480}
          priority={priority}
          widthClassName={"object-cover w-full h-full"}
          skeletonProps={{
            className: "w-full h-full",
          }}
        />
        {meal.strCategory && (
          <Chip className={clsx("absolute top-2 right-2 z-10 shadow-sm")}>
            {meal.strCategory}
          </Chip>
        )}
      </div>

      <div className={"w-full px-3 py-3 text-center grow flex flex-col justify-between"}>
        <div>
          <p className={"font-bold text-lg leading-tight mb-1 line-clamp-2"}>
            {meal.strMeal.toUpperCase()}
          </p>
          {meal.strArea ? (
            <p className={clsx("text-sm mb-4", darkMode ? "text-neutral-300" : "text-neutral-600")}>
              {meal.strArea}
            </p>
          ) : (
            <div className="mb-2" />
          )}
        </div>

        <ButtonLink
          to="/meals/$mealId"
          params={{
            mealId: meal.idMeal,
          }}
          className={"w-full mt-auto"}
        >
          View Recipe <ChevronsRight />
        </ButtonLink>
      </div>
    </Surface>
  );
};

export default MealCard;
