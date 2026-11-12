// The helpers the pages share: a photo's address at a width, the projects in their order, and the credits.
import { getCollection, getEntry, type CollectionEntry } from "astro:content";

export type Photo = CollectionEntry<"projects">["data"]["cover"];
export type Project = CollectionEntry<"projects">;

/** A photo's Unsplash address at the width it is shown at; the photo itself stays on Unsplash. */
export function photoUrl(photo: Photo, width: number): string {
	return `${photo.src}?w=${width}&q=75&auto=format&fit=crop`;
}

/** The projects in the order of their numbers. */
export async function getProjects(): Promise<Project[]> {
	const projects = await getCollection("projects");
	return projects.sort((a, b) => a.data.number.localeCompare(b.data.number, "en", { numeric: true }));
}

/** The studio's own words. */
export async function getSite() {
	const site = await getEntry("site", "plinth");
	if (!site) throw new Error("src/content/site.json needs its `plinth` entry.");
	return site.data;
}

/** A project's kind and size together, as the index shows them: "Civic, 2,400 m²". */
export function kindAndSize(project: Project): string {
	return [project.data.type, project.data.size].filter(Boolean).join(", ");
}

/** Each photographer once, linked to the page of the first of their photos. */
export function credits(photos: Photo[]): { name: string; page: string }[] {
	const seen = new Map<string, string>();
	for (const photo of photos) if (!seen.has(photo.photographer)) seen.set(photo.photographer, photo.page);
	return [...seen].map(([name, page]) => ({ name, page }));
}

/** Every photo a project shows. */
export function projectPhotos(project: Project): Photo[] {
	return [project.data.cover, ...project.data.gallery];
}
