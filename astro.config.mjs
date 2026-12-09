// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import expressiveCode from 'astro-expressive-code';

// https://astro.build/config
export default defineConfig({
	site: 'https://rockyj-blogs.web.app',
	integrations: [
		expressiveCode({
			themes: ['nord'],
			styleOverrides: {
				borderRadius: '0.625rem',
				codeFontFamily: "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
				codeFontSize: '0.9rem',
			},
		}),
		mdx(),
		sitemap(),
	],
	build: {
		format: 'file'
	}
});
