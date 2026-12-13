<script lang="ts">
	import { cn } from "$lib/utils.js";
	import { Avatar as AvatarPrimitive } from "bits-ui";

	let {
		ref = $bindable(null),
		variant,
		size,
		class: className,
		...restProps
	}: AvatarPrimitive.RootProps & { variant?: "square"; size?: "regular" | "large" } = $props();
</script>

<AvatarPrimitive.Root
	bind:ref
	data-slot="avatar"
	class={cn(
		"relative flex shrink-0 overflow-hidden",
		size === "large" ? "size-10" : "size-8",
		variant === "square" ? "rounded-md" : "rounded-full",
		className,
	)}
	{...restProps}
/>
