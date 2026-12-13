import type { Component } from "svelte";

export interface Link {
	href: string | undefined;
	label: string;
	icon?: Component;
}

export interface LinkMenu {
	label: string;
	icon?: Component;
	links: Array<Link>;
}

export type ProjectLink = Link | LinkMenu;

export interface Image {
	src: string;
	caption?: string;
}
