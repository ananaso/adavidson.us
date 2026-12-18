import { writable } from "svelte/store"

export const theme = writable<"light" | "dark">("light")

// call on the client after hydration so SSR and first client render match
export function initTheme() {
	theme.set(getInitialTheme())
}

export function toggleTheme() {
	theme.update((current) => {
		const next = current === "light" ? "dark" : "light"
		// only persist an explicit choice, so the OS preference keeps applying until then
		if (typeof localStorage !== "undefined") {
			localStorage.setItem("theme", next)
		}
		return next
	})
}

function getInitialTheme(): "light" | "dark" {
	if (typeof localStorage !== "undefined") {
		const storedTheme = localStorage.getItem("theme")
		if (storedTheme === "light" || storedTheme === "dark") {
			return storedTheme
		}
	}

	if (
		typeof window !== "undefined" &&
		window.matchMedia("(prefers-color-scheme: dark)").matches
	) {
		return "dark"
	}

	return "light"
}
