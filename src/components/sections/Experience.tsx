import { Section } from "@/components/sections/Section";
import { profile, type ExperienceItem, type Person } from "@/config/profile";
import { cn } from "@/lib/utils";

function PersonCredit({ person, leading }: { person: Person; leading: boolean }) {
  return (
    <span className="text-muted-foreground">
      {`${leading ? " · " : ""}${person.role}: `}
      {person.url !== undefined ? (
        <a
          href={person.url}
          target="_blank"
          rel="noopener"
          className="underline underline-offset-4 transition-colors hover:text-foreground"
        >
          {person.name}
        </a>
      ) : (
        person.name
      )}
      {person.affiliation !== undefined ? `, ${person.affiliation}` : null}
    </span>
  );
}

function ExperienceSummary({ summary }: { summary: ExperienceItem["summary"] }) {
  if (typeof summary === "string") {
    return <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{summary}</p>;
  }

  return (
    <div className="mt-2 space-y-2">
      {summary.map((paragraph, paragraphIndex) => (
        <p key={paragraphIndex} className="text-sm leading-relaxed text-muted-foreground">
          {paragraph.map((run, runIndex) =>
            typeof run === "string" ? (
              <span key={runIndex}>{run}</span>
            ) : (
              <a
                key={runIndex}
                href={run.url}
                target="_blank"
                rel="noopener"
                className="underline underline-offset-4 transition-colors hover:text-foreground"
              >
                {run.name}
              </a>
            ),
          )}
        </p>
      ))}
    </div>
  );
}

function ExperienceEntry({ item }: { item: ExperienceItem }) {
  return (
    <div className="min-w-0">
      <p className="font-medium">{item.title}</p>
      <p className="text-sm text-foreground/80">
        {item.employer}
        {item.person !== undefined ? (
          <PersonCredit person={item.person} leading={item.employer !== ""} />
        ) : null}
      </p>
      <ExperienceSummary summary={item.summary} />
    </div>
  );
}

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <div>
        {profile.experience.map((item, index) => (
          <div
            key={`${item.title}-${item.employer}-${item.period}`}
            className={cn(
              "grid sm:grid-cols-[160px_1fr] gap-2 sm:gap-8 py-6",
              index < profile.experience.length - 1 && "border-b border-border/40",
            )}
          >
            <div>
              <p className="text-sm tabular-nums text-muted-foreground">{item.period}</p>
              <p className="mt-1 text-xs text-muted-foreground">{item.location}</p>
            </div>
            <ExperienceEntry item={item} />
          </div>
        ))}
      </div>
    </Section>
  );
}
