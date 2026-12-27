import { site } from "../../data/site";

export function Footer() {
  return (
    <footer className="mx-auto mt-28 max-w-[60rem] px-5 pb-10 sm:px-8">
      <div className="flex flex-wrap items-baseline justify-between gap-4 border-t border-line pt-6 text-sm text-mute">
        <p>© {new Date().getFullYear()} {site.name}</p>
        <a href="#top" className="hover:text-ink">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
