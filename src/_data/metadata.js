import social from './social.js';

const now = new Date().valueOf();
const cssNakedDayStart = new Date(`${new Date().getFullYear()}-04-09 00:00:00 UTC+14:00`).valueOf(); // April 9–10
const cssNakedDayEnd = new Date(`${new Date().getFullYear()}-04-10 00:00:00 UTC-12:00`).valueOf();
const jsNakedDayStart = new Date(`${new Date().getFullYear()}-04-24 00:00:00 UTC+14:00`).valueOf(); // April 24–25
const jsNakedDayEnd = new Date(`${new Date().getFullYear()}-04-25 00:00:00 UTC-12:00`).valueOf();
const isCssNakedDay = now >= cssNakedDayStart && now < cssNakedDayEnd;
const isJsNakedDay = now >= jsNakedDayStart && now < jsNakedDayEnd;

export default {
	title: 'chriskirknielsen',
	description: 'A creative developer',
	url: 'https://chriskirknielsen.com',
	repo: 'https://github.com/chriskirknielsen/dotcom-2024',
	author: {
		name: 'Christopher Kirk-Nielsen',
		shortname: 'Chris',
		email: 'chriskirknielsen+dot-com@gmail.com',
		mastodon: social.mastodon.url,
		// bluesky: social.bluesky.url,
	},
	copyrightStart: 1992,
	currentYear: new Date().getFullYear(),
	lang: 'en',
	merch: {
		RedBubble: 'https://www.redbubble.com/people/ckirknielsen/shop',
		TeePublic: 'https://www.teepublic.com/user/chriskirknielsen/',
		CottonBureau: 'https://cottonbureau.com/people/christopher-kirk-nielsen',
	},
	support: {
		kofi: 'https://ko-fi.com/chriskirknielsen',
		buymeacoffee: 'https://buymeacoffee.com/chriskirknielsen',
	},
	nakedCss: isCssNakedDay,
	nakedJs: isJsNakedDay,
};
