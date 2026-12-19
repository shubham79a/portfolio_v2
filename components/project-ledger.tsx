import type { Project } from "@/content/projects";

export const PROJECT_ROW_CLASS =
  "group relative border-t border-line py-10 first:border-t-0 first:pt-0";

interface ProjectEntryBodyProps {
  project: Project;
  /** Shows muted category and year beside the title (used on /projects) */
  showMeta?: boolean;
}

/**
 * Shared project ledger markup used by both the homepage Selected work
 * section and the /projects archive. Expects its parent element to carry
 * `PROJECT_ROW_CLASS` so `group` hover and `:first-child` dividers match.
 */
export function ProjectEntryBody({
  project,
  showMeta = false,
}: ProjectEntryBodyProps) {
  return (
    <>
      <span
        aria-hidden="true"
        className="absolute top-10 -left-6 hidden h-0 w-px origin-top bg-accent transition-[height] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:h-[calc(100%-5rem)] md:block"
      />

      <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
        <div className="flex flex-wrap items-baseline gap-x-3.5 gap-y-1">
          <h3 className="font-display text-2xl font-normal text-ink transition-colors duration-500 group-hover:text-accent md:text-3xl">
            {project.name}
          </h3>
          {showMeta ? (
            <span className="text-2xs text-muted">
              {project.category}
              {project.year ? <> &middot; {project.year}</> : null}
            </span>
          ) : null}
        </div>
        <p className="text-2xs text-muted">{project.stack.join(", ")}</p>
      </div>

      <p className="mt-5 max-w-[62ch] text-base text-ink/90">
        {project.summary}
      </p>

      <ul className="mt-5 max-w-[68ch] space-y-2.5">
        {project.points.map((point) => (
          <li
            key={point.slice(0, 40)}
            className="relative pl-5 text-sm text-ink/80 before:absolute before:top-[0.62em] before:left-0 before:h-px before:w-2.5 before:bg-line"
          >
            {point}
          </li>
        ))}
      </ul>

      <div className="mt-7 flex flex-wrap gap-x-10 gap-y-3">
        {project.links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noreferrer noopener"
            className="link-rule text-sm text-ink"
          >
            {link.label}
            <span className="ml-2 text-xs text-muted">{link.display}</span>
          </a>
        ))}
      </div>
    </>
  );
}
