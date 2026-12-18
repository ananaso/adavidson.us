<script lang="ts">
	import CheckCircleIcon from "#lib/components/icons/CheckCircleIcon.svelte"
	import { cn } from "#lib/util/cn.js"

	interface Props {
		date: string
		title: string
		company: string
		description: string
		tools?: string | undefined
		hangLeft?: boolean
	}

	let {
		date,
		title,
		company,
		description,
		tools = undefined,
		hangLeft = false,
	}: Props = $props()
</script>

<li>
	<hr class="bg-neutral" />
	<div class="timeline-middle">
		<CheckCircleIcon class="h-5 w-5" />
	</div>
	<div
		class={cn(
			"mb-10 md:mb-6",
			hangLeft ? "timeline-start md:text-end" : "timeline-end",
		)}
	>
		<time class="font-mono italic">{date}</time>
		<div class="text-primary text-lg font-bold">{title}</div>
		<div
			class={cn(
				"divider text-secondary mt-1 mb-2 text-base font-semibold",
				hangLeft ? "max-md:divider-start md:divider-end" : "divider-start",
			)}
		>
			{company}
		</div>
		{description}
		{#if tools}
			<div
				class={cn(
					"divider mb-2 font-semibold",
					hangLeft ? "max-md:divider-start md:divider-end" : "divider-start",
				)}
			>
				Tools
			</div>
			{tools}
		{/if}
	</div>
	<hr class="bg-neutral" />
</li>
