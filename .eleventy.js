//* Imports
import assets from './src/_data/assets.js';

import assetCompiler from './config/before/asset-compiler.js';

import stringFilters from './config/filters/strings.js';
import numberFilters from './config/filters/numbers.js';
import arrayFilters from './config/filters/arrays.js';
import objectFilters from './config/filters/objects.js';
import dateFilters from './config/filters/dates.js';
import urlFilters from './config/filters/urls.js';
import { default as minifierFilters, cachedJsmin, cachedCssmin } from './config/filters/minifiers.js';

import callout from './config/shortcodes/callout.js';
import codeview from './config/shortcodes/codeview.js';
import embed from './config/shortcodes/embed.js';
import expander from './config/shortcodes/expander.js';
import renderInclude from './config/shortcodes/render-include.js';
import mediaGallery from './config/shortcodes/media-gallery.js';

import markdownLibrary from './config/libraries/markdown.js';

import pageAssetsPlugin from './config/transforms/page-assets.js';
import htmlTransforms from './config/transforms/html.js';

import markdownIt from 'markdown-it';
import { RenderPlugin, BundlePlugin } from '@11ty/eleventy';
import { default as pluginRss, getNewestCollectionItemDate, convertHtmlToAbsoluteUrls } from '@11ty/eleventy-plugin-rss';
import pluginSyntaxHighlight from '@11ty/eleventy-plugin-syntaxhighlight';
import { VentoPlugin } from 'eleventy-plugin-vento';
import EleventyPluginRobotsTxt from 'eleventy-plugin-robotstxt';

//* Constants
const rootDir = 'src'; // Root folder
const outputDir = '_site'; // Build destination folder
const includesDir = '_includes'; // Includes folder
const partsDir = `${includesDir}/parts`; // Layout parts folder
const layoutsDir = `${includesDir}/layouts`; // Layouts folder
const assetsDir = `_assets`; // Assets folder
const BUILD_CONTEXT = ['serve', 'watch'].includes(process.env.ELEVENTY_RUN_MODE) ? 'DEV' : 'LIVE';
const purgeCssList = {
	_global: { safe: ['translated-rtl', 'popovertarget', 'popover'], block: [] },
	games: { safe: ['data-storage'], block: [] },
};

