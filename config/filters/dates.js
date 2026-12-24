import { DateTime, Interval } from 'luxon';
import metadata from '../../src/_data/metadata.js';

const dateFormat = (date, opts = {}) => {
	const format = opts.format || 'machine';
	const lang = opts.lang || metadata.lang;
	const dateObj = new Date(date);
	const utcDate = DateTime.fromJSDate(dateObj).toUTC();

	switch (format) {
		case 'obj': {
			return new Date(utcDate.toISO());
		}
		case 'rfc2822': {
			return utcDate.toRFC2822();
		}
		case 'rfc3339': {
			return utcDate.toISO({ precision: 'second' }); // No milliseconds in the RFC3339 spec
		}
		case 'iso': {
			return utcDate.toISO();
		}
		case 'year': {
			return utcDate.toFormat('yyyy');
		}
		case 'machine': {
			return utcDate.toFormat('yyyy-MM-dd');
		}
		case 'monthAndYear': {
			return utcDate.toFormat('LLLL yyyy');
		}
		case 'nice': {
			// In French, you usually say "1st" instead of "1" for the first of the month, but the rest of the days can be said as "13 October 1984", no ordinal needed
			if (lang === 'fr' && parseInt(utcDate.toFormat('d'), 10) === 1) {
				return `1er ${utcDate.toFormat('LLLL yyyy')}`;
			}
			return utcDate.setLocale(lang).toFormat('d LLLL yyyy');
		}
		case 'ms': {
			return utcDate.toMillis();
		}
	}
};

export default function (eleventyConfig, options = {}) {
	/** Formats a date into a preferred format. */
	eleventyConfig.addFilter('dateFormat', dateFormat);

	/** Formats a date and wraps it in a <time> element with the appropriate attribute. */
	eleventyConfig.addFilter('timeTag', (date, opts = {}) => {
		const attrs = {};
		const classes = [];
		if (opts.regular) {
			classes.push('fontWeight-regular');
		}
		if (opts.className) {
			classes.push(opts.className);
		}
		if (classes.length > 0) {
			attrs.class = classes.join(' ');
		}

		const isDuration = Boolean(opts.isDuration);
		let formatted = '';
		let dateTime = '';

		if (isDuration) {
			dateTime = `P${date.hasOwnProperty('d') ? `${date.d}D` : ''}T${['h', 'm', 's']
				.reduce((p, c) => {
					if (date.hasOwnProperty(c)) {
						return p.concat([`${date[c]}${c.toUpperCase()}`]);
					}
					return p;
				}, [])
				.join('')}`;
			formatted = ['d', 'h', 'm', 's']
				.reduce((p, c) => {
					if (date.hasOwnProperty(c)) {
						return p.concat([`${date[c]}${c}`]);
					}
					return p;
				}, [])
				.join(' ');
		} else {
			dateTime = dateFormat(date, { format: 'iso' });
			formatted = dateFormat(date, Object.assign({ format: 'nice' }, opts));
		}
		attrs.title = dateTime;

		const attrStr = Object.entries(attrs)
			.map(([name, value]) => ` ${name}="${value}"`)
			.join('');

		return `<time datetime="${dateTime}"${attrStr}>${formatted}</time>`;
	});

	eleventyConfig.addFilter('dateDiff', (date1, date2, unit = 'days') => {
		date1 = typeof date1 === 'string' ? DateTime.fromISO(date1) : DateTime.fromJSDate(date1);
		date2 = typeof date2 === 'string' ? DateTime.fromISO(date2) : DateTime.fromJSDate(date2);
		const diff = Interval.fromDateTimes(date1, date2);
		return diff.length(unit);
	});
}
