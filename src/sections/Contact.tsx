import { useState } from "react";
import { site } from "../data/site";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyDiscord = async () => {
    try {
      await navigator.clipboard.writeText(site.discord);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // clipboard can get blocked, the name is still on the button so whatever
    }
  };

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
          For anything quick, I'm{" "}
          <button type="button" onClick={copyDiscord} className="link cursor-pointer font-mono text-[0.95em]">
            {site.discord}
          </button>{" "}
          on Discord
          <span role="status" className="text-mute">
            {copied ? " (copied)" : ""}
          </span>
          . My code is on{" "}
          <a href={site.github} className="link">
            GitHub
          </a>
          .
        </p>
      </div>
    </section>
  );
}
