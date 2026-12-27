import { site } from "../data/site";

export function Intro() {
  return (
    <section className="pb-20 pt-16 sm:pb-28 sm:pt-28">
      <h1 className="text-[clamp(2.5rem,7vw,4rem)] font-bold leading-[1.05] tracking-[-0.025em]">
        Hi, I'm Noah.
      </h1>
      <div className="mt-7 max-w-[36rem] space-y-4 text-[1.1875rem] leading-relaxed sm:text-xl">
        <p>
          I'm a student developer and I like building things from scratch. So far that's been my own
          code editor, a desktop that runs in a browser tab, a world sim full of little agents, and a
          3D modeller.
        </p>
        <p>
          I also build custom apps for people. If you've got something you want made,{" "}
          <a href={`mailto:${site.email}`} className="link">
            send me an email
          </a>
          .
        </p>
      </div>
      <p className="mt-8 flex flex-wrap gap-x-5 gap-y-1 text-mute">
        <a href={site.github} className="link">
          GitHub
        </a>
        <a href={`mailto:${site.email}`} className="link">
          Email
        </a>
        <a href="#contact" className="link">
          Discord
        </a>
      </p>
    </section>
  );
}
