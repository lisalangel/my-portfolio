import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import portraitUrl from "@/assets/lisa-portrait.jpg";
import writingPortraitUrl from "@/assets/portrait/front.webp";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Lisa Langel" },
      {
        name: "description",
        content:
          "Lisa Langel is a Senior Technical Program Manager who makes complicated, messy problems easier to understand and execute.",
      },
      { property: "og:title", content: "About Lisa Langel" },
      {
        property: "og:description",
        content:
          "Senior Technical Program Manager working between strategy and execution — alignment, risk, decisions, and AI-assisted program management.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const interests = [
  "AI platforms and enterprise AI",
  "Technical program leadership",
  "Program operations and operating models",
  "Stakeholder alignment and decision-making",
  "AI-assisted program management",
  "Automation and agentic workflows",
  "Making complex work simpler and more scalable",
];

const audience = [
  {
    label: "The TPM community",
    text: "Operating practice, not theory — what actually makes programs legible.",
  },
  {
    label: "AI practitioners",
    text: "People applying AI to real program work, past the demo stage.",
  },
  {
    label: "Product managers",
    text: "Partners turning ambiguous strategy into work teams can ship.",
  },
  {
    label: "Engineers",
    text: "The people who make plans real, and the systems that support them.",
  },
  {
    label: "Mentors and mentees",
    text: "Two-way learning: structured guidance, honest questions.",
  },
];

function AboutPage() {
  return (
    <>
      <section>
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-[.55fr_1.45fr] md:py-24 lg:px-8">
          <div className="md:sticky md:top-28 md:self-start">
            <div className="relative mx-auto aspect-square w-[calc(100%_-_4rem)] max-w-sm md:w-full">
              <div aria-hidden="true" className="ring-layer -inset-3 opacity-25" />
              <div
                aria-hidden="true"
                className="ring-layer -inset-8 translate-x-3 translate-y-2 opacity-10"
              />
              <img
                src={portraitUrl}
                alt="Lisa Langel, Senior Technical Program Manager"
                width={384}
                height={384}
                fetchPriority="high"
                className="relative h-full w-full rounded-full object-cover object-center"
              />
            </div>
          </div>

          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase text-primary-ink">About me</p>
            <p className="mt-6 font-display text-3xl font-semibold leading-snug md:text-4xl">
              Somewhere between <span className="font-light italic">“wouldn’t it be cool if…”</span>{" "}
              and{" "}
              <span className="mr-1 font-script text-[1.18em] font-semibold leading-none text-primary">
                “it’s live”
              </span>{" "}
              is usually where you’ll find me
            </p>
            <div className="mt-8 space-y-6 leading-7 text-muted-foreground">
              <p>
                I’m a Technical Program Manager with 12+ years of experience turning big ideas into
                real results. What I love most? Bringing great people together, tackling interesting
                challenges, and building things that make a difference.
              </p>
              <p>
                I feel right at home when there’s a complex problem to solve, a team to bring
                together, and an idea worth bringing to life. There’s nothing quite like seeing
                something go from “what if?” to “we actually built that!”
              </p>
              <p>
                People, moving parts, tricky dependencies, and a deadline to keep things
                interesting? That’s my specialty.
              </p>
              <p>
                I’m excited about AI and all the possibilities it opens up for how we work and what
                we can build. I am always learning and love experimenting with new ideas,
                challenging the way things have always been done, and finding smarter, simpler ways
                to get things done.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="substack-heading" className="px-5 pb-16 md:pb-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl overflow-hidden border border-border bg-surface md:grid-cols-[.8fr_1.2fr]">
          <div className="relative flex items-center justify-center border-b border-border bg-secondary px-6 py-8 md:border-b-0 md:border-r md:py-12">
            <div className="w-full max-w-sm">
              <p className="mb-4 text-center font-mono text-xs uppercase tracking-widest text-primary-ink">
                Curiosity, in public
              </p>
              <img
                src={writingPortraitUrl}
                alt="Lisa in a mustard sweater holding a laptop"
                width={480}
                height={360}
                loading="lazy"
                className="aspect-[4/3] w-full object-contain"
              />
              <p className="text-center font-script text-3xl font-semibold text-primary-ink">
                Always a work in progress.
              </p>
            </div>
          </div>
          <div className="flex flex-col items-start justify-center px-6 py-10 sm:px-10 md:py-14 lg:px-14">
            <p className="font-mono text-xs uppercase tracking-widest text-primary-ink">
              My writing on Substack
            </p>
            <h2
              id="substack-heading"
              className="mt-4 font-display text-4xl font-semibold leading-tight md:text-5xl"
            >
              Work in <span className="font-script text-[1.18em] text-primary">Progress</span>
            </h2>
            <p className="mt-5 max-w-xl leading-7 text-muted-foreground">
              I started my own Substack, Work in Progress, as a place to share what I’m learning,
              experimenting with, and figuring out along the way. A little curiosity, a few lessons
              learned, and hopefully some ideas worth sharing.
            </p>
            <Button
              asChild
              size="lg"
              className="mt-7 rounded-sm bg-foreground text-background shadow-none hover:bg-foreground/90"
            >
              <a
                href="https://lisasd.substack.com/?utm_campaign=profile_chips"
                target="_blank"
                rel="noopener noreferrer"
              >
                Read Work in Progress <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-surface">
        <div className="mx-auto max-w-7xl px-5 py-16 md:py-24 lg:px-8">
          <div className="grid gap-10 md:grid-cols-[1fr_1.6fr]">
            <div>
              <p className="font-mono text-xs uppercase text-primary-ink">Who this is for</p>
              <h2 className="mt-4 font-display text-4xl font-medium leading-tight md:text-5xl">
                Written for people doing the{" "}
                <span className="font-script text-[1.18em] font-semibold text-primary">work</span>.
              </h2>
            </div>
            <div className="grid gap-px self-start border border-border bg-border sm:grid-cols-2">
              {audience.map(({ label, text }, index) => {
                const last = index === audience.length - 1;
                return (
                  <article
                    key={label}
                    className={
                      "bg-background p-6" +
                      (last ? " sm:col-span-2 sm:flex sm:items-baseline sm:gap-10" : "")
                    }
                  >
                    <h3 className="font-display text-lg font-normal">{label}</h3>
                    <p
                      className={
                        "mt-2 text-sm leading-6 text-muted-foreground" +
                        (last ? " sm:mt-0 sm:max-w-xl" : "")
                      }
                    >
                      {text}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-foreground text-background">
        <div className="mx-auto max-w-7xl px-5 py-16 md:py-24 lg:px-8">
          <p className="font-mono text-xs uppercase text-primary">Areas I’m interested in</p>
          <ul className="mt-10 grid gap-x-10 border-t border-background/15 sm:grid-cols-2 lg:grid-cols-3">
            {interests.map((item, index) => {
              const last = index === interests.length - 1;
              return (
                <li
                  key={item}
                  className={
                    "flex items-baseline gap-4 border-b border-background/15 pr-4 " +
                    (last ? "py-8 sm:col-span-2 lg:col-span-3" : "py-5")
                  }
                >
                  <span className="font-mono text-xs text-gold">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={
                      last
                        ? "font-display text-2xl font-normal leading-snug md:text-3xl"
                        : "font-display text-lg font-normal"
                    }
                  >
                    {item}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
