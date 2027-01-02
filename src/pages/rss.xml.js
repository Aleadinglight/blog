import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE_TITLE, SITE_DESCRIPTION, SITE_ROOT } from '../consts';

export async function GET(context) {
	const posts = (await getCollection('posts')).sort(
		(a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
	);
	return rss({
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		site: new URL(SITE_ROOT, context.site),
		items: posts.map((post) => ({
			...post.data,
			link: `${SITE_ROOT}posts/${post.id}/`,
		})),
	});
}
