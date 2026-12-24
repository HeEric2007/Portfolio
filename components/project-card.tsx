import type { Project } from "@/content/projects";
import { Pill } from "@/components/pill";

const cardClass =
  "relative block rounded border border-border p-6 transition-colors hover:border-fg";

export function ProjectCard({ project }: { project: Project }) {
  // When the card has a url, the title link is stretched over the whole card
  // (after:inset-0), so the demo link can sit inside it without nesting <a>s.
  const title = project.url ? (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className="after:absolute after:inset-0 after:content-['']"
    >
      {project.name}
    </a>
  ) : (
    project.name
  );

  return (
    <div className={cardClass}>
      <h3 className="font-bold">{title}</h3>
      <p className="mt-2 text-muted">
        {project.description}
        {project.demo && (
          <>
            {" "}
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 text-fg underline underline-offset-4 hover:no-underline"
            >
              try it yourself here
            </a>
            .
          </>
        )}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <Pill key={tag}>{tag}</Pill>
        ))}
      </div>
    </div>
  );
}
