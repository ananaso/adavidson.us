import adapter from "@sveltejs/adapter-static"
import { vitePreprocess } from "@sveltejs/vite-plugin-svelte"
import { sveltekit } from "@sveltejs/kit/vite"
import { defineConfig } from "vite"
import tailwindcss from "@tailwindcss/vite"

export default defineConfig({
	plugins: [
		tailwindcss(),
		sveltekit({
			// Consult https://kit.svelte.dev/docs/integrations#preprocessors
			// for more information about preprocessors
			preprocess: [vitePreprocess({})],

			// adapter-auto only supports some environments, see https://kit.svelte.dev/docs/adapter-auto for a list.
			// If your environment is not supported or you settled on a specific environment, switch out the adapter.
			// See https://kit.svelte.dev/docs/adapters for more information about adapters.
			adapter: adapter({
				// default options are shown. On some platforms
				// these options are set automatically — see below
				pages: "build",
				assets: "build",
				fallback: undefined,
				precompress: true,
				strict: true,
			}),

			prerender: {
				handleHttpError: ({ path, message }) => {
					// the resume is not in the repository: the server adds it (see deploy/README.md)
					if (path === "/resume_adavidson.pdf") return
					throw new Error(message)
				},
			},

			csp: {
				directives: { "script-src": ["self"] },
				// must be specified with either the `report-uri` or `report-to` directives, or both
				reportOnly: { "script-src": ["self"], "report-uri": ["/"] },
			},
		}),
	],
})