/** @param {import('@11ty/eleventy/UserConfig').default} eleventyConfig */
export default async function (eleventyConfig) {
	//* Global data
	eleventyConfig.addGlobalData('buildContext', BUILD_CONTEXT);

	//* Markdown library override to use across all MD operations
	const mditInstance = new markdownIt();
	eleventyConfig.setLibrary('md', mditInstance);

	//* Plugins
	eleventyConfig.addPlugin(RenderPlugin, { accessGlobalData: true });
	eleventyConfig.addPlugin(BundlePlugin, {
		toFileDirectory: 'assets',
		transforms: [
			async function (content) {
				// Don't cache empty buckets
				if ((content || '').trim().length === 0) {
					return content;
				}
				switch (this.type) {
					case 'js': {
						return cachedJsmin(content, `BUCKET:${String(this.buckets)}`);
					}
					case 'css': {
						return cachedCssmin(content, `BUCKET:${String(this.buckets)}`);
					}
					default: {
						return content;
					}
				}
			},
		],
	});
	eleventyConfig.addPlugin(stringFilters);
	eleventyConfig.addPlugin(numberFilters);
	eleventyConfig.addPlugin(arrayFilters);
	eleventyConfig.addPlugin(objectFilters);
	eleventyConfig.addPlugin(dateFilters);
	eleventyConfig.addPlugin(urlFilters);
	eleventyConfig.addPlugin(minifierFilters, { useCache: true });
	eleventyConfig.addPlugin(pluginSyntaxHighlight, {
		languages: ['md', 'html', 'njk', 'vto', 'css', 'js', 'scss', 'text', 'php', 'json'],
		preAttributes: {
			tabindex: 0,
			class: (context) => `${context.language ? 'language-' + context.language : ''} codeblock-pre`.trim(),
			translate: 'no',
		},
		init: function ({ Prism }) {
			// Avoids re-running some logic for each save/rebuild
			if (Prism.hasOwnProperty('__CUSTOM_OVERRIDES_ARE_PREPARED__') === false) {
				Prism.__CUSTOM_OVERRIDES_ARE_PREPARED__ = false;
			}

			Prism.languages.njk = Object.assign({}, Prism.languages.django);
			Prism.languages.vto = Object.assign({}, Prism.languages.django, {
				comment: /^\{\{#[\s\S]*?#\}\}$/,
				tag: {
					pattern: /(^\{\{[>+-]?\s*)(?!async|await|echo|else|export|for|from|function|if|import|in|of|set|typeof|while)\b/,
					lookbehind: true,
					alias: 'variable',
				},
				delimiter: {
					pattern: /^\{\{[>+-]?|[+-]?\}\}$/,
					alias: 'punctuation',
				},
				// filter: {
				// 	pattern: /(?<=\|>\s*)(\w+)/,
				// 	alias: 'function',
				// },
				punctuation: /(?:\|>|[{}[\](),.:;])/, // The usual plus |>
				keyword: /\b(?:async|await|echo|else|export|for|from|function|if|import|in|of|set|typeof|while)\b/,
				// operator: /--|\+\+|\*\*=?|=>|&&=?|\|\|=?|[!=]==|<<=?|>>>?=?|[-+*/%&|^!=<>]=?|\.{3}|\?\?=?|\?\.?|[~:]/, // JS operators
				operator: /--|\+\+|\*\*=?|=>|&&=?|\|\|=?|[!=]==|<<=?|>>>?=?|(?:((?!|)>)|((?<!\|)>)|([-+*/%&^!=<]))=?|\.{3}|\?\?=?|\?\.?|[~:]/, // JS operators, sans |> matching
				boolean: /false|true/,
			}); // Close enough?

			let patternForNunjucks = /\{\{[\s\S]*?\}\}|\{%[\s\S]*?%\}|\{#[\s\S]*?#\}/g;
			let patternForVento = /\{\{>?[\s\S]*?\}\}|\{\{#[\s\S]*?#\}\}/g;
			let markupTemplating = Prism.languages['markup-templating'];

			if (!Prism.__CUSTOM_OVERRIDES_ARE_PREPARED__) {
				Prism.__CUSTOM_OVERRIDES_ARE_PREPARED__ = true;
				Prism.hooks.add('before-tokenize', function (env) {
					markupTemplating.buildPlaceholders(env, 'njk', patternForNunjucks);
				});
				Prism.hooks.add('after-tokenize', function (env) {
					markupTemplating.tokenizePlaceholders(env, 'njk');
				});

				Prism.hooks.add('before-tokenize', function (env) {
					markupTemplating.buildPlaceholders(env, 'vto', patternForVento);
				});
				Prism.hooks.add('after-tokenize', function (env) {
					markupTemplating.tokenizePlaceholders(env, 'vto');
				});
			}
		},
	});

	eleventyConfig.addPlugin(markdownLibrary, {
		markdownEngine: mditInstance,
		attrsLeftDelimiter: '{$',
		attrsRightDelimiter: '$}',
		attrsAllowedAttributes: ['id'],
		anchorClass: 'heading-anchor',
		outerCustomElement: 'code-wrap',
		outerCustomElementAttrs: {
			class: 'codeblock',
			'copy-label': '📋 Copy',
			'copy-class': 'button',
			'copy-done-label': 'Copied!',
			'actionwrap-class': 'codewrap-action cellstack cellstack--center',
		},
		codeWrapTag: 'figure',
		codeWrapToolbar: true,
		hasCopyButton: false,
		inlineCopyHandler: false,
		codeToolbarTag: 'figcaption',
		codeToolbarClass: 'codeblock-toolbar',
		codeToolbarLabel: (tokens, idx, options, env, self) => {
			const token = tokens[idx];

			// If a filename was added via metadata
			if (token?.meta?.filename) {
				token._filename = token.meta.filename; // Create a private property
			}

			let toolbarLabel = '';
			let toolbarIcon = '';
			let syntaxType = token.info;
			let toolbarIconRef = '';
			toolbarLabel = syntaxType.toUpperCase();
			switch (syntaxType) {
				case 'js': {
					toolbarLabel = 'JavaScript';
					toolbarIconRef = 'js';
					break;
				}
				case 'json': {
					toolbarLabel = 'JSON';
					toolbarIconRef = 'json';
					break;
				}
				case 'njk': {
					toolbarLabel = 'Nunjucks';
					toolbarIconRef = 'nunjucks';
					break;
				}
				case 'vto': {
					toolbarLabel = 'Vento';
					toolbarIconRef = 'vento';
					break;
				}
				case 'html': {
					toolbarIconRef = 'html';
					break;
				}
				case 'css': {
					toolbarIconRef = 'css';
					break;
				}
				case 'php': {
					toolbarIconRef = 'php';
					break;
				}
				case 'sass':
				case 'scss': {
					toolbarIconRef = 'sass';
					break;
				}
				case 'markdown':
				case 'md': {
					toolbarLabel = 'Markdown';
					toolbarIconRef = 'markdown';
					break;
				}
				case 'text':
				case '':
				default: {
					toolbarLabel = token?._filename || '';
					toolbarIconRef = 'code';
				}
			}

			if (toolbarIconRef) {
				toolbarIcon = eleventyConfig.getShortcode('svg')(`${toolbarIconRef}-icon`, {
					class: 'inline-icon inline-icon--center',
					title: token?._filename ? toolbarLabel : null,
				});
			}

			// If a filename was provided, use that as a label instead
			if (token?._filename) {
				// If it's a file without an extension, add it at the end
				toolbarLabel = token._filename.includes('.') ? token._filename : token._filename + '.' + syntaxType;
			}

			// If no type or filename was given, add a visually hidden label
			if (!toolbarLabel) {
				toolbarLabel = `<span class="visually-hidden">Code block</span>`;
			}

			return `<span class="codeblock-toolbar-label">${[toolbarIcon, toolbarLabel].join(' ').trim()}</span>`;
		},
	});
	eleventyConfig.addPlugin(pluginRss);
	eleventyConfig.addPlugin(assetCompiler, { fontsDir: '/assets/fonts' });
	eleventyConfig.addPlugin(mediaGallery, { galleryClasses: ['image-gallery'] });
	eleventyConfig.addPlugin(callout, { markdownEngine: mditInstance });
	eleventyConfig.addPlugin(embed, { markdownEngine: mditInstance });
	eleventyConfig.addPlugin(codeview);
	eleventyConfig.addPlugin(expander);
	eleventyConfig.addPlugin(EleventyPluginRobotsTxt, {
		rules: new Map([['*', [{ disallow: '*/og.html$' }]]]),
		shouldBlockAIRobots: 'true',
	});

	//* Collections
	eleventyConfig.addCollection('_posts.en', (collectionApi) => collectionApi.getFilteredByTag('_posts').filter((item) => ['en', undefined].includes(item.data.lang)));
	eleventyConfig.addCollection('_posts.fr', (collectionApi) => collectionApi.getFilteredByTag('_posts').filter((item) => item.data.lang === 'fr'));
	eleventyConfig.addCollection('_posts.featured', (collectionApi) => collectionApi.getFilteredByTag('_posts').filter((item) => item.data.featured));
	eleventyConfig.addCollection('_posts.not_featured', (collectionApi) => collectionApi.getFilteredByTag('_posts').filter((item) => !item.data.featured));

	//* Filters
	eleventyConfig.addPlugin(renderInclude, {
		svgAssetFolder: `./${rootDir}/${includesDir}/assets/svg`,
		componentsFolder: `./${rootDir}/${includesDir}/components`,
		isSvgCached: true, //BUILD_CONTEXT === 'LIVE', // While serving locally, set to `false` if editing SVG assets so the cache doesn't persist across builds
	});
	eleventyConfig.addFilter('htmlToAbsoluteUrls', convertHtmlToAbsoluteUrls);
	eleventyConfig.addFilter('getNewestCollectionItemDate', getNewestCollectionItemDate);

	//* Pre-processing
	eleventyConfig.addPreprocessor('reviewSpoilers', 'md', (data, content) => {
		// Only process reviews
		if (Array.isArray(data.tags) === false || data.tags.includes('_reviews') === false) {
			return;
		}

		// Skip reviews without spoilers
		if (content.includes('# Spoilers') === false) {
			return;
		}

		// Find all spoiler blocks in the post (title+double bar fenced, such that `## Spoilers (comment here)\n||My spoilery text, with potential line breaks||`)
		const spoilerBlocks = Array.from(content.matchAll(/(?:\#{1,}) ?(Spoilers(?:.*))(?:\r|\n|\r\n)(?:\|\|)((?:[^#]|\r|\n|\r\n)+)(?:\|\|)/gi));

		// Replace each original match (index 0) with an expander block labelled with the heading (index 1), and the secret contents (index 2)
		spoilerBlocks.forEach((b) => {
			//? The splicing-in of (reversed) blocks was actually ~20% slower than a plain .replace(),
			//? but with just 3 runs on 3 reviews, the data pool is not very representative, so I am leaving this
			//? to revisit in the future (just remember to reverse the array so the indices remain accurate!)
			// const blockLength = b[0].length;
			// const blockIndex = b.index;
			// const contentBefore = content.slice(0,blockIndex);
			// const contentAfter =  content.slice(blockIndex + blockLength);
			// const contentWithReplaced = `${contentBefore}\n{{ expander "${b[1].replaceAll('"', '\"')}" }}${b[2]}{{ /expander }}\n${contentAfter}`;
			// content = contentWithReplaced
			content = content.replace(b[0], `{{ expander "${b[1].replaceAll('"', '\"')}" }}\n${b[2].trim()}\n{{ /expander }}`);
		});

		return content;
	});

	//* Post-processing
	eleventyConfig.addPlugin(pageAssetsPlugin, {
		mode: 'directory',
		postsMatching: [
			`${rootDir}/content/pages/**/index.{vto,njk,md}`, // Regular pages
			`${rootDir}/content/posts/**/index.{vto,njk,md}`, // Regular posts
			`${rootDir}/content/projects/**/index.{vto,njk,md}`, // Projects
			`${rootDir}/content/fonts/*/*.{vto,njk}`, // Fonts
		],
		assetsMatching: '*.jpg|*.png|*.gif|*.avif|*.mp4|*.otf|*.woff|*.woff2|*.zip', // Images, videos, fonts, and archives
		silent: true,
	});
	eleventyConfig.addPlugin(htmlTransforms, {
		css: {
			placeholder: assets.inlineCssPlaceholder,
			pathToCss: [`./${rootDir}/${includesDir}/assets/css/style.css`],
			dynamicAttributes: ['data-theme', 'aria-pressed', 'href'],
			keyframes: true,
			variables: false,
			safelist: purgeCssList._global.safe,
			blocklist: purgeCssList._global.block,
			getPageList: function (outputPath) {
				if (outputPath === `./${outputDir}/index.html`) {
					return purgeCssList.home;
				} else if (outputPath === `./${outputDir}/about/index.html`) {
					return purgeCssList.about;
				} else if (outputPath === `./${outputDir}/games/library/index.html`) {
					return purgeCssList.games;
				}
			},
			getIsSkippedPurgeCss: function (outputPath) {
				return outputPath === `./${outputDir}/og/index.html`; // Don't purge the CSS on OG page, it is dynamic
			},
			getIsBeautifiedHtml: function (outputPath) {
				return outputPath !== `./${outputDir}/og/index.html`; // Don't beautify OG page, this isn't even supposed to be viewed by a human
			},
		},
	});

	//* Vento templating (needs to be added last)
	eleventyConfig.addPlugin(VentoPlugin, { autotrim: false });

	//* Passthroughs
	eleventyConfig.addPassthroughCopy({
		[`${rootDir}/_includes/assets/css/`]: '/assets/css/',
		[`${rootDir}/_assets/fonts/`]: '/assets/fonts/',
		[`${rootDir}/_assets/vid/`]: '/assets/vid/',
		[`${rootDir}/_assets/audio/`]: '/assets/audio/',
		// [`${rootDir}/_includes/assets/svg/footer-deco-*.svg`]: '/assets/svg/',
		[`${rootDir}/ai.txt`]: '/ai.txt',
	});

	// All image assets except the favicon-related ones (handled below)
	eleventyConfig.addPassthroughCopy(
		{ [`${rootDir}/_assets/img/`]: '/assets/img/' },
		{
			filter: (filename) => {
				const isIconFile = filename.includes('-DEV.') || ['icon.svg', 'apple-touch-icon.png'].includes(filename);
				return !isIconFile;
			},
		}
	);

	// Favicon files which change based on the build environment
	const getEnvVersion = (filename) => `${filename}${BUILD_CONTEXT === 'DEV' ? '-DEV' : ''}`;
	eleventyConfig.addPassthroughCopy({
		[`${rootDir}/_assets/img/${getEnvVersion('icon')}.svg`]: '/assets/img/icon.svg',
		[`${rootDir}/_assets/img/${getEnvVersion('apple-touch-icon')}.png`]: '/assets/img/apple-touch-icon.png',
		[`${rootDir}/_includes/assets/svg/no-ai.svg`]: '/assets/img/no-ai.svg', // Linked from its use in the footer for easy sharing
		[`${rootDir}/${getEnvVersion('favicon')}.ico`]: '/favicon.ico',
	});

	//* Options for development
	eleventyConfig.addWatchTarget(`./${rootDir}/${assetsDir}/css/**/*.css`);
	eleventyConfig.addWatchTarget(`./${rootDir}/${assetsDir}/js/**/*.js`);

	// The following resources are built in the `before` step, so we must not watch them, lest we want to trigger an infinite build loop…
	eleventyConfig.watchIgnores.add(`./${rootDir}/${assetsDir}/css/global/_tokens.css`);
	eleventyConfig.watchIgnores.add(`./${rootDir}/${assetsDir}/css/font-face.css`);
	eleventyConfig.watchIgnores.add(`./${rootDir}/${includesDir}/assets/css/**/*`);
	eleventyConfig.watchIgnores.add(`./${rootDir}/${includesDir}/assets/js/**/*`);

	// … however those are now also ignored by Vento's cache busting mechanism, so we re-add them to the list of changes when the source file updates (Assuming this beforeWatch runs before the one in the Vento plugin!)
	eleventyConfig.on('eleventy.beforeWatch', function (changedFiles) {
		for (let file of changedFiles) {
			const isAsset = file.includes(`${rootDir}/_assets/`);
			const isCssOrJs = ['css', 'js'].includes(file.split('.').at(-1));
			if (isAsset && isCssOrJs) {
				changedFiles.push(file.replace(`_assets/`, `${includesDir}/assets/`));
			}
		}
	});

	eleventyConfig.setServerOptions({
		domDiff: false, // Due to runtime JS (mainly themes), it is preferable to get a fresh copy of the DOM
	});

	return {
		pathPrefix: '/',
		templateFormats: ['md', 'vto', 'njk', '11ty.js'],
		markdownTemplateEngine: 'vto',
		htmlTemplateEngine: 'vto',
		passthroughFileCopy: true,
		dir: {
			input: rootDir,
			output: outputDir,
			includes: includesDir,
			layouts: layoutsDir,
		},
	};
}
