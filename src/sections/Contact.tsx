import { site } from "../data/site";

export function Contact() {
  return (
    <section id="contact" className="mt-28 scroll-mt-8">
      <h2 className="text-[1.75rem] font-bold tracking-[-0.015em]">Get in touch</h2>
      <div className="mt-6 max-w-[36rem] space-y-4">
        <p>
          I'm open for freelance work building custom apps. Email is best for that:{" "}
          <a href={`mailto:${site.email}`} className="link [overflow-wrap:anywhere]">
            {site.email}
          </a>
          .
        </p>
        <p>
          My code is on{" "}
          <a href={site.github} className="link">
            GitHub
          </a>
          .
        </p>
      </div>
    </section>
  );
}
