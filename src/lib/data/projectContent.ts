const files = import.meta.glob("./projects/*.md", {
	query: "?raw",
	import: "default",
	eager: true,
}) as Record<string, string>;

export const projectMarkdownBySlug: Record<string, string> = Object.fromEntries(
	Object.entries(files).map(([path, content]) => [
		path.split("/").pop()!.replace(/\.md$/, ""),
		content,
	]),
);
