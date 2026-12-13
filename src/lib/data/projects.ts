import { ProjectIcons, SkillIcons } from "$lib/assets";
import type { Image, ProjectLink } from "$lib/types";
import { Github, Lock } from "@lucide/svelte";
import { SiAppstore } from "@icons-pack/svelte-simple-icons";
import { Skills, type Skill } from "./skills";

export interface Item<S extends string = string> {
	slug: S;
	name: string;
	logo: string;
	description: string;
	screenshots?: Array<Image>;
}

export type MarkdownLoader = () => Promise<string>;

const md =
	(loader: () => Promise<{ default: string }>): MarkdownLoader =>
	() =>
		loader().then((module) => module.default);

export interface Project<S extends string = string> extends Item<S> {
	links: Array<ProjectLink>;
	color: string;
	type: string;
	skills: Array<Skill>;
	details?: Array<MarkdownLoader>;
}

export const myProjects: Array<Project> = [
	{
		slug: "framerate",
		color: "#5e95e3",
		description:
			"A movie and TV journal to rate and organise watch history and track upcoming releases",
		links: [
			{
				label: "Repositories",
				icon: Github,
				links: [
					{
						href: "https://github.com/reillymc/Framerate",
						label: "Frontend Repository",
					},
					{
						href: "https://github.com/reillymc/Framerate-Backend",
						label: "Backend Repository",
					},
				],
			},
			{
				href: "https://apps.apple.com/us/app/framerate/id6741703626",
				label: "App Store",
				icon: SiAppstore,
			},
		],
		logo: ProjectIcons.framerate,
		name: "Framerate",
		skills: [
			Skills.reactNative,
			Skills.typescript,
			Skills.rust,
			Skills.postgres,
			Skills.docker,
			Skills.aws,
		],
		type: "Mobile / Web and Backend API",
		details: [
			md(() => import("./projects/framerate-frontend.md?raw")),
			md(() => import("./projects/framerate-backend.md?raw")),
		],
	},
	{
		slug: "lamington",
		color: "#5e95e3",
		description: "A kitchen companion with recipes, meal plans, and grocery lists all in one place",
		links: [
			// {
			// 	type: 'github',
			// 	to: 'https://github.com/reillymc/Lamington',
			// 	icon: Github,
			// 	label: 'Frontend Repository',
			// 	newTab: true,
			// },
			{
				href: "https://github.com/reillymc/Lamington-Server",
				icon: Github,
				label: "Backend Repository",
			},
		],
		logo: ProjectIcons.lamington,
		name: "Lamington",
		skills: [
			Skills.reactNative,
			Skills.node,
			Skills.typescript,
			Skills.postgres,
			Skills.mysql,
			Skills.docker,
			Skills.aws,
		],
		type: "Mobile / Web and Backend API",
		details: [
			md(() => import("./projects/lamington-frontend.md?raw")),
			md(() => import("./projects/lamington-server.md?raw")),
		],
	},
	{
		slug: "nix-config",
		color: "#5277c3",
		description:
			"A declarative multi-host NixOS configuration for Linux computers",
		links: [],
		logo: SkillIcons.nix,
		name: "Nix-Config",
		skills: [Skills.nix, Skills.linux],
		type: "System Configuration",
		details: [md(() => import("./projects/nix-config.md?raw"))],
	},
	{
		slug: "groundsman",
		color: "#5e95e3",
		description:
			"A utility for collecting geolocation data, custom designed for QUT GIS students and facilitators",
		links: [
			{
				href: "https://github.com/reillymc/Groundsman",
				icon: Github,
				label: "GitHub Repository",
			},
			{
				href: "https://apps.apple.com/us/app/groundsman/id1454150064",
				label: "App Store",
				icon: SiAppstore,
			},
		],
		logo: ProjectIcons.groundsman,
		name: "Groundsman",
		skills: [Skills.csharp, Skills.sqlite, Skills.xamarin],
		type: "Mobile App (iOS / Android)",
		details: [md(() => import("./projects/groundsman.md?raw"))],
	},
	{
		slug: "project-unleaded",
		color: "#ff3e00",
		description: "Project Unleaded finds the cheapest 7-Eleven fuel prices in Australia",
		links: [
			{
				href: "https://github.com/reillymc/Project-Unleaded",
				label: "GitHub Repository",
				icon: Github,
			},
		],
		logo: ProjectIcons.projectUnleaded,
		name: "Project Unleaded",
		skills: [Skills.swift],
		type: "Mobile App (iOS)",
		screenshots: [],
		details: [md(() => import("./projects/project-unleaded.md?raw"))],
	},
	{
		slug: "react-native-components",
		color: "#fff",
		description: "Reusable, themeable component library used across a variety of my projects",
		links: [
			// {
			// 	href: "https://github.com/reillymc/ReactNativeComponents",
			// 	label: "GitHub Repository",
			// 	icon: Github,
			// },
			{
				href: undefined,
				label: "Code Currently Private",
				icon: Lock,
			},
		],
		logo: ProjectIcons.portfolioWebsite,
		name: "RN Components",
		skills: [Skills.reactNative, Skills.typescript, Skills.githubActions],
		type: "Component Library",
		screenshots: [],
		details: [md(() => import("./projects/react-native-components.md?raw"))],
	},
	{
		slug: "portfolio-website",
		color: "#ff3e00",
		description: "An interactive digital profile that presents a portfolio of projects and skills",
		links: [
			{
				href: "https://github.com/reillymc/reillymc-site",
				label: "GitHub Repository",
				icon: Github,
			},
		],
		logo: ProjectIcons.portfolioWebsite,
		name: "Portfolio Website",
		skills: [Skills.svelte, Skills.typescript, Skills.html, Skills.css, Skills.aws],
		type: "Website",
		details: [md(() => import("./projects/portfolio-website.md?raw"))],
	},
];
