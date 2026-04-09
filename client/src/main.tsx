import { trpc } from "@/lib/trpc";
import { UNAUTHED_ERR_MSG } from '@shared/const';
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { httpBatchLink, TRPCClientError } from "@trpc/client";
import { createRoot } from "react-dom/client";
import superjson from "superjson";
import App from "./App";
import { getLoginUrl } from "./const";
import "./index.css";

// Boot diagnostic — visible in DOM even if console is suppressed
document.documentElement.dataset.appBoot = String(Date.now());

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

try {
  const rootEl = document.getElementById("root");
  document.documentElement.dataset.rootFound = rootEl ? "yes" : "no";
  
  if (rootEl) {
    const root = createRoot(rootEl);
    document.documentElement.dataset.rootCreated = "yes";
    
    root.render(
      <trpc.Provider client={trpcClient} queryClient={queryClient}>
        <QueryClientProvider client={queryClient}>
          <App />
        </QueryClientProvider>
      </trpc.Provider>
    );
    document.documentElement.dataset.renderCalled = "yes";
  }
} catch (err: any) {
  document.documentElement.dataset.bootError = err?.message?.slice(0, 200) || "unknown";
  // Also write to DOM so it's visible
  const errDiv = document.createElement("div");
  errDiv.style.cssText = "position:fixed;top:0;left:0;right:0;padding:20px;background:red;color:white;z-index:99999;font-family:monospace;white-space:pre-wrap";
  errDiv.textContent = "Boot Error: " + (err?.stack || err?.message || String(err));
  document.body.appendChild(errDiv);
}
