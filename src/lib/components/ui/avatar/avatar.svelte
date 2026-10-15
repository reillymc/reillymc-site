<script lang="ts">
	import { cn } from "$lib/utils.js";
	import { Avatar as AvatarPrimitive } from "bits-ui";

	let {
		ref = $bindable(null),
		variant,
		size,
		class: className,
		...restProps
	}: AvatarPrimitive.RootProps & { variant?: "square", size?: "regular" | "large" } = $props();
</script>

<AvatarPrimitive.Root
	bind:ref
	data-slot="avatar"
	class={cn(
		`relative flex size-${size === "large" ? "10" : "8"} shrink-0 overflow-hidden rounded-${variant === "square" ? "md" : "full"}`,
		className,
	)}
	{...restProps}
/>
