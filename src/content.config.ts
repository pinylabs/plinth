// The site's words and pictures, kept as content so they change without touching the pages. The projects are one
// Markdown file each in src/content/projects/; the studio's own words are in src/content/site.json.
import { defineCollection, type SchemaContext } from "astro:content";
import { file, glob } from "astro/loaders";
import { z } from "astro/zod";

// A photo the site keeps in src/assets/photos: its file, relative to the content file (the pages draw it at the widths
// they need), what it shows, and who took it, linked to its Unsplash page.
const photo = (image: SchemaContext["image"]) =>
	z.object({
		src: image(),
		alt: z.string(),
		caption: z.string().optional(),
		photographer: z.string(),
		page: z.url(),
	});

const projects = defineCollection({
	loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
	schema: ({ image }) =>
		z.object({
			number: z.string(),
			title: z.string(),
			place: z.string(),
			type: z.string(),
			size: z.string().optional(),
			year: z.number().int(),
			client: z.string(),
			structure: z.string(),
			// Shown as one of the home's full-bleed frames.
			featured: z.boolean().default(false),
			// The project's picture: its frame on the home, its row's picture in the index, the top of its page.
			cover: photo(image),
			// Its first sentence, set large beside the text.
			intro: z.string(),
			// The pictures down its page: two side by side, then one the width of the page, and again.
			gallery: z.array(photo(image)).default([]),
		}),
});

const site = defineCollection({
	loader: file("./src/content/site.json"),
	schema: ({ image }) =>
		z.object({
			name: z.string(),
			description: z.string(),
			// The home's statement, its middle part in the soft grey.
			statement: z.object({ start: z.string(), soft: z.string(), end: z.string() }),
			studio: z.object({
				label: z.string(),
				heading: z.string(),
				text: z.string(),
				facts: z.array(z.object({ term: z.string(), detail: z.string() })),
				photo: photo(image),
			}),
			work: z.object({ label: z.string(), heading: z.string(), photo: photo(image) }),
			notFound: z.object({ label: z.string(), heading: z.string(), link: z.string(), photo: photo(image) }),
			contact: z.object({ address: z.string(), email: z.string() }),
			footer: z.object({ note: z.string(), preview: z.string() }),
		}),
});

export const collections = { projects, site };
