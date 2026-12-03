# Plinth

A template for an architecture studio's website: three full-bleed projects that snap sideways, a quiet index of the work with a picture beside each row, the studio, and a page for each project with its facts, its words and its pictures. It is a static Astro site. Its sample content, a studio of nine architects and its five buildings, is made up, and is marked as sample content in its files.

![Plinth's home page](.piny/preview.webp)

## Demo

Coming: the demo is not live yet. The steps below run the site on your machine.

## Start it

- **In Piny:** pick it in the Templates tab.
- **Outside Piny:** `npm create astro -- --template github:pinylabs/plinth`, then `pnpm install` and `pnpm dev`.

It needs Node 22 or later and pnpm. `pnpm build` writes the site to `dist/`, ready for any static host.

## Build and deploy it

```sh
pnpm build
```

The build writes a static site into `dist/`. Put that folder on any static host, such as Cloudflare Pages, Netlify, Vercel or GitHub Pages, or on your own web server; `pnpm preview` shows the built site on your computer first. Astro's [deployment guides](https://docs.astro.build/en/guides/deploy/) give the steps for each host.

## Its words and pictures

They are Astro content collections, so they change without touching the pages:

- `src/content/projects/`: one Markdown file a project. Its frontmatter holds the number, title, place, type, size, year, client, structure, its cover photo, its first sentence and its gallery; its body is the project's text. A project with `featured: true` is one of the home's three frames; every project is in the index, at `/work/`, and has its own page at `/work/<file name>/`.
- `src/content/site.json`: the studio's statement, the studio band, the work page's and the missing page's pictures, the address and the footer.

A photo is its file in `src/assets/photos/` (the path is relative to the content file), what it shows, the photographer and the photo's Unsplash page. The pages draw it through Astro's `<Picture>`, which writes AVIF and WebP copies at the widths each place needs when the site is built, so that a browser takes the lighter one it can show, and credit the photographer.

## Its look

The pages are styled with Tailwind CSS 4. Every colour, face, size, measure and easing is a token in `src/styles/theme.css`, so the look changes there: the page's greys are `neutral`, concrete is `primary`, the shade under the header is `secondary` and the white words on a picture are `tertiary`. `src/styles/global.css` holds the page column, the small capitals and the motion. Light and dark follow the visitor's system, and all motion stops under `prefers-reduced-motion`.

## Photos

The site keeps its own copies in `src/assets/photos/`, each at the width its largest place needs, under the Unsplash License:

- The first frame and The Quarry Library's picture: [Simone Hutsch](https://unsplash.com/@heysupersimi) on Unsplash, [Unsplash License](https://unsplash.com/license), from [its page](https://unsplash.com/photos/gray-concrete-monolith-ItvVUpgac0o), kept as `src/assets/photos/concrete-monolith.jpg`.
- The second frame, Low Street Courts' picture and the missing page: [Simone Hutsch](https://unsplash.com/@heysupersimi) on Unsplash, [Unsplash License](https://unsplash.com/license), from [its page](https://unsplash.com/photos/landscape-photography-of-gray-concrete-building-XK0faa4_mCQ), kept as `src/assets/photos/grey-concrete-building.jpg`.
- The third frame and Shore Pavilion's picture: [Mattia Revelant](https://unsplash.com/@vez02) on Unsplash, [Unsplash License](https://unsplash.com/license), from [its page](https://unsplash.com/photos/curved-concrete-structure-with-board-marked-texture-against-a-clear-blue-sky-knOOfAu9geA), kept as `src/assets/photos/board-marked-concrete-curve.jpg`.
- Garden Walls' picture and the work page: [Mattia Revelant](https://unsplash.com/@vez02) on Unsplash, [Unsplash License](https://unsplash.com/license), from [its page](https://unsplash.com/photos/curved-concrete-walls-in-park-wWFy4g4iOHs), kept as `src/assets/photos/curved-walls-in-a-park.jpg`.
- White House, Fell Road's picture: [Stefan Spassov](https://unsplash.com/@stefanspassov) on Unsplash, [Unsplash License](https://unsplash.com/license), from [its page](https://unsplash.com/photos/interior-view-of-white-building-k87dHceae1w), kept as `src/assets/photos/white-building-interior.jpg`.
- The studio band: [insung yoon](https://unsplash.com/@insungpandora) on Unsplash, [Unsplash License](https://unsplash.com/license), from [its page](https://unsplash.com/photos/modern-dining-room-with-warm-natural-light-raTBX-Mo4x8), kept as `src/assets/photos/dining-room-in-warm-light.jpg`.

The projects' pages show these same six photos again in their galleries.

## The footer's Pinies

The footer shows the five Pinies who made the site, left to right: Sara, the Designer, with the pencil; Kai, the Developer, with the laptop; Your Innie, with the key, a little larger in the middle; Lee, QA, with the magnifying glass; and Mia, the Reviewer, with the lightbulb. `src/components/PiniesFaces.astro` draws them inline, and `src/components/SiteFooter.astro` sets them beside the line "Made by the Pinies in Piny Studio, on Astro."

The Astro mark in that line, `src/components/AstroMark.astro`, is `simple-icons:astro` from [Simple Icons](https://github.com/simple-icons/simple-icons), under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). The Piny Studio mark is Piny's, as the licence below says.

## Licence

MIT, Copyright (c) 2026 pinylabs; see [LICENSE](LICENSE). Made by the Pinies in [Piny Studio](https://piny.studio/), on [Astro](https://astro.build/). The Piny Studio mark in `public/brand` is Piny's and is not covered by this template's MIT licence.

The fonts, Hanken Grotesk and Gloock, come from their Fontsource packages, installed from the lockfile, and Astro serves them from the site itself: no font service is asked. Each is under the SIL Open Font License 1.1, which its package holds.
