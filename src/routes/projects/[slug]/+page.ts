import { error } from "@sveltejs/kit";
import { projectMarkdownBySlug } from "$lib/data/projectContent";
import { myProjects } from "$lib/data/projects";


export function load({ params }) {
	const project = myProjects.find((candidate) => candidate.slug === params.slug);
	const content = projectMarkdownBySlug[params.slug];

	if (!project || content === undefined) {
		error(404, "Project not found");
	}

	return { project, content };
}
