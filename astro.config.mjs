import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";
import { defineConfig, fontProviders } from "astro/config";

export default defineConfig({
	// Every stylesheet is written into its page, so that no request for styles holds back the first paint: measured on a
	// phone with slow 4G, a linked stylesheet held each page's first paint back by 300 to 990 milliseconds.
	build: { inlineStylesheets: "always" },
	// The site's address, which a publish gives a static build; without it the pages name no canonical address and the
	// build writes no sitemap.
	site: process.env.SITE_URL || undefined,
	integrations: process.env.SITE_URL ? [sitemap()] : [],
	// The fonts are the @fontsource files that the lockfile installs, served from the site itself through Astro's fonts
	// option: no request to a font service, the first face preloaded, and fallbacks whose metrics match, so text does not move
	// when a face arrives. Each family keeps its licence, the SIL Open Font License; see the README.
	fonts: [
		{
			provider: fontProviders.local(),
			name: "Hanken Grotesk",
			cssVariable: "--font-hanken-grotesk",
			fallbacks: ["sans-serif"],
			display: "swap",
			options: {
				variants: [
					{ src: ["@fontsource-variable/hanken-grotesk/files/hanken-grotesk-latin-wght-normal.woff2"], weight: "300 600", style: "normal" },
				],
			},
		},
		{
			provider: fontProviders.local(),
			name: "Gloock",
			cssVariable: "--font-gloock",
			fallbacks: ["serif"],
			display: "swap",
			options: {
				variants: [
					{ src: ["@fontsource/gloock/files/gloock-latin-400-normal.woff2"], weight: 400, style: "normal" },
				],
			},
		},
	],
	vite: {
		plugins: [tailwindcss()],
	},
	devToolbar: { enabled: false },
});
