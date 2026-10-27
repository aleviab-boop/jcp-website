import { ArrowRight, BookOpen, CheckCircle2, Store } from "lucide-react";
import { Link, useLocation } from "wouter";
import SiteLayout from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  commerceResources,
  getCommerceResource,
  resourceHub,
  type CommerceResourceContent,
  type CommerceResourceLink,
} from "@/content/commerceResources";
import { useSEO } from "@/hooks/useSEO";
import NotFound from "@/pages/NotFound";

function RelatedLinks({ links }: { links: CommerceResourceLink[] }) {
  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-3">
      {links.map(link => (
        <li key={link.href}>
          <Link
            href={link.href}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0057FF] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            {link.label}
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

function ResourceCard({ resource }: { resource: CommerceResourceContent }) {
  const Icon = resource.kind === "guide" ? BookOpen : Store;
  return (
    <Card className="h-full transition-shadow hover:shadow-lg">
      <CardContent className="flex h-full flex-col p-6 sm:p-8">
        <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-lg bg-[#0057FF]/10">
          <Icon className="h-5 w-5 text-[#0057FF]" aria-hidden="true" />
        </div>
        <h3 className="mb-3 text-xl font-bold text-[#141414]">
          <Link
            href={resource.path}
            className="hover:text-[#0057FF] focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            {resource.title}
          </Link>
        </h3>
        <p className="mb-6 text-base leading-relaxed text-muted-foreground">
          {resource.description}
        </p>
        <Link
          href={resource.path}
          className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-[#0057FF] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          {resource.kind === "guide"
            ? "Read the guide"
            : "Explore the workflow"}
          <span className="sr-only">: {resource.title}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </CardContent>
    </Card>
  );
}

function ResourceHub() {
  useSEO({
    title: `${resourceHub.title} | JioCommerce`,
    description: resourceHub.description,
    keywords:
      "enterprise commerce resources, commerce platform evaluation, retail integration planning, commerce migration",
  });
  return (
    <SiteLayout>
      <section className="bg-gradient-to-br from-[#0057FF] via-[#0057FF]/90 to-[#0057FF]/20 px-6 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-white/80">
            Resources
          </p>
          <h1 className="mb-6 text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            {resourceHub.title}
          </h1>
          <p className="mx-auto max-w-3xl text-lg leading-relaxed text-white/85">
            {resourceHub.intro}
          </p>
        </div>
      </section>

      {(
        [
          {
            kind: "guide",
            title: "Plan your commerce project",
            description:
              "Define what to evaluate, what needs to move and how the systems will work together.",
          },
          {
            kind: "industry",
            title: "Start with your retail workflow",
            description:
              "Use your assortment, channels and operational requirements to shape the platform discussion.",
          },
        ] as const
      ).map((group, index) => (
        <section
          key={group.kind}
          className={`px-6 py-16 ${index === 0 ? "bg-gray-50" : "bg-[#F1F3FE]"}`}
          aria-labelledby={`${group.kind}-heading`}
        >
          <div className="mx-auto max-w-6xl">
            <h2
              id={`${group.kind}-heading`}
              className="mb-3 text-2xl font-bold text-[#141414] sm:text-3xl"
            >
              {group.title}
            </h2>
            <p className="mb-8 max-w-3xl text-lg leading-relaxed text-muted-foreground">
              {group.description}
            </p>
            <div
              className={`grid gap-6 md:grid-cols-2 ${group.kind === "guide" ? "xl:grid-cols-3" : ""}`}
            >
              {commerceResources
                .filter(resource => resource.kind === group.kind)
                .map(resource => (
                  <ResourceCard key={resource.path} resource={resource} />
                ))}
            </div>
          </div>
        </section>
      ))}

      <section className="px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-5 text-2xl font-bold text-[#141414]">
            Continue exploring JioCommerce
          </h2>
          <RelatedLinks
            links={[
              { label: "Explore products", href: "/products" },
              { label: "Read commerce insights", href: "/blog" },
              { label: "Explore case studies", href: "/case-studies" },
            ]}
          />
        </div>
      </section>
      <ResourceCTA
        title="Turn your brief into a working discussion"
        description="Bring your current systems, operational questions and proposed scope to the JioCommerce team."
        label="Discuss your requirements"
      />
    </SiteLayout>
  );
}

function ResourceCTA({
  title,
  description,
  label,
}: CommerceResourceContent["cta"]) {
  return (
    <section className="bg-gradient-to-r from-[#0057FF] to-[#6464FF] px-6 py-16 text-center text-white">
      <div className="mx-auto max-w-3xl">
        <h2 className="mb-4 text-2xl font-bold text-white sm:text-3xl">{title}</h2>
        <p className="mb-8 text-lg leading-relaxed text-white/85">
          {description}
        </p>
        <Button
          asChild
          className="h-auto min-h-11 max-w-full whitespace-normal bg-white px-6 py-3 text-[#0057FF] hover:bg-white/90"
        >
          <Link href="/contact-us">
            {label}
            <ArrowRight className="ml-2 h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </section>
  );
}

function ResourceDetail({ resource }: { resource: CommerceResourceContent }) {
  useSEO({
    title: `${resource.title} | JioCommerce`,
    description: resource.description,
    keywords:
      resource.kind === "guide"
        ? "enterprise commerce planning, commerce evaluation, commerce operations"
        : "retail commerce, omnichannel retail, commerce operations",
  });

  return (
    <SiteLayout>
      <section className="bg-[#EEF0FB] px-6 py-12 sm:py-16">
        <div className="mx-auto max-w-5xl">
          <nav
            aria-label="Breadcrumb"
            className="mb-8 text-sm text-muted-foreground"
          >
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-[#0057FF] hover:underline">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  href="/resources"
                  className="hover:text-[#0057FF] hover:underline"
                >
                  Resources
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-[#141414]">
                {resource.kind === "guide"
                  ? "Planning guide"
                  : "Industry workflows"}
              </li>
            </ol>
          </nav>
          <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-[#0057FF]">
            {resource.kind === "guide"
              ? "Commerce planning"
              : "Commerce by industry"}
          </p>
          <h1 className="mb-6 max-w-4xl text-3xl font-bold leading-tight tracking-tight text-[#141414] sm:text-4xl lg:text-5xl">
            {resource.title}
          </h1>
          <p className="mb-6 max-w-4xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            {resource.intro}
          </p>
          <p className="text-sm leading-relaxed text-muted-foreground">
            <span className="font-semibold text-[#141414]">For:</span>{" "}
            {resource.audience}
          </p>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-16 lg:py-16">
        <aside className="min-w-0">
          <nav
            aria-label="On this page"
            className="rounded-2xl border border-[#0057FF]/10 bg-white/70 p-6 lg:sticky lg:top-24"
          >
            <h2 className="mb-4 text-sm font-bold text-[#141414]">
              On this page
            </h2>
            <ol className="space-y-3">
              {resource.sections.map(section => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="text-sm leading-relaxed text-muted-foreground underline-offset-4 hover:text-[#0057FF] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
                  >
                    {section.title}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#common-questions"
                  className="text-sm text-muted-foreground hover:text-[#0057FF] hover:underline"
                >
                  Common questions
                </a>
              </li>
            </ol>
          </nav>
        </aside>

        <article className="min-w-0">
          <div className="space-y-12">
            {resource.sections.map(section => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-28"
                aria-labelledby={`${section.id}-heading`}
              >
                <h2
                  id={`${section.id}-heading`}
                  className="mb-5 text-2xl font-bold leading-tight text-[#141414] sm:text-3xl"
                >
                  {section.title}
                </h2>
                <div className="space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                  {section.paragraphs.map(paragraph => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                {section.checklist && (
                  <Card className="my-6 bg-[#F1F3FE]/70">
                    <CardContent className="p-5 sm:p-6">
                      <h3 className="mb-4 text-base font-semibold text-[#141414]">
                        {resource.kind === "guide"
                          ? "Planning checklist"
                          : "Questions to work through"}
                      </h3>
                      <ul className="space-y-3">
                        {section.checklist.map(item => (
                          <li
                            key={item}
                            className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground sm:text-base"
                          >
                            <CheckCircle2
                              className="mt-1 h-4 w-4 shrink-0 text-[#0057FF]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                )}
                {section.links && (
                  <div className="mt-5">
                    <RelatedLinks links={section.links} />
                  </div>
                )}
              </section>
            ))}
          </div>
        </article>
      </div>

      <section
        id="common-questions"
        className="scroll-mt-24 bg-[#F1F3FE] px-6 py-16"
        aria-labelledby="common-questions-heading"
      >
        <div className="mx-auto max-w-4xl">
          <h2
            id="common-questions-heading"
            className="mb-8 text-2xl font-bold text-[#141414] sm:text-3xl"
          >
            Common questions
          </h2>
          <div className="divide-y divide-[#0057FF]/10">
            {resource.faqs.map(faq => (
              <details key={faq.question} className="group py-5">
                <summary className="cursor-pointer text-base font-semibold leading-relaxed text-[#141414] marker:text-[#0057FF] focus-visible:outline-2 focus-visible:outline-offset-4">
                  {faq.question}
                </summary>
                <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-5 text-xl font-bold text-[#141414]">
            Continue planning
          </h2>
          <RelatedLinks
            links={[
              ...resource.relatedLinks,
              { label: "All commerce resources", href: "/resources" },
            ]}
          />
        </div>
      </section>
      <ResourceCTA {...resource.cta} />
    </SiteLayout>
  );
}

export default function CommerceResource() {
  const [location] = useLocation();
  const path = location.replace(/\/$/, "");
  if (path === resourceHub.path) return <ResourceHub />;
  const resource = getCommerceResource(path);
  return resource ? (
    <ResourceDetail key={resource.path} resource={resource} />
  ) : (
    <NotFound />
  );
}
