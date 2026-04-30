import { createRootRoute, Outlet } from "@tanstack/react-router";

import "../styles.css";
import Nav from "#/components/Nav";
import NavigateToTop from "#/components/NavigateToTop";

export const Route = createRootRoute({
  component: RootComponent,
});

function RootComponent() {
  return (
    <>
      <Nav />
      <Outlet />
      <NavigateToTop />
    </>
  );
}
