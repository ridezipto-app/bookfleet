import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/packers-and-movers")({
  beforeLoad: () => {
    throw redirect({ to: "/services" });
  },
  component: () => null,
});
