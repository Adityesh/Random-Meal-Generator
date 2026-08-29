import { createRootRoute, Outlet } from "@tanstack/react-router";

import "../styles.css";
import Nav from "#/components/Nav";
import { useAtomValue } from "jotai";
import { darkModeAtom } from "#/store";
import clsx from "clsx";
import NavigateToTop from "#/components/NavigateToTop";

export const Route = createRootRoute({
  component: RootComponent,
});

function RootComponent() {
  const darkMode = useAtomValue(darkModeAtom);
  return (
    <div className={clsx("min-h-screen bg-background", darkMode && "dark")}>
      <Nav />
      <main id="main-content" className="w-full">
        <Outlet />
      </main>
      <NavigateToTop />
    </div>
  );
}
