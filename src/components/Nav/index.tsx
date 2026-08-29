import ThemeToggle from "#/components/ThemeToggle";
import { Button } from "@heroui/react/button";
import { ProgressBar } from "@heroui/react/progress-bar";
import { Surface } from "@heroui/react/surface";
import { Tooltip } from "@heroui/react/tooltip";
import { ArrowsRotateRight } from "@gravity-ui/icons";
import {
  Link,
  useNavigate,
  useParams,
  useRouterState,
} from "@tanstack/react-router";
import { queryClient } from "#/api/queryClient.ts";
import { useIsFetching } from "@tanstack/react-query";
import clsx from "clsx";
import { useAtom } from "jotai";
import { darkModeAtom } from "#/store";

const Nav = () => {
  const isLoading = useRouterState({ select: (s) => s.status === "pending" });
  const isFetching = useIsFetching();

  const loading = isLoading || isFetching > 0;

  const { mealId } = useParams({ strict: false });
  const navigate = useNavigate();
  const [darkMode] = useAtom(darkModeAtom);

  const onRandomBtnClick = async () => {
    if (mealId !== undefined && mealId === "random") {
      await queryClient.invalidateQueries({ queryKey: ["meal", "random"] });
      return;
    }
    await navigate({ to: "/meals/$mealId", params: { mealId: "random" } });
  };

  return (
    <header className="sticky top-0 left-0 right-0 z-50 mb-8 bg-background/80 backdrop-blur-md">
      <Surface
        className={clsx(
          "flex items-center justify-between w-full px-4 sm:px-8 py-3.5 shadow-sm",
          darkMode && "dark",
        )}
      >
        <Link to="/" className="flex items-center group">
          <img
            src="/logo48.png"
            srcSet="/logo48.png 1x, /logo192.png 2x"
            alt="Meal Generator Logo"
            width={36}
            height={36}
            className="w-9 h-9 mr-3 group-hover:scale-105 transition-transform"
          />
          <span className={clsx("font-bold text-lg tracking-tight", darkMode ? "text-white" : "text-neutral-900")}>
            Meal Generator
          </span>
        </Link>
        <div className={"flex items-center gap-3"}>
          <Tooltip delay={0}>
            <Button
              isIconOnly
              variant="primary"
              onPress={onRandomBtnClick}
              aria-label={"Random meal"}
            >
              <ArrowsRotateRight />
            </Button>
            <Tooltip.Content>
              <p>Random Meal</p>
            </Tooltip.Content>
          </Tooltip>
          <ThemeToggle />
        </div>
      </Surface>
      <div className={clsx("w-full h-1 overflow-hidden transition-opacity duration-200", loading ? "opacity-100" : "opacity-0 pointer-events-none")}>
        <ProgressBar
          isIndeterminate
          aria-label="Loading"
          className={clsx("w-full h-1", darkMode && "dark")}
        >
          <ProgressBar.Track className="h-1">
            <ProgressBar.Fill className="h-1" />
          </ProgressBar.Track>
        </ProgressBar>
      </div>
    </header>
  );
};

export default Nav;
