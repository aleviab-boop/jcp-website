import { PassThrough } from "node:stream";
import { renderToPipeableStream, type PipeableStream } from "react-dom/server";
import { QueryClient } from "@tanstack/react-query";
import { httpBatchLink } from "@trpc/client";
import superjson from "superjson";
import { trpc } from "@/lib/trpc";
import { AppRoot } from "./AppRoot";
import { shouldRenderPage } from "@shared/ssrRoutes";

/** Render the real app; no data prefetch, state serialization or alternate SEO body. */
export async function render(url: string): Promise<string> {
  if (!shouldRenderPage(url))
    throw new Error("Route is not enabled for static SSR");
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { enabled: false, retry: false, gcTime: Infinity },
      mutations: { retry: false },
    },
  });
  const trpcClient = trpc.createClient({
    links: [
      httpBatchLink({
        url: "http://ssr.invalid/api/trpc",
        transformer: superjson,
        fetch: async () => {
          throw new Error("Network access is disabled during static SSR");
        },
      }),
    ],
  });
  try {
    return await new Promise<string>((resolve, reject) => {
      let completed = false;
      let stream: PipeableStream | undefined;
      const chunks: Buffer[] = [];
      const output = new PassThrough();
      const fail = (error: unknown) => {
        if (completed) return;
        completed = true;
        clearTimeout(timer);
        reject(error instanceof Error ? error : new Error(String(error)));
        stream?.abort();
        output.destroy();
      };
      const timer = setTimeout(
        () => fail(new Error("Static SSR timed out")),
        10000
      );
      output.on("data", chunk => chunks.push(Buffer.from(chunk)));
      output.on("error", fail);
      output.on("end", () => {
        if (completed) return;
        completed = true;
        clearTimeout(timer);
        resolve(Buffer.concat(chunks).toString("utf8"));
      });
      try {
        stream = renderToPipeableStream(
          <AppRoot
            queryClient={queryClient}
            trpcClient={trpcClient}
            url={url}
          />,
          {
            onAllReady() {
              if (!completed) stream?.pipe(output);
            },
            onError: fail,
            onShellError: fail,
          }
        );
      } catch (error) {
        fail(error);
      }
    });
  } finally {
    queryClient.clear();
  }
}
