const paragraphs = [
  "I started programming because I wanted to know how the things I used every day actually worked, and building my own versions turned out to be the only answer that stuck. A lot of my first projects were games, because games don't let you fake it. Either it runs and it's fun, or it doesn't and it isn't.",
  "Somewhere along the way I noticed a pattern in what I enjoy: building the whole thing myself. A desktop environment in vanilla JavaScript. A 3D modeller in Python and OpenGL. A simulation where the agents decide what to do on their own. Frameworks are fine, but I learn the most when there's nothing between me and the problem.",
  "Right now most of my time goes into Ember, my code editor, because editors are the software I live inside. It came from using one every day and thinking I could make it better.",
  "Most of what I write is TypeScript, JavaScript and Python, usually with React or Electron.",
];

export function About() {
  return (
    <section id="about" className="mt-28 scroll-mt-8">
      <h2 className="text-[1.75rem] font-bold tracking-[-0.015em]">About me</h2>
      <div className="mt-6 max-w-[36rem] space-y-5">
        {paragraphs.map((text) => (
          <p key={text.slice(0, 24)}>{text}</p>
        ))}
      </div>
    </section>
  );
}
