import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { queryClient } from "#/api/queryClient.ts";
import {
  getMealByIdQueryOptions,
  getRandomMealQueryOptions,
} from "#/api/queries.ts";
import { Chip, Separator, Surface } from "@heroui/react";
import { getIngredientListFromMeal } from "#/utils";
import { Fragment, useMemo } from "react";
import YoutubeEmbed from "#/components/YoutubeEmbed";
import { LocationArrowFill, ShoppingBasket } from "@gravity-ui/icons";
import ImageSkeleton from "#/components/ImageSkeleton";
import clsx from "clsx";
import { useAtomValue } from "jotai";
import { darkModeAtom } from "#/store";

export const Route = createFileRoute("/meals/$mealId")({
  component: RouteComponent,
  loader: ({ params }) => {
    const mealId = params.mealId;
    const isRandomMeal = mealId === "random";
    const options = isRandomMeal
      ? getRandomMealQueryOptions()
      : getMealByIdQueryOptions(mealId);
    return queryClient.ensureQueryData(options);
  },
});

function RouteComponent() {
  const darkMode = useAtomValue(darkModeAtom);
  const { mealId } = Route.useParams();
  const isRandomMeal = mealId === "random";
  const options = isRandomMeal
    ? getRandomMealQueryOptions()
    : getMealByIdQueryOptions(mealId);
  const { data: meal } = useSuspenseQuery(options);
  const ingredientList = useMemo(() => getIngredientListFromMeal(meal), [meal]);
  if (!meal) return null;

  return (
    <div
      className={clsx(
        "flex items-center justify-center flex-col w-full lg:w-[75%] mx-auto",
        darkMode && "text-white",
      )}
    >
      <div className={"mb-8 w-full"}>
        <div
          className={
            "relative w-[75%] sm:w-[50%] lg:w-[40%] xl:w-[25%] aspect-square mx-auto rounded-xl overflow-hidden"
          }
        >
          <ImageSkeleton imgUrl={meal.strMealThumb} />
        </div>
        <p className={"text-center mt-4 text-2xl"}>
          {meal.strMeal.toUpperCase()}
        </p>
        <div className={"text-center mt-4"}>
          <Chip color={"accent"} className={"mr-4"}>
            <ShoppingBasket />
            <Chip.Label>{meal.strCategory}</Chip.Label>
          </Chip>
          <Chip color={"success"}>
            <LocationArrowFill />
            <Chip.Label>{meal.strArea}</Chip.Label>
          </Chip>
        </div>
      </div>
      <Surface
        variant={"default"}
        className={"mb-8 w-[90%] xl:w-[50%] p-4 rounded-md"}
      >
        <p
          className={
            "text-center border-b-2 border-black w-fit mx-auto mb-4 text-2xl"
          }
        >
          Ingredients
        </p>
        <ol className={"w-full text-justify"}>
          {ingredientList.map((item, index) => (
            <Fragment key={index}>
              <li className={"w-full flex justify-between my-2"}>
                <span className={"font-bold"}>{item.ingredient}</span>
                <span>{item.measure}</span>
              </li>
              <Separator />
            </Fragment>
          ))}
        </ol>
      </Surface>
      <Surface
        variant={"default"}
        className={"mb-8 w-[90%] xl:w-[50%] p-4 rounded-md"}
      >
        <p
          className={
            "text-center border-b-2 border-black w-fit mx-auto mb-4 text-2xl"
          }
        >
          Instructions
        </p>
        <p className={"leading-8 whitespace-pre-wrap"}>
          {meal.strInstructions}
        </p>
      </Surface>
      <YoutubeEmbed
        url={meal.strYoutube}
        className={"w-[90%] xl:w-[50%] min-h-72 mb-8 aspect-video"}
        allowFullScreen
      />
    </div>
  );
}
