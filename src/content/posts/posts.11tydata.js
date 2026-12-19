export default {
	layout: 'post.vto',
	tags: ['_posts', '_og'],
	section: 'post',
	time: '00:00:00',
	eleventyComputed: {
		date: function (data) {
			let date = new Date(data.date);

			// Some cases will have undefined dates, not too sure what changed in 4.0.0-alpha.11
			if (isNaN(date.valueOf())) {
				// Extract the date manually from the original file (all should be either YYYY-MM-DD-slug.md or YYYY-MM-DD-slug/index.md)
				const extractedIsoDate = data.page.inputPath
					.split('/')
					.find((s) => s.includes(data.page.fileSlug))
					.slice(0, 'YYYY-MM-DD'.length);
				date = new Date(extractedIsoDate);
			}

			// If a time is provided, override the midnight time with it
			if (data.time) {
				const datetime = new Date(date.toISOString().replace('00:00:00', data.time)); // A little faster than individually replacing hours/minutes/seconds
				if (isNaN(datetime.valueOf()) === false) {
					return datetime;
				}
			}
			return date;
		},
		year: function (data) {
			return new Date(data.page.date || data.date).getFullYear();
		},
		permalink: function (data) {
			let baseSlug = data.slug; // By default, use the provided slug, if any (considered a hardcoded override, so no other logic should run if this exists)

			if (!baseSlug) {
				baseSlug = data.page.fileSlug; // Fall back to the computed file slug (date prefix is discarded)
				const postYMD = (data.date || data.page.date).toISOString().split('T').shift(); // Extract the Y-M-D date of the post

				// If the post slug is equal to the date, it's likely a containing folder without a Y-M-D-slug format, so we can use the title as a base string instead
				if (postYMD === data.page.fileSlug) {
					baseSlug = data.title; // This gets slugified, it's fine
				}
				if (!baseSlug) {
					baseSlug = postYMD; // Should not be used but is a good fallback to avoid crashing the build (if empty it attempts to use the same permalink as the /blog/ page)
				}
			}

			return `blog/${this.slugify(baseSlug)}/`; // Build the permalink by slugifying the final string used a slug, to ensure it is safe to use
		},
		customMetaImage: function (data) {
			if (data.permalink) {
				return this.toOgImage(data);
			}

			return this.toPath([data.assets.images, 'metaimage-blog.jpg']);
		},
		ogImageSummary: function (data) {
			const date = new Date(data.page.date || data.date);
			const time = data.time || '00:00:00'; // Defaults to midnight
			const datetime = new Date(date.toISOString().replace('00:00:00', time));
			if (isNaN(datetime.valueOf()) === false) {
				const formattedDate = this.dateFormat(datetime, { format: 'nice' });
				return `Posted ${formattedDate}`;
			}
			return null;
		},
	},
};
