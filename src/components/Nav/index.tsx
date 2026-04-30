import ThemeToggle from "#/components/ThemeToggle";
import { Button, ProgressBar, Surface, Tooltip } from "@heroui/react";
import { ArrowsRotateRight } from "@gravity-ui/icons";
import {
  Link,
  useNavigate,
  useParams,
  useRouterState,
} from "@tanstack/react-router";
import { queryClient } from "#/api/queryClient.ts";
import { useIsFetching } from "@tanstack/react-query";

const Nav = () => {
  const isLoading = useRouterState({ select: (s) => s.status === "pending" });
  const isFetching = useIsFetching();

  const loading = isLoading || isFetching > 0;

  console.log({ isLoading, isFetching, loading });

  const { mealId } = useParams({ strict: false });
  const navigate = useNavigate();
  // const [darkMode] = useAtom(darkModeAtom);

  const onRandomBtnClick = async () => {
    if (mealId !== undefined && mealId === "random") {
      await queryClient.invalidateQueries({ queryKey: ["meal", "random"] });
      return;
    }
    await navigate({ to: "/meals/$mealId", params: { mealId: "random" } });
  };

  return (
    <>
      <Surface
        variant="secondary"
        className={"flex items-center justify-between w-full px-2 py-4"}
      >
        <Link to="/">
          <div className={"flex items-center"}>
            <img src={"/logo48.png"} alt="logo" className={"mr-4"} />
            <p>Meal Generator</p>
          </div>
        </Link>
        <div className={"flex items-center"}>
          <Tooltip delay={0}>
            <Button
              isIconOnly
              variant="primary"
              className={"mr-4"}
              onPress={onRandomBtnClick}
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
      <ProgressBar
        isIndeterminate
        aria-label="Loading"
        className={`mb-8 w-full ${loading ? "opacity-100" : "opacity-0"}`}
      >
        <ProgressBar.Track>
          <ProgressBar.Fill />
        </ProgressBar.Track>
      </ProgressBar>
    </>
  );
};

export default Nav;
