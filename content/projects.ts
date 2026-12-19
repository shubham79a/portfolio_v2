export type ProjectCategory = "Systems" | "AI & Retrieval" | "Full-Stack";

export interface ProjectLink {
  label: string;
  href: string;
  /** Shown in muted type beside the label, in place of an arrow glyph */
  display: string;
}

export interface Project {
  name: string;
  /** One line, written to say what the thing *is* — not to sell it */
  summary: string;
  year?: string;
  category: ProjectCategory;
  /** Shown in the homepage Selected work section (keep to ~4 flagship builds) */
  featured?: boolean;
  points: string[];
  stack: string[];
  links: ProjectLink[];
}

export const projects: Project[] = [
  {
    name: "QueueFlow",
    year: "2026",
    category: "Systems",
    featured: true,
    summary:
      "A distributed job queue built on raw Redis primitives rather than a library, so that every delivery guarantee in it is one I had to make myself.",
    points: [
      "HTTP producer, worker pool and scheduler over PostgreSQL as the system of record; one Docker image runs any role.",
      "At-least-once execution across worker crashes, via an atomic BLMOVE handoff, TTL heartbeats as the failure detector, and a reaper that requeues stranded jobs. Retries use exponential backoff with jitter into a dead-letter queue.",
      "Duplicate execution is made harmless by database-backed leases and idempotency keys. Chaos tests SIGKILL workers mid-job: 320 jobs, zero lost, zero duplicated, proven by side-effect rows — and benchmarked at ~1,000 jobs/s, bounded by the Postgres commit rate.",
      "Graceful shutdown so deploys drain in-flight work instead of routing it through crash recovery, plus a live React dashboard with keyset pagination, DLQ replay and operator auth.",
    ],
    stack: ["Node.js", "TypeScript", "Redis", "PostgreSQL", "Docker"],
    links: [
      {
        label: "Live",
        href: "https://queueflow-ph5g.onrender.com/",
        display: "queueflow-ph5g.onrender.com",
      },
      {
        label: "Source",
        href: "https://github.com/shubham79a/QueueFlow",
        display: "github.com/shubham79a/QueueFlow",
      },
    ],
  },
  {
    name: "DocVault",
    year: "2026",
    category: "AI & Retrieval",
    featured: true,
    summary:
      "A tenant-isolated RAG document chat built from scratch without an orchestration framework, so that retrieval isolation, table parsing, and citation grounding are enforced directly in SQL.",
    points: [
      "Next.js 15 workspace and Express API over PostgreSQL 17 (pgvector + tsvector), with 202 Accepted async PDF ingestion, HTTP-only cookie JWT auth, and a one-command Docker Compose stack.",
      "Page-aware Markdown transcription keeps table rows intact and repeats headers across split chunks; hybrid retrieval blends 1536-dim cosine similarity (0.75) and ts_rank_cd (0.25) with user_id and is_active = true filtered inside SQL before ranking.",
      "Atomic Prisma transactions swap v1 to v2 and purge old chunks so superseded versions do not leak, while hard deletes cascade across PostgreSQL and disk storage. Out-of-scope queries hit a 0.32 similarity abstention gate, and retrieved chunks sit inside XML delimiters against prompt injection.",
      "SSE-streamed answers with clickable [1] page-level citations opening a verbatim Source Inspector drawer, backed by exponential backoff with jitter and automatic model fallback across 429 and 503 spikes.",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Express",
      "PostgreSQL",
      "pgvector",
      "Docker",
    ],
    links: [
      {
        label: "Demo",
        href: "https://youtu.be/WZnVILMzNVs",
        display: "youtu.be/WZnVILMzNVs",
      },
      {
        label: "Source",
        href: "https://github.com/shubham79a/virallens-doc-chat",
        display: "github.com/shubham79a/virallens-doc-chat",
      },
    ],
  },
  {
    name: "StagePass",
    year: "2026",
    category: "Full-Stack",
    featured: true,
    summary:
      "A full-stack event discovery and ticket booking platform that uses PostgreSQL row-level locking and transactional seat accounting to prevent overselling under concurrent load.",
    points: [
      "Layered Node.js and Express API (routes, middlewares, controllers, services, Prisma/PostgreSQL) over a Dockerized stack, with Zod request validation and stateless JWT role-based access control separating ATTENDEE and ORGANIZER permissions.",
      "Ticket booking and cancellation flows wrapped in prisma.$transaction using PostgreSQL row-level locking (SELECT ... FOR UPDATE), serializing concurrent last-seat requests while enforcing ownership (403) and preventing duplicate seat restoration (409).",
      "Owner-scoped Organizer Studio CRUD with server-side capacity guardrails blocking reductions of totalSeats below active bookings, paired with a React, Vite, and Tailwind CSS UI featuring multi-criteria filtering, live INR (₹) calculation, and automatic past-event expiration.",
      "Developed via TDD with 43/43 passing Vitest and Supertest integration tests against an isolated PostgreSQL test database, including parallel-request contention and cancellation rollback verification.",
    ],
    stack: [
      "React",
      "TypeScript",
      "Express",
      "Prisma",
      "PostgreSQL",
      "Vitest",
      "Docker",
    ],
    links: [
      {
        label: "Source",
        href: "https://github.com/shubham79a/event-ticket-booking-system",
        display: "github.com/shubham79a/event-ticket-booking-system",
      },
    ],
  },
  {
    name: "DevArcade",
    year: "2025",
    category: "Full-Stack",
    featured: true,
    summary:
      "A coding-interview preparation platform that runs submitted code in several languages and tracks how far through a path you actually are.",
    points: [
      "Structured learning paths, chapter-wise progress tracking and subscription-gated content over a normalized PostgreSQL schema.",
      "Judge0 for multi-language execution (C++, Java, Python), handling asynchronous submission tokens, result polling and per-submission resource limits.",
      "Clerk authentication with subscription-tier authorization enforced server-side, so premium content cannot be reached by calling the API directly, plus an XP-based progression system.",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Clerk", "Judge0"],
    links: [
      {
        label: "Live",
        href: "https://interview-os-three.vercel.app/",
        display: "interview-os-three.vercel.app",
      },
      {
        label: "Source",
        href: "https://github.com/shubham79a/dev-arcade",
        display: "github.com/shubham79a/dev-arcade",
      },
    ],
  },
  {
    name: "JobHunt",
    category: "Full-Stack",
    summary:
      "A full-stack job portal with separate Student and Recruiter workflows for job discovery, one-click applications, candidate shortlisting, and application tracking.",
    points: [
      "Engineered distinct Student and Recruiter roles supporting one-click applications, multi-criteria job filtering (role, salary, location), and real-time application tracking across 200+ users.",
      "Built student profile management (resume updates, skill tracking, application history) alongside recruiter tools for company creation, job postings, candidate shortlisting, and hiring workflows, improving platform efficiency by 30%.",
      "Secured endpoints with JWT-based authentication and role-based authorization (blocking 99% of unauthorized access attempts), paired with an analytics dashboard for applications, saved jobs, and shortlisted candidates (+25% engagement).",
    ],
    stack: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "shadcn/ui",
      "JWT",
      "Motion",
    ],
    links: [
      {
        label: "Live",
        href: "https://job-portal-opal-nu.vercel.app/",
        display: "job-portal-opal-nu.vercel.app",
      },
      {
        label: "Source",
        href: "https://github.com/shubham79a/job-portal",
        display: "github.com/shubham79a/job-portal",
      },
    ],
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
