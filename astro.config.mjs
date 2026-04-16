// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
const repo =
	process.env.GITHUB_REPOSITORY?.split('/')?.[1] ??
	process.env.PUBLIC_REPO_NAME ??
	'';

const isProd = process.env.NODE_ENV === 'production';

/**
 * GitHub Pages:
 * - `site` points to the user/org pages origin
 * - `base` is the repository name for project pages (/{repo}/)
 *
 * This stays correct locally (base "/") and in CI.
 */
export default defineConfig({
	site: process.env.GITHUB_REPOSITORY_OWNER
		? `https://${process.env.GITHUB_REPOSITORY_OWNER}.github.io`
		: undefined,
	base: isProd && repo ? `/${repo}/` : '/',
	output: 'static',
});
