<script lang="ts">
	import type { ProjectLink } from "$lib/types";
	import { ChevronDown } from "@lucide/svelte";
	import ButtonLink from "./ButtonLink.svelte";
	import { Button } from "./ui/button";
	import {
		DropdownMenu,
		DropdownMenuContent,
		DropdownMenuItem,
		DropdownMenuTrigger,
	} from "./ui/dropdown-menu";

	const { links }: { links: Array<ProjectLink> } = $props();
</script>

{#each links as link (link.label)}
	{#if "links" in link}
		{@const Icon = link.icon}
		<DropdownMenu>
			<DropdownMenuTrigger>
				{#snippet child({ props })}
					<Button
						{...props}
						size="icon"
						variant="outline"
						class="min-w-14 gap-1"
						aria-label={link.label}
						title={link.label}
					>
						{#if Icon}<Icon />{/if}
						<ChevronDown class="size-3 opacity-60" />
					</Button>
				{/snippet}
			</DropdownMenuTrigger>
			<DropdownMenuContent align="end">
				{#each link.links as item (item.href ?? item.label)}
					<DropdownMenuItem>
						{#snippet child({ props })}
							<a {...props} href={item.href} target="_blank" rel="noreferrer">
								{item.label}
							</a>
						{/snippet}
					</DropdownMenuItem>
				{/each}
			</DropdownMenuContent>
		</DropdownMenu>
	{:else}
		<ButtonLink {link} />
	{/if}
{/each}
