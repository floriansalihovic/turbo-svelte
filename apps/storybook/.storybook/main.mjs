import { defineMain } from '@storybook/svelte-vite/node';

import { dirname } from 'path';

import { fileURLToPath } from 'url';

/**
 * This function is used to resolve the absolute path of a package.
 * It is needed in projects that are set up within a monorepo.
 */
/** @param {string} value */
function getAbsolutePath(value) {
	return dirname(fileURLToPath(import.meta.resolve(`${value}/package.json`)));
}
export default defineMain({
	stories: ['../stories/**/*.mdx', '../stories/**/*.stories.svelte'],
	addons: [
		getAbsolutePath('@chromatic-com/storybook'),
		getAbsolutePath('@storybook/addon-vitest'),
		getAbsolutePath('@storybook/addon-a11y'),
		getAbsolutePath('@storybook/addon-docs')
	],
	framework: getAbsolutePath('@storybook/svelte-vite'),
	// Storybook's dev server replaces config.server, so ignore build output via viteFinal.
	viteFinal: async (config) => {
		const ignored = config.server?.watch?.ignored;
		return {
			...config,
			server: {
				...config.server,
				watch: {
					...config.server?.watch,
					ignored: [
						...(Array.isArray(ignored) ? ignored : ignored ? [ignored] : []),
						'**/storybook-static/**'
					]
				}
			}
		};
	}
});
