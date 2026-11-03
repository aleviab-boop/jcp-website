// The production preload shim skips lazy CSS; keep these page-scoped styles in the root bundle.
import "./pages/Portfolio.css";
import "./pages/PortfolioSection.css";
import "./pages/ProductDetail.css";
import "./pages/ProductsDirectory.css";
import "./pages/SolutionsHub.css";
import "./components/PortfolioMegaMenu.css";
import "./pages/editions2027.css";
import "./components/editions2027/interactive-hero.css";
import "./components/editions2027/release-explorer.css";
import "./components/editions2027/product-showcase.css";
import "./components/editions2027/ratio-pack-demo.css";
import "./components/editions2027/operations-demos.css";
import "./components/editions2027/capability-atlas.css";
import "./components/editions2027/aria-product-gallery.css";
import { trpc } from "@/lib/trpc";
import { UNAUTHED_ERR_MSG } from "@shared/const";
import { QueryClient } from "@tanstack/react-query";
import { httpBatchLink, TRPCClientError } from "@trpc/client";
import { createRoot, hydrateRoot } from "react-dom/client";
import superjson from "superjson";
import { AppRoot } from "./AppRoot";
import { getLoginUrl } from "./const";
import "./index.css";
import "./components/SiteAccessibility.css";

const queryClient = new QueryClient();

const redirectToLoginIfUnauthorized = (error: unknown) => {
  if (!(error instanceof TRPCClientError)) return;
  if (typeof window === "undefined") return;

  const isUnauthorized = error.message === UNAUTHED_ERR_MSG;

  if (!isUnauthorized) return;

  window.location.href = getLoginUrl();
};

queryClient.getQueryCache().subscribe(event => {
  if (event.type === "updated" && event.action.type === "error") {
    const error = event.query.state.error;
    redirectToLoginIfUnauthorized(error);
    console.error("[API Query Error]", error);
  }
});

queryClient.getMutationCache().subscribe(event => {
  if (event.type === "updated" && event.action.type === "error") {
    const error = event.mutation.state.error;
    redirectToLoginIfUnauthorized(error);
    console.error("[API Mutation Error]", error);
  }
});

const trpcClient = trpc.createClient({
  links: [
    httpBatchLink({
      url: "/api/trpc",
      transformer: superjson,
      fetch(input, init) {
        return globalThis.fetch(input, {
          ...(init ?? {}),
          credentials: "include",
        });
      },
    }),
  ],
});

const rootElement = document.getElementById("root")!;
const app = <AppRoot queryClient={queryClient} trpcClient={trpcClient} />;
if (rootElement.dataset.ssr === "true") {
  hydrateRoot(rootElement, app);
} else {
  createRoot(rootElement).render(app);
}
