import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it.each(["/publications", "/weddingplannerindianapolis", "/corporate-events-private-parties"])("preserves the live page address %s", (path) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes(path).at(-1)?.routeId).toBe(path);
  });
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("serves the Wedding Planning page at the live site's address", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/wedding-planner-indianapolis-and-chicago");

    expect(matches.at(-1)?.routeId).toBe("/wedding-planner-indianapolis-and-chicago");
  });

  it("serves the Corporate & Social page at the live site's address", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/copy-of-wedding-planner-indianapolis");

    expect(matches.at(-1)?.routeId).toBe("/copy-of-wedding-planner-indianapolis");
  });

  it("serves the Our Team page at the live site's address", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/about");

    expect(matches.at(-1)?.routeId).toBe("/about");
  });

  it("serves the Gallery page at the live site's address", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/ourgallery");

    expect(matches.at(-1)?.routeId).toBe("/ourgallery");
  });
});
