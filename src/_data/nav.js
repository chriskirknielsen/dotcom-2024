// import metadata from './metadata.js';
import social from './social.js';

const rss = { path: '/rss.xml', label: 'RSS Feed' };
const navbar = [
	{ path: '/blog/', label: 'Blog' },
	{ path: '/about/', label: 'About' },
	{ path: '/designs/', label: 'Designs' },
	{ path: '/projects/', label: 'Projects' },
];
const socialFromEntry = Object.entries(social)
	.filter((s) => s[0] !== 'bluesky') // Don't care about Bluesky right now
	.map(([key, item]) => ({ path: item.url, label: item.label }));
const slashPages = [
	{ path: '/slashes/', label: '/slashes' },
	{ path: '/uses/', label: '/uses' },
	{ path: '/now/', label: '/now' },
	{ path: '/games/', label: '/games' },
	{ path: '/music/', label: '/music' },
];

export default {
	rss,
	navbar,
	slashPages,
	footerGroups: [
		[{ path: '/', label: 'Home' }],
		[...navbar],
		[...slashPages],
		[
			{ path: '/fonts/', label: 'Fonts' },
			{ path: '/colophon/', label: 'Colophon' },
			{ path: '/stats/', label: 'Stats' },
			{ path: '/blogroll/', label: 'Blogroll' },
			{ path: '/webring/', label: 'Webring' },
			{ path: '/search/', label: 'Search' },
		],
		[
			{ path: '/reviews/', label: 'Reviews' },
			{ path: '/games/library/', label: 'Gaming Library' },
			{ path: '/music/concerts/', label: 'Stubs' },
			{ path: '/archives/', label: 'Archives' },
		],
		[{ ...rss, label: 'RSS' }, ...socialFromEntry],
		[{ path: '/contact/', label: 'Contact' }],
	],
};
