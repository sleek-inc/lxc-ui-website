// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	// The production domain. Canonical links, og:url and the absolute share
	// image URL derive from it.
	site: 'https://lxc-ui.sleek-inc.app',
	// /os/docs/ has no page of its own; send it to the first LXC UI OS docs
	// page, as /docs/ opens on the first LXC UI one.
	redirects: {
		'/os/docs': '/os/docs/download/',
	},
});
