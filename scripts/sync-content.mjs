import { mkdir, readdir, readFile, rm, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import {
	extractBlogMetadata,
	GENERATED_NOTICE,
	renderBlogIndex,
	renderBlogPage,
} from './content-sync-lib.mjs';

const repoRoot = process.cwd();
const blogSourceDir =
	process.env.OBSIDIAN_PUBLIC_DIR ?? '/home/mb/Documents/ObsidianVault/Public';
const blogOutputDir = path.join(repoRoot, 'app/blog');
const blogIndexPath = path.join(repoRoot, 'app/blog-index.ts');

async function readBlogPosts() {
	const entries = await readdir(blogSourceDir, { withFileTypes: true });
	const files = entries
		.filter((entry) => entry.isFile() && /\.(md|mdx)$/i.test(entry.name))
		.map((entry) => entry.name)
		.sort((a, b) => a.localeCompare(b));

	const posts = [];
	for (const filename of files) {
		const sourcePath = path.join(blogSourceDir, filename);
		const [content, fileStat] = await Promise.all([
			readFile(sourcePath, 'utf8'),
			stat(sourcePath),
		]);
		posts.push(extractBlogMetadata({ filename, content, mtime: fileStat.mtime }));
	}

	return posts.sort((a, b) => b.date.localeCompare(a.date));
}

async function removeGeneratedBlogPosts() {
	const entries = await readdir(blogOutputDir, { withFileTypes: true });

	for (const entry of entries) {
		if (!entry.isDirectory()) {
			continue;
		}

		const pagePath = path.join(blogOutputDir, entry.name, 'page.mdx');
		let content = '';
		try {
			content = await readFile(pagePath, 'utf8');
		} catch {
			continue;
		}

		if (content.includes(GENERATED_NOTICE)) {
			await rm(path.join(blogOutputDir, entry.name), { recursive: true, force: true });
		}
	}
}

async function writeBlogPosts(posts) {
	await removeGeneratedBlogPosts();

	for (const post of posts) {
		const outputDir = path.join(blogOutputDir, post.slug);
		await mkdir(outputDir, { recursive: true });
		await writeFile(
			path.join(outputDir, 'page.mdx'),
			'{/* ' + GENERATED_NOTICE + ' */}\n\n' + renderBlogPage(post),
		);
	}
}

async function main() {
	const posts = await readBlogPosts();

	await writeBlogPosts(posts);
	await writeFile(blogIndexPath, renderBlogIndex(posts));

	console.log('Synced ' + posts.length + ' blog post(s) from ' + blogSourceDir);
}

main().catch((error) => {
	console.error(error);
	process.exitCode = 1;
});