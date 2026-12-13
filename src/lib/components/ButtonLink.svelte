<script lang="ts">
	import { buttonVariants } from "$lib/components/ui/button";
	import { Tooltip, TooltipContent, TooltipTrigger } from "$lib/components/ui/tooltip";
	import type { Link } from "$lib/types";
	import { LinkIcon } from "@lucide/svelte";

	const { link }: { link: Link } = $props();
	const { label, href, icon: CustomLinkIcon } = link;
</script>

<Tooltip delayDuration={300}>
	<TooltipTrigger>
		{#snippet child({ props })}
			<a
				{...props}
				type={undefined}
				{href}
				target="_blank"
				rel="noreferrer"
				aria-label={label}
				class={buttonVariants({ size: "icon", variant: "outline" })}
			>
				{#if CustomLinkIcon != undefined}
					<CustomLinkIcon />
				{:else}
					<LinkIcon />
				{/if}
			</a>
		{/snippet}
	</TooltipTrigger>
	<TooltipContent>
		{label}
	</TooltipContent>
</Tooltip>
