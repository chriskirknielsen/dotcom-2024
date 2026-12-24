const typeKeyLabelMap = {
	books: 'Book',
	shows: 'Show',
	movies: 'Movie',
	music: 'Music',
	games: 'Game',
};
const coverSizeMap = {
	books: { w: 530, h: 800 },
	shows: { w: 530, h: 800 },
	movies: { w: 530, h: 800 },
	music: { w: 500, h: 500 },
	games: { w: 600, h: 800 },
};

function getMediaType(data, returnType = 'key') {
	const stem = data.page.filePathStem;
	const slug = data.page.fileSlug;
	const sluglessStem = stem.replace(/\/$/, '').replace(`/${slug}`, '');
	const stemParts = sluglessStem.split('/').filter(Boolean);
	const parentFolder = stemParts.at(-1);
	const typeKey = parentFolder || 'other';
	if (returnType === 'label') {
		return typeKeyLabelMap[typeKey];
	}
	return typeKey;
}

export default {
	layout: 'review.vto',
	tags: ['_reviews', '_og'],
	section: 'review',
	eleventyComputed: {
		mediaType: function (data) {
			return getMediaType(data);
		},
		mediaLabel: function (data) {
			return getMediaType(data, 'label');
		},
		coverSize: function (data) {
			return coverSizeMap[getMediaType(data)] || { w: 500, h: 500 };
		},
		permalink: function (data) {
			const fileSlug = data.page.fileSlug;
			const mediaType = data.mediaType || getMediaType(data);
			return `reviews/${mediaType}/${this.slugify(fileSlug)}-${data.release}/`; // Build the permalink by slugifying the final string used a slug, to ensure it is safe to use
		},
		customMetaImage: function (data) {
			if (data.permalink) {
				return this.toOgImage(data);
			}

			return this.toPath([assetsPath.images, data.ogImageBackup || 'metaimage.jpg']);
		},
		ogBackground: function (data) {
			// console.log()
			return data.cover;
		},
		ogImageExtraText: function (data) {
			return `${getMediaType(data, 'label')} Review`;
		},
		ogImageSummary: function (data) {
			const date = new Date(data.page.date || data.date);
			const datetime = new Date(date.toISOString());
			if (isNaN(datetime.valueOf()) === false) {
				const formattedDate = this.dateFormat(datetime, { format: 'nice' });
				return `Posted ${formattedDate}`;
			}
			return null;
		},
	},
};
