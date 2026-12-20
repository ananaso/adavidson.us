<script lang="ts">
	import type { Snippet } from "svelte"
	import {
		BookBookmark,
		BriefcaseBusiness,
		ExternalLink,
		FolderGit,
		House,
		Menu,
		Music,
		SquareUser,
	} from "@lucide/svelte"

	import { page } from "$app/state"
	import OutLink from "./OutLink.svelte"
	import { resolve } from "$app/paths"

	let { children }: { children: Snippet } = $props()
</script>

<header>
	<nav class="drawer lg:drawer-open">
		<input id="nav-drawer" type="checkbox" class="drawer-toggle" />
		<div class="drawer-content flex flex-col items-center justify-center">
			<div class="flex w-full flex-row items-center justify-between p-2">
				<label
					for="nav-drawer"
					aria-label="Open menu"
					class="btn btn-primary drawer-button lg:hidden"
				>
					<Menu aria-hidden="true" />
				</label>
			</div>
			{@render children?.()}
		</div>
		<div class="drawer-side">
			<label for="nav-drawer" aria-label="close sidebar" class="drawer-overlay"
			></label>

			<ul class="menu bg-base-200 text-base-content min-h-full w-fit p-4">
				<li aria-current={page.url.pathname === "/" ? "page" : undefined}>
					<a href={resolve("/")}><House />Home</a>
				</li>

				<li aria-current={page.url.pathname === "/resume" ? "page" : undefined}>
					<a href={resolve("/resume")}><BriefcaseBusiness />Resume</a>
				</li>

				<li aria-current={page.url.pathname === "/books" ? "page" : undefined}>
					<a href={resolve("/books")}><BookBookmark />Books</a>
				</li>

				<li>
					<OutLink url="https://github.com/ananaso" navbar>
						<FolderGit />
						GitHub
						<ExternalLink class="text-info h-4 w-4" />
					</OutLink>
				</li>
				<li>
					<OutLink url="https://www.linkedin.com/in/davidsonalden/" navbar>
						<SquareUser />
						LinkedIn
						<ExternalLink class="text-info h-4 w-4" />
					</OutLink>
				</li>
				<li class="mt-auto">
					<OutLink url="https://jellyfin.adavidson.us" navbar>
						<Music />
						Jellyfin
						<ExternalLink class="text-info h-4 w-4" />
					</OutLink>
				</li>
			</ul>
		</div>
	</nav>
</header>

<style>
	a {
		color: var(--color-base-content);
	}

	a:hover {
		text-decoration: none;
	}

	li {
		font-size: larger;
	}
</style>
