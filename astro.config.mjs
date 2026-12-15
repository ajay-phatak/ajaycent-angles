// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';
import fs from 'node:fs';

// Archived pre-blog posts are noindexed (see src/pages/blog/[...slug].astro), so
// leave them out of the sitemap too. Same rule: published before the Welcome post.
const BLOG_DIR = './src/content/blog';
const pubDate = (file) =>
	new Date(
		fs.readFileSync(`${BLOG_DIR}/${file}`, 'utf8').match(/^pubDate:\s*['"]?([^'"\n]+)/m)[1],
	);
const blogFiles = fs.readdirSync(BLOG_DIR).filter((f) => /\.mdx?$/.test(f));
const launch = pubDate(blogFiles.find((f) => f.startsWith('welcome-to-ajaycent-angles.')));
const archivedPaths = new Set(
	blogFiles
		.filter((f) => pubDate(f) < launch)
		.map((f) => `/blog/${f.replace(/\.mdx?$/, '')}/`),
);

// https://astro.build/config
export default defineConfig({
	site: 'https://ajaycent.com',
	integrations: [
		mdx(),
		sitemap({ filter: (page) => !archivedPaths.has(new URL(page).pathname) }),
	],
	fonts: [
		{
			provider: fontProviders.local(),
			name: 'Atkinson',
			cssVariable: '--font-atkinson',
			fallbacks: ['sans-serif'],
			options: {
				variants: [
					{
						src: ['./src/assets/fonts/atkinson-regular.woff'],
						weight: 400,
						style: 'normal',
						display: 'swap',
					},
					{
						src: ['./src/assets/fonts/atkinson-bold.woff'],
						weight: 700,
						style: 'normal',
						display: 'swap',
					},
				],
			},
		},
	],
});
