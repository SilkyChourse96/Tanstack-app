import Layout, { NotFound } from "@/components/layout/Layout";
import CharacterDetailPage from "@/pages/characterDetailsPage/CharacterDetailPage";
import CharactersPage from "@/pages/characterPage/CharactersPage";
import {
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";

const RootRoute = createRootRoute({
  component: Layout,
  notFoundComponent: NotFound,
});

const CharactersRoute = createRoute({
  getParentRoute: () => RootRoute,
  path: "/",
  component: CharactersPage,
});

const CharacterRoute = createRoute({
  getParentRoute: () => RootRoute,
  path: "/character/$id",
  component: CharacterDetailPage,
});

const routeTree = RootRoute.addChildren([CharactersRoute, CharacterRoute]);

export const router = createRouter({
  routeTree,
});
