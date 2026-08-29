import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { queryClient } from "#/api/queryClient.ts";
import {
  getMealByIdQueryOptions,
  getRandomMealQueryOptions,
} from "#/api/queries.ts";
import { Chip } from "@heroui/react/chip";
import { Separator } from "@heroui/react/separator";
import { Surface } from "@heroui/react/surface";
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
        "flex items-center justify-center flex-col w-full lg:w-[75%] mx-auto px-4 pb-12",
        darkMode && "text-white",
      )}
    >
      <div className={"mb-8 w-full"}>
        <div
          className={
            "relative w-[80%] sm:w-[50%] lg:w-[40%] xl:w-[25%] aspect-square mx-auto rounded-2xl overflow-hidden shadow-lg"
          }
        >
          <ImageSkeleton imgUrl={meal.strMealThumb} width={800} priority={true} />
        </div>
        <p className={"text-center font-bold mt-5 text-2xl sm:text-3xl tracking-tight"}>
          {meal.strMeal.toUpperCase()}
        </p>
        <div className={"flex items-center justify-center gap-3 mt-4"}>
          {meal.strCategory && (
            <Chip color={"accent"} className={"shadow-sm"}>
              <ShoppingBasket />
              <Chip.Label>{meal.strCategory}</Chip.Label>
            </Chip>
          )}
          {meal.strArea && (
            <Chip color={"success"} className={"shadow-sm"}>
              <LocationArrowFill />
              <Chip.Label>{meal.strArea}</Chip.Label>
            </Chip>
          )}
        </div>
      </div>
      <Surface
        variant={"default"}
        className={clsx("mb-8 w-[95%] sm:w-[90%] xl:w-[55%] p-6 sm:p-8 rounded-2xl shadow-sm", darkMode && "dark text-white")}
      >
        <p
          className={
            "text-center border-b-2 border-primary w-fit mx-auto mb-6 text-2xl font-bold pb-1"
          }
        >
          Ingredients
        </p>
        <ol className={"w-full space-y-2"}>
          {ingredientList.map((item, index) => (
            <Fragment key={index}>
              <li className={"w-full flex items-center justify-between py-2 text-sm sm:text-base"}>
                <span className={"font-semibold text-neutral-800 dark:text-neutral-100"}>{item.ingredient}</span>
                <span className={"text-neutral-600 dark:text-neutral-300 font-medium"}>{item.measure}</span>
              </li>
              <Separator />
            </Fragment>
          ))}
        </ol>
      </Surface>
      <Surface
        variant={"default"}
        className={clsx("mb-8 w-[95%] sm:w-[90%] xl:w-[55%] p-6 sm:p-8 rounded-2xl shadow-sm", darkMode && "dark text-white")}
      >
        <p
          className={
            "text-center border-b-2 border-primary w-fit mx-auto mb-6 text-2xl font-bold pb-1"
          }
        >
          Instructions
        </p>
        <p className={"leading-relaxed text-sm sm:text-base whitespace-pre-wrap text-neutral-700 dark:text-neutral-200 text-justify"}>
          {meal.strInstructions}
        </p>
      </Surface>
      <YoutubeEmbed
        url={meal.strYoutube}
        className={"w-[95%] sm:w-[90%] xl:w-[55%] min-h-72 mb-8 aspect-video rounded-2xl overflow-hidden shadow-lg"}
        allowFullScreen
      />
    </div>
  );
}
