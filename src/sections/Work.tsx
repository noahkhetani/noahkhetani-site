import { Link } from "react-router-dom";
import { projects, type Project } from "../data/projects";

function Featured({ p, eager }: { p: Project; eager: boolean }) {
  const cover = p.images![0];
  const href = `/projects/${p.slug}`;
  return (
    <article>
      <Link to={href} aria-label={`${p.name}: read more`} tabIndex={-1}>
        <img
          src={cover.src}
          alt={cover.alt}
          width={cover.width ?? 1440}
          height={cover.height ?? 900}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          className="shot"
        />
      </Link>
      <div className="mt-5 grid gap-x-10 gap-y-2 sm:grid-cols-[12rem_1fr]">
        <div>
          <h3 className="text-xl font-bold tracking-[-0.01em]">
            <Link to={href} className="hover:text-accent-ink">
              {p.name}
            </Link>
          </h3>
          <p className="text-sm text-mute">{p.status}</p>
        </div>
        <div className="max-w-[36rem]">
          <p>{p.tagline}</p>
          <p className="mt-1 text-sm text-mute">{p.stack.join(" · ")}</p>
          <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
            <Link to={href} className="link">
              Read more
            </Link>
            {p.download && (
              <a href={p.download.href} className="link">
                {p.download.label}
              </a>
            )}
            <a href={p.github} className="link">
              Code on GitHub
            </a>
          </p>
        </div>
      </div>
    </article>
  );
}

export function Work() {
  const featured = projects.filter((p) => p.featured && p.images?.length);
  const rest = projects.filter((p) => !featured.includes(p));

  return (
    <section id="work" className="scroll-mt-8">
      <h2 className="text-[1.75rem] font-bold tracking-[-0.015em]">Things I've made</h2>

      <div className="mt-10 space-y-20">
        {featured.map((p, i) => (
          <Featured key={p.slug} p={p} eager={i === 0} />
        ))}
      </div>

      <h3 className="mt-24 text-xl font-bold tracking-[-0.01em]">Also on my GitHub</h3>
      <ul className="mt-4 border-t border-line">
        {rest.map((p) => (
          <li key={p.slug} className="grid gap-x-10 gap-y-1 border-b border-line py-4 sm:grid-cols-[12rem_1fr]">
            <Link to={`/projects/${p.slug}`} className="font-bold hover:text-accent-ink">
              {p.name}
            </Link>
            <p className="max-w-[36rem] text-mute">{p.tagline}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
