<script lang="ts">
	import type { Snippet } from "svelte"

	interface Props {
		url: string
		navbar?: boolean
		children: Snippet
	}

	let { url, navbar = false, children }: Props = $props()
</script>

<a
	href={url}
	rel="external"
	style={navbar
		? "color: var(--color-base-content); text-decoration: none"
		: ""}
>
	{@render children?.()}
</a>
