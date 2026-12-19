"use client";

import { useState } from "react";
import {
  PROJECT_ROW_CLASS,
  ProjectEntryBody,
} from "@/components/project-ledger";
import type { Project, ProjectCategory } from "@/content/projects";
import { cn } from "@/lib/utils";

const CATEGORY_ORDER: ProjectCategory[] = [
  "Systems",
  "AI & Retrieval",
  "Full-Stack",
];

/**
 * Filterable archive list for /projects. Category tabs are derived from
 * the project array so adding a new category or build updates counts
 * automatically.
 */
export function ProjectArchive({ projects }: { projects: Project[] }) {
  const [selected, setSelected] = useState<"All" | ProjectCategory>("All");

  const categories = CATEGORY_ORDER.filter((cat) =>
    projects.some((p) => p.category === cat)
  );

  const visible =
    selected === "All"
      ? projects
      : projects.filter((p) => p.category === selected);

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter projects by domain"
        className="flex flex-wrap gap-2"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selected === "All"}
          onClick={() => setSelected("All")}
          className={cn(
            "cursor-pointer rounded-full border px-3.5 py-1.5 text-xs transition-colors duration-200",
            selected === "All"
              ? "border-accent bg-accent text-canvas"
              : "border-line text-muted hover:border-accent hover:text-ink"
          )}
        >
          All ({projects.length})
        </button>

        {categories.map((category) => {
          const count = projects.filter((p) => p.category === category).length;
          const active = selected === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelected(category)}
              className={cn(
                "cursor-pointer rounded-full border px-3.5 py-1.5 text-xs transition-colors duration-200",
                active
                  ? "border-accent bg-accent text-canvas"
                  : "border-line text-muted hover:border-accent hover:text-ink"
              )}
            >
              {category} ({count})
            </button>
          );
        })}
      </div>

      <div className="mt-12">
        {visible.map((project) => (
          <article key={project.name} className={PROJECT_ROW_CLASS}>
            <ProjectEntryBody project={project} showMeta />
          </article>
        ))}
      </div>
    </div>
  );
}
