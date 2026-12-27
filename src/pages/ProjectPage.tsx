import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { getProject, projects, type ProjectImage } from "../data/projects";

const DEFAULT_TITLE = "Noah Khetani";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-14">
      <h2 className="text-[1.375rem] font-bold tracking-[-0.01em]">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function Shot({ img, eager, className = "" }: { img: ProjectImage; eager?: boolean; className?: string }) {
  return (
    <img
      src={img.src}
      alt={img.alt}
      width={img.width ?? 1440}
      height={img.height ?? 900}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className={`shot ${className}`}
    />
  );
}

export function ProjectPage() {
  const { slug } = useParams();
  const project = getProject(slug ?? "");

  useEffect(() => {
    document.title = project ? `${project.name} · Noah Khetani` : DEFAULT_TITLE;
    return () => {
      document.title = DEFAULT_TITLE;
    };
  }, [project]);

  if (!project) {
    return (
      <div className="mx-auto max-w-[60rem] px-5 pt-24 sm:px-8">
        <h1 className="text-3xl font-bold">That project doesn't exist</h1>
        <p className="mt-4">
          It might have been renamed.{" "}
          <Link to={{ pathname: "/", hash: "#work" }} className="link">
            See everything I've made
          </Link>
          .
        </p>
      </div>
    );
  }

  const [cover, ...more] = project.images ?? [];
  const idx = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(idx + 1) % projects.length];

  return (
    <article className="mx-auto max-w-[60rem] px-5 sm:px-8">
      <p className="pt-14 sm:pt-20">
        <Link to={{ pathname: "/", hash: "#work" }} className="text-mute hover:text-ink">
          ← All projects
        </Link>
      </p>

      <header className="mt-6 max-w-[40rem]">
        <h1 className="text-[clamp(2.25rem,6vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.025em]">
          {project.name}
        </h1>
        <p className="mt-4 text-[1.1875rem] leading-relaxed sm:text-xl">{project.tagline}</p>
        <p className="mt-4 text-mute">
          {project.status} · {project.stack.join(" · ")}
        </p>
        <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1">
          <a href={project.github} className="link">
            Code on GitHub
          </a>
          {project.download && (
            <a href={project.download.href} className="link">
              {project.download.label}
            </a>
          )}
        </p>
      </header>

      {cover && <Shot img={cover} eager className="mt-12" />}

      <div className="max-w-[36rem]">
        <p className="mt-12">{project.overview}</p>

        {project.why && (
          <Section title="Why I built it">
            <p>{project.why}</p>
          </Section>
        )}

        <Section title="How it works">
          <p>{project.how}</p>
          <dl className="mt-6 space-y-3">
            {project.architecture.map((layer) => (
              <div key={layer.name}>
                <dt className="font-bold">{layer.name}</dt>
                <dd className="text-mute">{layer.detail}</dd>
              </div>
            ))}
          </dl>
        </Section>
      </div>

      {more.map((img) => (
        <Shot key={img.src} img={img} className="mt-14" />
      ))}

      <div className="max-w-[36rem]">
        <Section title="What it does">
          <ul className="list-disc space-y-1 pl-5 marker:text-mute">
            {project.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </Section>

        {project.roadmap && project.roadmap.length > 0 && (
          <Section title="What's next">
            <ul className="list-disc space-y-1 pl-5 marker:text-mute">
              {project.roadmap.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </Section>
        )}
      </div>

      <p className="mt-20 border-t border-line pt-6">
        <span className="text-mute">Next: </span>
        <Link to={`/projects/${next.slug}`} className="link">
          {next.name}
        </Link>
      </p>
    </article>
  );
}
