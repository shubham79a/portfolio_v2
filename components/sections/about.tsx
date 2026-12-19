import { Section, Lead } from "@/components/section";
import { Reveal } from "@/components/motion";
import { education } from "@/content/site";

export function About() {
  return (
    <Section id="about" label="About" meta="IIIT Ranchi, 2023–2027">
      <Reveal>
        <Lead>
          I like the part of this job where something has to survive contact
          with real users.
        </Lead>
      </Reveal>

      <Reveal delay={0.05}>
        <div className="mt-10 grid gap-8 md:grid-cols-2 md:gap-12">
          <div className="space-y-5 text-base text-ink/80">
            <p>
              I&rsquo;m a final-year computer science student at IIIT Ranchi,
              and most of what I know came from shipping backend-heavy systems
              that had to stay predictable under real constraints.
            </p>
            <p>
              I treat the interface and the machinery behind it as one job
              &mdash; enforcing business rules on the server, locking rows in
              SQL instead of hoping concurrency behaves, and writing tests
              that break things mid-flight to prove nothing was lost.
            </p>
          </div>

          <div className="space-y-5 text-base text-ink/80">
            <p>
              Outside product work, I spend my time on competitive programming
              &mdash; the same habit in smaller quarters: strict time limits,
              adversarial edge cases, and no credit for a solution that only
              holds on the happy path.
            </p>

            <dl className="border-t border-line pt-5 text-sm">
              <dt className="text-xs text-muted">Studying</dt>
              <dd className="mt-1 text-ink">{education.institution}</dd>
              <dd className="mt-1 text-muted">{education.degree}</dd>
              {/* Set at display size rather than trailing the degree line.
                  A CGPA is an early filter in graduate hiring, so it is
                  worth being legible at a glance. */}
              <dd className="mt-4 flex items-baseline gap-2.5">
                <span className="font-display text-3xl leading-none font-light text-accent">
                  {education.cgpa}
                </span>
                <span className="text-xs text-muted">
                  {education.cgpaScale} CGPA &middot; {education.period}
                </span>
              </dd>
            </dl>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
