# Plinth

A template for an architecture studio's website: three full-bleed projects that snap sideways, a quiet index of the work with a picture beside each row, the studio, and a page for each project with its facts, its words and its pictures. It is a static Astro site. Its sample content, a studio of nine architects and its five buildings, is made up, and is marked as sample content in its files.

## Start it

- **In Piny:** pick it in the Templates tab.
- **Outside Piny:** `npm create astro -- --template github:pinylabs/plinth`, then `pnpm install` and `pnpm dev`.

It needs Node 22 or later and pnpm. `pnpm build` writes the site to `dist/`, ready for any static host.

## Its words and pictures

They are Astro content collections, so they change without touching the pages:

- `src/content/projects/`: one Markdown file a project. Its frontmatter holds the number, title, place, type, size, year, client, structure, its cover photo, its first sentence and its gallery; its body is the project's text. A project with `featured: true` is one of the home's three frames; every project is in the index, at `/work/`, and has its own page at `/work/<file name>/`.
- `src/content/site.json`: the studio's statement, the studio band, the work page's and the missing page's pictures, the address and the footer.

A photo is its Unsplash address without the query, what it shows, the photographer and the photo's page; the pages add the width and credit the photographer.

## Its look

The pages are styled with Tailwind CSS 4. Every colour, face, size, measure and easing is a token in `src/styles/theme.css`, so the look changes there: the page's greys are `neutral`, concrete is `primary`, the shade under the header is `secondary` and the white words on a picture are `tertiary`. `src/styles/global.css` holds the page column, the small capitals and the motion. Light and dark follow the visitor's system, and all motion stops under `prefers-reduced-motion`.

## Photos

They are linked from Unsplash and never copied into this repository:

- The first frame and The Quarry Library's picture: [Simone Hutsch](https://unsplash.com/@heysupersimi) on Unsplash, [Unsplash License](https://unsplash.com/license), linked from [its page](https://unsplash.com/photos/gray-concrete-monolith-ItvVUpgac0o), not copied.
- The second frame, Low Street Courts' picture and the missing page: [Simone Hutsch](https://unsplash.com/@heysupersimi) on Unsplash, [Unsplash License](https://unsplash.com/license), linked from [its page](https://unsplash.com/photos/landscape-photography-of-gray-concrete-building-XK0faa4_mCQ), not copied.
- The third frame and Shore Pavilion's picture: [Mattia Revelant](https://unsplash.com/@vez02) on Unsplash, [Unsplash License](https://unsplash.com/license), linked from [its page](https://unsplash.com/photos/curved-concrete-structure-with-board-marked-texture-against-a-clear-blue-sky-knOOfAu9geA), not copied.
- Garden Walls' picture and the work page: [Mattia Revelant](https://unsplash.com/@vez02) on Unsplash, [Unsplash License](https://unsplash.com/license), linked from [its page](https://unsplash.com/photos/curved-concrete-walls-in-park-wWFy4g4iOHs), not copied.
- White House, Fell Road's picture: [Stefan Spassov](https://unsplash.com/@stefanspassov) on Unsplash, [Unsplash License](https://unsplash.com/license), linked from [its page](https://unsplash.com/photos/interior-view-of-white-building-k87dHceae1w), not copied.
- The studio band: [insung yoon](https://unsplash.com/@insungpandora) on Unsplash, [Unsplash License](https://unsplash.com/license), linked from [its page](https://unsplash.com/photos/modern-dining-room-with-warm-natural-light-raTBX-Mo4x8), not copied.

The projects' pages show these same six photos again in their galleries.

## Licence

MIT, Copyright (c) 2026 pinylabs; see [LICENSE](LICENSE). Made by the Pinies in [Piny Studio](https://piny.studio/home/). The Piny Studio mark in `public/brand` is Piny's and is not covered by this template's MIT licence.
