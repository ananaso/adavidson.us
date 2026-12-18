<script lang="ts">
	import SunIcon from "#lib/components/icons/SunIcon.svelte"
	import MoonIcon from "#lib/components/icons/MoonIcon.svelte"
	import { theme, toggleTheme } from "#lib/util/themeStore.js"
	import { onMount } from "svelte"

	const lightTheme = "autumn"
	const darkTheme = "sunset"

	function themeTranslate(genericName: string) {
		return genericName === "light" ? lightTheme : darkTheme
	}

	onMount(() => {
		theme.subscribe((value) => {
			document.documentElement.setAttribute("data-theme", themeTranslate(value))
		})
	})
</script>

<label class="swap swap-rotate">
	<!-- this hidden checkbox controls the state -->
	<input
		type="checkbox"
		class="theme-controller"
		aria-label="Toggle dark mode"
		value={darkTheme}
		checked={themeTranslate($theme) === darkTheme}
		onclick={toggleTheme}
	/>

	<!-- sun icon -->
	<SunIcon class="swap-off h-10 w-10 fill-current" />

	<!-- moon icon -->
	<MoonIcon class="swap-on h-10 w-10 fill-current" />
</label>
