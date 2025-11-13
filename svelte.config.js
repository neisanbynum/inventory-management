import adapter from '@sveltejs/adapter-auto';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	// Consult https://svelte.dev/docs/kit/integrations
	// for more information about preprocessors
	preprocess: vitePreprocess(),
	experimental: {
		async: true
	},

	kit: {
		// adapter-auto only supports some environments, see https://svelte.dev/docs/kit/adapter-auto for a list.
		// If your environment is not supported, or you settled on a specific environment, switch out the adapter.
		// See https://svelte.dev/docs/kit/adapters for more information about adapters.
		experimental: {
			remoteFunctions: true
		},
		adapter: adapter(),
		alias: {
			$component: 'src/lib/components',
			$context: 'src/lib/context',
			$db: '/src/lib/server/neisandb',
			$remote: '/src/lib/remote',
			$schema: '/src/lib/schema',
			$utils: '/src/lib/utils'
		}
	}
};

export default config;
