import type { Metadata } from "next";
import {
  ArrowDownRight,
  ArrowRight,
  Check,
  ContactRound,
  ExternalLink,
  FileText,
  Flame,
  GitFork,
  Mail,
  MapPin,
} from "lucide-react";

import { GitHubContributionsSection } from "@/components/GitHubContributionsSection";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  operatingPrinciples,
  pitchDeckCapabilities,
  pitchDeckCaseStudies,
  pitchDeckLinks,
  pitchDeckMetrics,
  pitchDeckNavLinks,
  pitchDeckStory,
} from "@/lib/pitchdeck-data";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Mohammed Faizan | Full-Stack AI Engineer",
  description:
    "A concise hiring pitch for Mohammed Faizan, a Full-Stack AI Engineer who owns products from requirements and architecture through production delivery.",
};

const primaryCta =
  "mailto:mohdfaizanashfaq@gmail.com?subject=Opportunity%20for%20Mohammed%20Faizan";

export default function PitchDeckPage() {
  return (
    <div className="min-h-[100dvh] overflow-x-hidden bg-[#F2EDE4] text-[#2D1A0E] [&_a]:focus-visible:outline [&_a]:focus-visible:outline-2 [&_a]:focus-visible:outline-offset-4 [&_a]:focus-visible:outline-[#2D1A0E]">
      <header className="sticky top-0 z-40 border-b border-[#2D1A0E]/10 bg-[#FAFAF8]/95 backdrop-blur-sm">
        <div className="mx-auto flex min-h-[72px] max-w-7xl items-center justify-between gap-5 px-4 md:px-8">
          <a
            href="#top"
            className="font-heading text-[1.4rem] font-black uppercase leading-none tracking-tight text-[#2D1A0E]"
            aria-label="Back to the top of Mohammed Faizan's pitch page"
          >
            Faizan<span className="text-[#F06A2A]">.</span>
          </a>

          <nav className="hidden items-center gap-6 lg:flex" aria-label="Pitch page navigation">
            {pitchDeckNavLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#2D1A0E]/72 hover:text-[#F06A2A]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href={primaryCta}
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-11 rounded-none bg-[#F5C800] px-4 font-heading text-[12px] font-bold uppercase tracking-[0.14em] text-[#2D1A0E] hover:bg-[#F5C800]/88 sm:px-5"
            )}
          >
            <span className="hidden sm:inline">Discuss an opportunity</span>
            <span className="sm:hidden">Contact</span>
            <ArrowRight className="size-4" />
          </a>
        </div>
      </header>

      <main id="top">
        <section className="relative overflow-hidden border-b border-[#2D1A0E]/10">
          <div className="mx-auto grid max-w-7xl lg:min-h-[calc(100dvh-72px)] lg:grid-cols-[minmax(0,1.35fr)_minmax(300px,0.65fr)]">
            <div className="flex flex-col justify-center px-4 py-14 sm:py-18 md:px-8 lg:border-r lg:border-[#2D1A0E]/10 lg:py-20">
              <Badge className="w-fit rounded-none border border-[#2D1A0E] bg-transparent px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#2D1A0E] shadow-none">
                Full-Stack AI Engineer
              </Badge>

              <h1 className="mt-7 max-w-[10ch] text-[3.5rem] font-black leading-[0.84] tracking-[-0.045em] sm:text-[4.8rem] md:text-[6.2rem] xl:text-[7.1rem] animate-in fade-in slide-in-from-bottom-5 duration-700 motion-reduce:animate-none">
                I BUILD THE PRODUCT. I OWN THE OUTCOME.
              </h1>

              <p className="mt-7 max-w-[43rem] text-base leading-relaxed text-[#2D1A0E]/78 sm:text-lg animate-in fade-in slide-in-from-bottom-5 duration-700 [animation-delay:120ms] [animation-fill-mode:both] motion-reduce:animate-none">
                I have solo-built and launched two live AI SaaS products, and I
                turn ambiguous problems into production-ready systems, owning
                them from requirements and architecture to deployment.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row animate-in fade-in slide-in-from-bottom-5 duration-700 [animation-delay:220ms] [animation-fill-mode:both] motion-reduce:animate-none">
                <a
                  href={primaryCta}
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "h-auto min-h-[3.25rem] rounded-none bg-[#F5C800] px-7 py-3 font-heading text-[13px] font-bold uppercase tracking-[0.15em] text-[#2D1A0E] hover:bg-[#F5C800]/88"
                  )}
                >
                  Discuss an opportunity
                  <ArrowRight className="size-4" />
                </a>
                <a
                  href="/resume/MOHD_FAIZAN_7498478741.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "h-auto min-h-[3.25rem] rounded-none border-[#2D1A0E] bg-transparent px-7 py-3 font-heading text-[13px] font-bold uppercase tracking-[0.15em] text-[#2D1A0E] hover:bg-[#2D1A0E] hover:text-[#FAFAF8]"
                  )}
                >
                  View resume
                  <FileText className="size-4" />
                </a>
              </div>
            </div>

            <aside className="grid content-between gap-12 bg-[#E8DCC8] px-4 py-10 sm:px-8 lg:px-9 lg:py-12">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#2D1A0E]/60">
                  The useful overlap
                </p>
                <div className="mt-5 space-y-0">
                  {["AI product builder", "Technical lead", "Zero-to-one operator"].map(
                    (identity) => (
                      <div
                        key={identity}
                        className="border-t border-[#2D1A0E]/15 py-4 last:border-b"
                      >
                        <p className="font-heading text-[1.65rem] font-bold uppercase leading-none tracking-tight sm:text-[1.9rem]">
                          {identity}
                        </p>
                      </div>
                    )
                  )}
                </div>
              </div>

              <div className="border-l-4 border-[#F06A2A] pl-5">
                <Flame className="size-7 text-[#F06A2A]" aria-hidden="true" />
                <blockquote className="mt-4 font-heading text-[1.55rem] font-bold uppercase leading-[1.02] tracking-tight">
                  Known by my team as the fire extinguisher when delivery gets
                  difficult.
                </blockquote>
                <div className="mt-5 flex items-center gap-2 text-sm text-[#2D1A0E]/70">
                  <MapPin className="size-4" aria-hidden="true" />
                  Remote preferred. Relocation open for the right opportunity.
                </div>
              </div>
            </aside>
          </div>
        </section>

        <section aria-labelledby="evidence-title" className="bg-[#FAFAF8]">
          <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
            <div className="max-w-3xl">
              <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#2D1A0E]/60">
                Evidence at a glance
              </p>
              <h2 id="evidence-title" className="mt-4 text-[2.8rem] font-black leading-[0.9] tracking-tight sm:text-[4rem] md:text-[5rem]">
                PROOF BEFORE PROMISES.
              </h2>
            </div>

            <div className="mt-10 grid border-l border-t border-[#2D1A0E]/12 sm:grid-cols-2 lg:grid-cols-4">
              {pitchDeckMetrics.map((metric) => (
                <article
                  key={metric.label}
                  className="min-h-[235px] border-b border-r border-[#2D1A0E]/12 p-5 sm:p-6"
                >
                  <p className="font-heading text-[3.2rem] font-black leading-none tracking-tight text-[#F06A2A] sm:text-[3.7rem]">
                    {metric.value}
                  </p>
                  <h3 className="mt-6 text-[1.35rem] font-bold leading-none tracking-tight">
                    {metric.label}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-[#2D1A0E]/70">
                    {metric.context}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="story" aria-labelledby="story-title" className="border-y border-[#2D1A0E]/10 bg-[#F2EDE4]">
          <div className="mx-auto grid max-w-7xl lg:grid-cols-[minmax(280px,0.72fr)_minmax(0,1.28fr)]">
            <div className="px-4 py-16 md:px-8 md:py-24 lg:border-r lg:border-[#2D1A0E]/10">
              <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#2D1A0E]/60">
                The operator story
              </p>
              <h2 id="story-title" className="mt-4 max-w-[9ch] text-[2.8rem] font-black leading-[0.9] tracking-tight sm:text-[4rem]">
                I GREW WITH THE PROBLEM.
              </h2>
              <p className="mt-6 max-w-[30rem] text-base leading-relaxed text-[#2D1A0E]/72">
                I helped a lean startup move from ground-up execution toward
                profitability as part of a ten-person team. The result belonged
                to the team. My contribution was staying adaptable and taking
                responsibility wherever delivery needed it.
              </p>
            </div>

            <div className="px-4 py-12 md:px-8 md:py-20 lg:px-10">
              <div className="space-y-0">
                {pitchDeckStory.map((chapter, index) => (
                  <article
                    key={chapter.title}
                    className="grid gap-3 border-t border-[#2D1A0E]/15 py-6 sm:grid-cols-[110px_minmax(0,0.7fr)_minmax(0,1.3fr)] sm:gap-6 sm:py-7 last:border-b"
                  >
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F06A2A]">
                      {chapter.period}
                    </p>
                    <h3 className="text-[1.5rem] font-bold leading-none tracking-tight">
                      {chapter.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#2D1A0E]/70">
                      {chapter.description}
                    </p>
                    <span className="sr-only">Chapter {index + 1}</span>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="capabilities" aria-labelledby="capabilities-title" className="bg-[#2D1A0E] text-[#FAFAF8]">
          <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
            <div className="max-w-4xl">
              <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#F5C800]">
                End-to-end capability
              </p>
              <h2 id="capabilities-title" className="mt-4 max-w-[12ch] text-[2.8rem] font-black leading-[0.9] tracking-tight text-[#FAFAF8] sm:text-[4rem] md:text-[5rem]">
                ONE OWNER ACROSS THE PRODUCT LIFECYCLE.
              </h2>
              <p className="mt-6 max-w-[42rem] text-base leading-relaxed text-[#FAFAF8]/72">
                I am most useful where product, clients, full-stack engineering,
                AI systems, and delivery responsibility overlap.
              </p>
            </div>

            <div className="mt-12 grid gap-px bg-[#FAFAF8]/15 md:grid-cols-2 lg:grid-cols-3">
              {pitchDeckCapabilities.map((capability) => {
                const Icon = capability.icon;
                return (
                  <Card
                    key={capability.title}
                    className="min-h-[260px] rounded-none border-0 bg-[#2D1A0E] py-0 text-[#FAFAF8] shadow-none ring-0"
                  >
                    <CardHeader className="rounded-none px-6 pt-6">
                      <div className="flex size-12 items-center justify-center bg-[#F5C800] text-[#2D1A0E]">
                        <Icon className="size-5" aria-hidden="true" />
                      </div>
                      <CardTitle className="mt-6 text-[1.7rem] font-bold uppercase leading-none tracking-tight text-[#FAFAF8]">
                        {capability.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="px-6 pb-7 text-sm leading-relaxed text-[#FAFAF8]/68">
                      {capability.description}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        <section id="proof" aria-labelledby="proof-title" className="bg-[#FAFAF8]">
          <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
            <div className="max-w-3xl">
              <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#2D1A0E]/60">
                Selected proof
              </p>
              <h2 id="proof-title" className="mt-4 text-[2.8rem] font-black leading-[0.9] tracking-tight sm:text-[4rem] md:text-[5rem]">
                BUILT FOR REAL USE.
              </h2>
              <p className="mt-6 max-w-[40rem] text-base leading-relaxed text-[#2D1A0E]/72">
                Products and production systems that required more than a demo:
                architecture, validation, cost control, operational reliability,
                and the patience to finish.
              </p>
            </div>

            <div className="mt-12 space-y-5">
              {pitchDeckCaseStudies.map((study, index) => {
                const Icon = study.icon;
                return (
                  <Card
                    key={study.title}
                    className="rounded-none border border-[#2D1A0E]/12 bg-[#F2EDE4] py-0 shadow-none ring-0"
                  >
                    <div className="grid lg:grid-cols-[minmax(0,0.76fr)_minmax(0,1.24fr)]">
                      <CardHeader className="rounded-none border-b border-[#2D1A0E]/12 px-5 py-6 sm:px-7 lg:border-b-0 lg:border-r lg:py-8">
                        <div className="flex items-start justify-between gap-5">
                          <div className="flex size-12 items-center justify-center bg-[#F06A2A] text-[#FAFAF8]">
                            <Icon className="size-5" aria-hidden="true" />
                          </div>
                          <span className="font-heading text-[2.2rem] font-black leading-none text-[#2D1A0E]/15">
                            0{index + 1}
                          </span>
                        </div>
                        <p className="mt-8 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F06A2A]">
                          {study.type}
                        </p>
                        <CardTitle className="mt-3 text-[2rem] font-black uppercase leading-[0.92] tracking-tight sm:text-[2.6rem]">
                          {study.title}
                        </CardTitle>
                        <p className="mt-5 text-sm leading-relaxed text-[#2D1A0E]/72">
                          {study.summary}
                        </p>

                        {study.href ? (
                          <a
                            href={study.href}
                            target="_blank"
                            rel="noreferrer"
                            className={cn(
                              buttonVariants({ variant: "outline", size: "lg" }),
                              "mt-7 h-11 w-fit rounded-none border-[#2D1A0E] bg-transparent px-5 font-heading text-[12px] font-bold uppercase tracking-[0.14em] text-[#2D1A0E] hover:bg-[#2D1A0E] hover:text-[#FAFAF8]"
                            )}
                          >
                            {study.linkLabel}
                            <ExternalLink className="size-4" />
                          </a>
                        ) : study.confidential ? (
                          <a
                            href={primaryCta}
                            className="mt-7 inline-flex items-center gap-2 font-heading text-[12px] font-bold uppercase tracking-[0.14em] text-[#2D1A0E] hover:text-[#F06A2A]"
                          >
                            {study.linkLabel}
                            <ArrowRight className="size-4" />
                          </a>
                        ) : null}
                      </CardHeader>

                      <CardContent className="grid gap-8 px-5 py-6 sm:px-7 lg:grid-cols-[minmax(0,1fr)_180px] lg:py-8">
                        <div>
                          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#2D1A0E]/55">
                            What was delivered
                          </p>
                          <div className="mt-5 space-y-4">
                            {study.proof.map((item) => (
                              <div key={item} className="flex gap-3">
                                <Check className="mt-0.5 size-4 shrink-0 text-[#F06A2A]" aria-hidden="true" />
                                <p className="text-sm leading-relaxed text-[#2D1A0E]/78">
                                  {item}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div>
                          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#2D1A0E]/55">
                            System elements
                          </p>
                          <div className="mt-5 flex flex-wrap gap-2 lg:flex-col">
                            {study.stack.map((item) => (
                              <Badge
                                key={item}
                                variant="outline"
                                className="w-fit rounded-none border-[#2D1A0E]/20 bg-[#FAFAF8] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#2D1A0E] shadow-none"
                              >
                                {item}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        <GitHubContributionsSection id="activity" />

        <section id="operating-style" aria-labelledby="operating-title" className="border-t border-[#2D1A0E]/10 bg-[#E8DCC8]">
          <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
            <div className="grid gap-10 lg:grid-cols-[minmax(260px,0.7fr)_minmax(0,1.3fr)] lg:gap-16">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#2D1A0E]/60">
                  How I operate
                </p>
                <h2 id="operating-title" className="mt-4 max-w-[9ch] text-[2.8rem] font-black leading-[0.9] tracking-tight sm:text-[4rem]">
                  LOW SUPERVISION. HIGH OWNERSHIP.
                </h2>
                <p className="mt-6 max-w-[29rem] text-base leading-relaxed text-[#2D1A0E]/72">
                  Responsibility means making the outcome easier for the whole
                  company, not waiting for the next perfectly written task.
                </p>
              </div>

              <div className="grid gap-px bg-[#2D1A0E]/15 sm:grid-cols-2">
                {operatingPrinciples.map((principle) => {
                  const Icon = principle.icon;
                  return (
                    <Card
                      key={principle.title}
                      className="min-h-[235px] rounded-none border-0 bg-[#E8DCC8] py-0 shadow-none ring-0"
                    >
                      <CardHeader className="rounded-none px-5 pt-6 sm:px-6">
                        <Icon className="size-6 text-[#F06A2A]" aria-hidden="true" />
                        <CardTitle className="mt-6 text-[1.6rem] font-bold uppercase leading-none tracking-tight">
                          {principle.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="px-5 pb-6 text-sm leading-relaxed text-[#2D1A0E]/72 sm:px-6">
                        {principle.description}
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section id="contact" aria-labelledby="contact-title" className="bg-[#F5C800]">
          <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
            <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(300px,0.7fr)]">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#2D1A0E]/60">
                  The next conversation
                </p>
                <h2 id="contact-title" className="mt-4 max-w-[12ch] text-[3.1rem] font-black leading-[0.86] tracking-tight sm:text-[4.5rem] md:text-[6rem]">
                  NEED AN ENGINEER WHO CAN OWN MORE THAN CODE?
                </h2>
                <p className="mt-7 max-w-[42rem] text-base leading-relaxed text-[#2D1A0E]/76 sm:text-lg">
                  I am open to Full-Stack AI Engineer, Founding Engineer, and AI
                  Product Builder opportunities with teams that value adaptable,
                  end-to-end execution.
                </p>
              </div>

              <div className="space-y-4">
                <a
                  href={primaryCta}
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "h-14 w-full rounded-none bg-[#2D1A0E] px-6 font-heading text-[13px] font-bold uppercase tracking-[0.15em] text-[#FAFAF8] hover:bg-[#1C1C1C]"
                  )}
                >
                  Discuss an opportunity
                  <ArrowDownRight className="size-5" />
                </a>
                <p className="text-center text-sm text-[#2D1A0E]/65">
                  mohdfaizanashfaq@gmail.com
                </p>
              </div>
            </div>

            <Separator className="my-10 bg-[#2D1A0E]/20" />

            <div className="grid grid-cols-2 gap-px bg-[#2D1A0E]/20 sm:grid-cols-3 lg:grid-cols-6">
              {pitchDeckLinks.map((link) => {
                const iconMap = {
                  Email: Mail,
                  LinkedIn: ContactRound,
                  GitHub: GitFork,
                  Knacktor: ExternalLink,
                  Portfolio: ArrowRight,
                  Resume: FileText,
                };
                const Icon = iconMap[link.label as keyof typeof iconMap];

                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noreferrer" : undefined}
                    className="flex min-h-24 flex-col justify-between bg-[#F5C800] p-4 font-heading text-sm font-bold uppercase tracking-[0.12em] text-[#2D1A0E] hover:bg-[#FAFAF8]"
                  >
                    <Icon className="size-4" aria-hidden="true" />
                    <span className="flex items-center justify-between gap-2">
                      {link.label}
                      {link.external ? <ExternalLink className="size-3.5" /> : null}
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1C1C1C] text-[#FAFAF8]">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FAFAF8]/60 sm:flex-row sm:items-center sm:justify-between md:px-8">
          <p>Mohammed Faizan</p>
          <p>Full-Stack AI Engineer</p>
        </div>
      </footer>
    </div>
  );
}
