import { Link } from "react-router-dom";

const links = [
  { hash: "#work", label: "Work" },
  { hash: "#about", label: "About" },
  { hash: "#contact", label: "Contact" },
];

export function Header() {
  return (
    <header id="top" className="mx-auto flex max-w-[60rem] flex-wrap items-baseline justify-between gap-x-6 gap-y-2 px-5 pt-8 sm:px-8 sm:pt-10">
      <Link to="/" className="text-lg font-bold tracking-[-0.01em]">
        Noah Khetani
      </Link>
      <nav aria-label="Main">
        <ul className="flex gap-5 text-mute">
          {links.map((l) => (
            <li key={l.hash}>
              <Link to={{ pathname: "/", hash: l.hash }} className="hover:text-ink">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
