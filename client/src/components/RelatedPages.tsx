import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";
import {
  getPageConnections,
  type RelatedContentContext,
} from "@shared/pageConnections";

export default function RelatedPages({
  path,
  content,
}: {
  path: string;
  content?: RelatedContentContext;
}) {
  const connections = getPageConnections(path, content);
  if (!connections.length) return null;

  return (
    <section
      aria-labelledby="related-pages-heading"
      className="border-t border-[#dce0ef] bg-[#f7f8ff] px-5 py-12 md:px-10 md:py-16"
      data-related-pages
    >
      <div className="mx-auto max-w-[1240px]">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
          <h2
            id="related-pages-heading"
            className="text-2xl font-bold tracking-tight text-[#141414] md:text-3xl"
          >
            Keep exploring
          </h2>
          <p className="max-w-xl text-sm leading-relaxed text-[#59647c]">
            Connect the capabilities, retail workflows and planning steps that
            matter to you.
          </p>
        </div>
        <ul className="grid list-none gap-6 p-0 md:grid-cols-3 md:gap-8">
          {connections.map(connection => (
            <li key={connection.href}>
              <Link
                href={connection.href}
                className="group flex h-full flex-col border-t border-[#cdd5e8] pt-5 outline-offset-4 transition-colors hover:border-[#0057ff] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0057ff]"
              >
                <span className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#0057ff]">
                  {connection.category}
                </span>
                <span className="mb-3 flex items-start justify-between gap-4 text-lg font-bold leading-snug text-[#182645]">
                  {connection.title}
                  <ArrowUpRight
                    size={20}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-[#0057ff] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none"
                  />
                </span>
                <span className="text-sm leading-relaxed text-[#59647c]">
                  {connection.description}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
