import { Intro } from "../sections/Intro";
import { Work } from "../sections/Work";
import { About } from "../sections/About";
import { Contact } from "../sections/Contact";

export function Home() {
  return (
    <div className="mx-auto max-w-[60rem] px-5 sm:px-8">
      <Intro />
      <Work />
      <About />
      <Contact />
    </div>
  );
}
