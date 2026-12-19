import Link from "next/link";
import { Section, Lead } from "@/components/section";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import {
  PROJECT_ROW_CLASS,
  ProjectEntryBody,
} from "@/components/project-ledger";
import { featuredProjects, projects } from "@/content/projects";

/**
 * Ledger entries, not cards: full measure, separated by a hairline, with
 * a brass rule that grows down the left edge on hover. The homepage
 * shows featured projects; the full archive lives at /projects.
 */
export function Work() {
  const allShown = featuredProjects.length === projects.length;

  return (
    <Section
      id="work"
      label="Selected work"
      meta={
        allShown
          ? `${projects.length} projects`
          : `${featuredProjects.length} of ${projects.length} projects`
      }
    >
      <Reveal>
        <Lead>Four things I built end to end, down to the failure modes.</Lead>
      </Reveal>

      <Stagger className="mt-12" stagger={0.12}>
        {featuredProjects.map((project) => (
          <StaggerItem
            as="article"
            key={project.name}
            className={PROJECT_ROW_CLASS}
          >
            <ProjectEntryBody project={project} />
          </StaggerItem>
        ))}
      </Stagger>

      <Reveal delay={0.05}>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-surface/75 px-6 py-5">
          <div>
            <p className="text-sm font-medium text-ink">
              {allShown
                ? "Explore the full archive"
                : `Showing ${featuredProjects.length} of ${projects.length} projects`}
            </p>
            <p className="mt-0.5 text-xs text-muted">
              Filter by engineering focus — Systems, AI &amp; Retrieval, or
              Full-Stack.
            </p>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-full border border-accent bg-accent px-5 py-2.5 text-sm font-medium text-canvas transition-opacity duration-300 hover:opacity-90"
          >
            <span>All {projects.length} projects</span>
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </Reveal>
    </Section>
  );
}
