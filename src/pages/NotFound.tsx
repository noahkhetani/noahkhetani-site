import { useEffect } from "react";
import { Link } from "react-router-dom";
import { site } from "../data/site";

export function NotFound() {
  useEffect(() => {
    document.title = `Page not found · ${site.name}`;
    return () => {
      document.title = site.name;
    };
  }, []);

  return (
    <div className="mx-auto max-w-[60rem] px-5 pt-24 sm:px-8">
      <h1 className="text-3xl font-bold">That page doesn't exist</h1>
      <p className="mt-4">
        Check the address, or{" "}
        <Link to="/" className="link">
          go to the homepage
        </Link>
        .
      </p>
    </div>
  );
}
