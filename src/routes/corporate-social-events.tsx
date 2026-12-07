import { createFileRoute, redirect } from "@tanstack/react-router";

// Demo address for the Corporate & Social page; the page itself keeps the live site's address.
export const Route = createFileRoute("/corporate-social-events")({
  beforeLoad: () => {
    throw redirect({ to: "/copy-of-wedding-planner-indianapolis", statusCode: 301 });
  },
});
