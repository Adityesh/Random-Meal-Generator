import { Button, Chip, Surface } from "@heroui/react";
import type { MEAL_RESPONSE } from "#/api/types.ts";
import { type FC } from "react";
import { createLink } from "@tanstack/react-router";
import { ChevronsRight } from "@gravity-ui/icons";
import ImageSkeleton from "#/components/ImageSkeleton";
import clsx from "clsx";

type MealCardProps = {
  meal: MEAL_RESPONSE;
};

const ButtonLink = createLink(Button);

const MealCard: FC<MealCardProps> = ({ meal }) => {
  return (
    <Surface
      variant={"default"}
      className={clsx(
        "w-full h-full rounded-2xl overflow-hidden flex flex-col shadow-lg hover:shadow-xl transition-shadow",
      )}
    >
      <div className={"aspect-4/3 w-full relative shrink-0"}>
        <ImageSkeleton
          imgUrl={meal.strMealThumb + "/medium"}
          widthClassName={"object-cover w-full h-full"}
          skeletonProps={{
            className: "w-full h-full",
          }}
        />
        <Chip className={clsx("absolute top-2 right-2 z-10")}>
          {meal.strCategory}
        </Chip>
      </div>

      <div className={"w-full px-3 py-3 text-center grow flex flex-col"}>
        <p className={"font-bold text-xl leading-tight mb-1"}>
          {meal.strMeal.toUpperCase()}
        </p>
        <p className={"text-sm mb-4"}>{meal.strArea}</p>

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
