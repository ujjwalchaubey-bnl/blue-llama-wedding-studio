import { createFileRoute, redirect } from "@tanstack/react-router";

// Short address for the Wedding Planning page; the page itself keeps the live site's address.
export const Route = createFileRoute("/wedding-planning")({
  beforeLoad: () => {
    throw redirect({ to: "/wedding-planner-indianapolis-and-chicago", statusCode: 301 });
  },
});
