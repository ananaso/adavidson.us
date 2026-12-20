// since there's no dynamic data here, we can prerender
// it so that it gets served as a static asset in production
export const prerender = true

// the site needs no client-side JavaScript: pages are plain HTML and CSS, and navigation is ordinary page loads
export const csr = false
