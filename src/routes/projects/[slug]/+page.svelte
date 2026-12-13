<script lang="ts">
	import Markdown from "@magidoc/plugin-svelte-marked";
	import ProjectLinks from "$lib/components/ProjectLinks.svelte";
	import SkillBadge from "$lib/components/SkillBadge.svelte";
	import AvatarImage from "$lib/components/ui/avatar/avatar-image.svelte";
	import Avatar from "$lib/components/ui/avatar/avatar.svelte";
	import { AvatarFallback } from "$lib/components/ui/avatar";
	import Separator from "$lib/components/ui/separator/separator.svelte";
	import { ProjectIcons } from "$lib/assets";
	import { Details } from "$lib/data/details";

	const { data } = $props();
</script>

<svelte:head>
	<title>{data.project.name} | {Details.fullName}</title>
</svelte:head>

<div class="flex flex-1 flex-col gap-8">
	<main>
		<header class="flex w-full flex-col gap-4">
			<div class="flex w-full flex-row items-center gap-4">
				<Avatar variant="square" size="large" class="mt-4">
					<AvatarFallback>
						<img src={ProjectIcons.portfolioWebsite} alt={data.project.name} />
					</AvatarFallback>
					<AvatarImage src={data.project.logo} />
				</Avatar>
				<div class="flex flex-1 flex-col">
					<h1>{data.project.name}</h1>
				</div>
				<div class="flex flex-row items-center gap-2">
					<ProjectLinks links={data.project.links} />
				</div>
			</div>
			<p class="italic">{data.project.type}</p>
			<p>{data.project.description}</p>
			<div class="flex flex-row flex-wrap items-center gap-2">
				{#each data.project.skills as skill (skill.name)}
					<SkillBadge {skill} />
				{/each}
			</div>
			<Separator />
		</header>
		{#if data.columns.length > 1}
			<div class="mt-4 grid gap-8 md:grid-cols-2">
				{#each data.columns as column, index (index)}
					<div class={index > 0 ? "md:border-border md:border-l md:pl-8" : ""}>
						<Markdown source={column} />
					</div>
				{/each}
			</div>
		{:else if data.columns.length === 1}
			<div class="mt-4">
				<Markdown source={data.columns[0]} />
			</div>
		{/if}
	</main>
</div>
