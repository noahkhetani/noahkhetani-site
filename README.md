# noahkhetani-site

live at [noahkhetani-site.onrender.com](https://noahkhetani-site.onrender.com)

my personal site. a short intro, screenshots of stuff i've built, and how to reach me.

## stack

- react 19 + typescript + vite
- react router for the project pages (`/projects/:slug`)
- tailwind v4. colours are css variables at the top of [src/index.css](src/index.css), theres a dark version too if ur system is on dark mode
- atkinson hyperlegible next for the font

## dev

```sh
npm install
npm run dev      # http://localhost:5173
npm run build    # typecheck + prod build to dist/
```

## editing stuff

| what | where |
| --- | --- |
| name, email, github, site url | `src/data/site.ts` |
| projects (text, stack, screenshots) | `src/data/projects.ts` (keep it matching the repo readmes) |
| intro, about, contact text | `src/sections/` |

if a project has `featured: true` and at least one image it gets a big screenshot on the
homepage. everything else goes under "also on my github".

the build makes a real html file for every project (see [vite.config.ts](vite.config.ts)) so
opening or refreshing `/projects/:slug` works on render. new projects get one automatically. if
the site url ever changes, update it in `src/data/site.ts` and the `og:image` in `index.html`.

## screenshots

they're in `public/shots/`, jpgs, mostly 1440×900. if one is a different size set `width` and
`height` on its `images` entry. first image is the cover, the rest show up lower down on the
project page.

## layout

```
public/shots/    screenshots
src/
  data/          site info + projects
  components/    header, footer
  sections/      intro, work, about, contact
  pages/         home, project page
```
