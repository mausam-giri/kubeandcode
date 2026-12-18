import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SERIES_LIST } from '../data/series';
import { CATEGORIES } from '../data/categories';

export const GET: APIRoute = async () => {
	const posts = await getCollection('posts');
	const siteUrl = 'https://mausamgiri.in';
	const baseUrl = '/blogs';

	const sortedPosts = [...posts].sort((a, b) => {
		const da = a.data.date ? new Date(a.data.date).getTime() : 0;
		const db = b.data.date ? new Date(b.data.date).getTime() : 0;
		return db - da;
	});

	const lines: string[] = [
		'# Mausam Giri — AWS, EKS & DevOps Runbooks',
		'',
		'> Console-first AWS, Amazon EKS, ECS, VPC Lattice, IAM, and DevOps engineering runbooks, architecture patterns, and production troubleshooting guides by Mausam Giri.',
		'',
		`Total guides: ${sortedPosts.length} | Series: ${SERIES_LIST.length} | Author: Mausam Giri (${siteUrl})`,
		'',
		'## Core Pages',
		'',
		`- [Home](${siteUrl}${baseUrl}/): Latest runbooks and domain hubs.`,
		`- [All Runbooks](${siteUrl}${baseUrl}/posts/): Chronological archive of all ${sortedPosts.length} guides grouped by year.`,
		`- [Curriculum Series](${siteUrl}${baseUrl}/series/): Structured multi-part learning paths.`,
		`- [About Mausam Giri](${siteUrl}${baseUrl}/about/): Author background and technical focus areas.`,
		`- [RSS Feed](${siteUrl}${baseUrl}/feed.xml): Full RSS 2.0 feed of published runbooks.`,
		`- [Sitemap](${siteUrl}${baseUrl}/sitemap.xml): XML sitemap of all indexed pages.`,
		'',
		'## Curriculum Series',
		'',
		...SERIES_LIST.map(
			(s) => `- [${s.title}](${siteUrl}${baseUrl}/series/${s.slug}/): ${s.metaDescription || s.description}`
		),
		'',
		'## Domain Hubs',
		'',
		...CATEGORIES.map(
			(c) => `- [${c.name}](${siteUrl}${baseUrl}/tags/${encodeURIComponent(c.tag)}/): ${c.description}`
		),
		'',
		'## Runbooks & Guides',
		'',
		...sortedPosts.map((post) => {
			const url = `${siteUrl}${baseUrl}/${post.id}/`;
			const date = post.data.date ? new Date(post.data.date).toISOString().slice(0, 10) : '';
			const desc = (post.data.description || post.data.title).replace(/\s+/g, ' ').trim();
			const tags = post.data.tags?.length ? ` [tags: ${post.data.tags.join(', ')}]` : '';
			const datePrefix = date ? `(${date}) ` : '';
			return `- [${post.data.title}](${url}): ${datePrefix}${desc}${tags}`;
		}),
		'',
	];

	return new Response(lines.join('\n'), {
		headers: {
			'Content-Type': 'text/plain; charset=utf-8',
			'Cache-Control': 'public, max-age=0, must-revalidate',
		},
	});
};
