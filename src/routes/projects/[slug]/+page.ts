import { error } from "@sveltejs/kit";
import { myProjects } from "$lib/data/projects";

export const entries = () => myProjects.map((project) => ({ slug: project.slug }));

export async function load({ params }) {
	const project = myProjects.find((candidate) => candidate.slug === params.slug);

	if (!project) {
		error(404, "Project not found");
	}

	const { details, ...projectData } = project;
	const columns = await Promise.all((details ?? []).map((loadDetails) => loadDetails()));

	return { project: projectData, columns };
}
