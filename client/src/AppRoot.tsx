import { QueryClientProvider, type QueryClient } from "@tanstack/react-query";
import { Router } from "wouter";
import { trpc } from "@/lib/trpc";
import App from "./App";
import { RouteSEO } from "./hooks/useSEO";
import Analytics from "./components/Analytics";

/** Identical component/provider hierarchy on the server and during hydration. */
export function AppRoot({
  queryClient,
  trpcClient,
  url,
}: {
  queryClient: QueryClient;
  trpcClient: ReturnType<typeof trpc.createClient>;
  url?: string;
}) {
  return (
    <Router ssrPath={url}>
      <trpc.Provider client={trpcClient} queryClient={queryClient}>
        <QueryClientProvider client={queryClient}>
          <App />
          <RouteSEO />
          <Analytics />
        </QueryClientProvider>
      </trpc.Provider>
    </Router>
  );
}
