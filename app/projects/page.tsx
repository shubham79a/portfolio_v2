import type { Metadata } from "next";
import Link from "next/link";
import { Shell, Section, Lead } from "@/components/section";
import { AnimatedText, Reveal, Stagger, StaggerItem } from "@/components/motion";
import { ProjectArchive } from "@/components/projects/archive";
import { projects } from "@/content/projects";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Complete archive of backend systems, AI retrieval engines, and full-stack applications built by Shubham Kumar.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Projects — Shubham Kumar",
    description:
      "Backend systems, AI retrieval engines, and full-stack applications built by Shubham Kumar.",
    url: "/projects",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Projects — Shubham Kumar",
    description:
      "Backend systems, AI retrieval engines, and full-stack applications built by Shubham Kumar.",
  },
};

export default function ProjectsPage() {
  return (
    <>
      <section className="pt-32 pb-16 md:pt-40 md:pb-20">
        <Shell>
          <Reveal>
            <p className="text-xs text-muted">The archive</p>
          </Reveal>
          <AnimatedText
            as="h1"
            text="Everything, built"
            className="font-display mt-5 max-w-[18ch] text-[2.4rem] leading-[1.02] font-light tracking-tight text-ink sm:text-4xl md:text-5xl"
            onMount
            delay={0.15}
            stagger={0.05}
          />
          <Stagger className="mt-8" delay={0.55} stagger={0.12}>
            <StaggerItem>
              <p className="max-w-[58ch] text-base text-ink/80">
                The homepage keeps only featured builds so it stays quick to
                read. Every project lives here &mdash; systems built from raw
                primitives, scoped engineering challenges, and full-stack
                platforms.
              </p>
            </StaggerItem>
            <StaggerItem className="mt-4">
              <p className="max-w-[58ch] text-sm text-muted">
                {projects.length} projects indexed.{" "}
                <Link href="/" className="link-inline">
                  Back to the portfolio
                </Link>
              </p>
            </StaggerItem>
          </Stagger>
        </Shell>
      </section>

      <Section
        id="archive"
        label="All projects"
        meta={`${projects.length} builds`}
      >
        <Lead>Filter by focus, or read straight down the ledger.</Lead>
        <div className="mt-10">
          <ProjectArchive projects={projects} />
        </div>
      </Section>
    </>
  );
}
