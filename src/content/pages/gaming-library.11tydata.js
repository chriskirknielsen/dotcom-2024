import 'dotenv/config';
import getPsnTrophyData from '../../../config/utils/psn-api.js';
import { quickGetPsnCommIdByTitle } from '../../../config/utils/psn-api.js';
import notionDatabaseQuery from '../../../config/utils/notion-db.js';
import { toCloudinary } from '../../../config/utils/image-transforms.js';

// To quickly grab a npCommunicationId for a game's trophy data via the ID in the PS Store (e.g. `PPSA01547_00`):
// quickGetPsnCommIdByTitle(`PPSA01547_00`); // GTA VI PAL
// quickGetPsnCommIdByTitle(`CUSA03041_00`); // RDR2 PS4 NTSC
// quickGetPsnCommIdByTitle(`PPSA01546_00`); // Call of the Sea
// quickGetPsnCommIdByTitle(`PPSA20396_00`); // AC Shadows
// quickGetPsnCommIdByTitle(`PPSA01768_00`); // Hitman WOA

const regions = {
	FR: 'France',
	AU: 'Australia',
	US: 'United States',
	CA: 'Canada',
	JP: 'Japan',
	UK: 'United Kingdom',
	EU: 'Europe',
};

const gameslibrary = await notionDatabaseQuery({
	databaseId: process.env.NOTION_DATABASE_ID_LUDOTHEQUE,
	label: 'gaming-library',
	propsToUse: ['Title', 'Sort Title', 'PSN ID', 'Edition', 'Platform', 'Region', 'DLC', 'Completed', 'Discs', 'Year', 'Parent item', 'Sub-item', 'Thumbnail', 'Boxart', 'Rating'],
	filter: {
		and: [
			{
				property: 'Platform',
				select: { is_not_empty: true },
			},
			{
				or: [
					// I have a lot of PC games I've never played so I'd rather just list the ones I've completed
					{
						property: 'Platform',
						select: {
							does_not_equal: 'PC',
						},
					},
					{
						property: 'Completed',
						checkbox: {
							equals: true,
						},
					},
				],
			},
			{
				property: 'Platform',
				select: { does_not_equal: 'GameBoy' },
			},
			{
				property: 'Platform',
				select: { does_not_equal: 'GameBoy Advance' },
			},
			{
				property: 'Loan/Sold',
				checkbox: { equals: false },
			},
			{
				property: 'Hidden',
				checkbox: { equals: false },
			},
		],
	},
	dataPostProcess: async (data) => {
		const psnTrophyData = await getPsnTrophyData().catch((err) => {
			const errorMessage = err.message
				.split(/\n/)
				.map((s) => s.trim())
				.join(' ')
				.trim();
			console.error(`\x1b[30m[11ty] \x1b[31mpsn-api error: ${errorMessage}\x1b[0m`);
			return []; // If the trophy information is not available, don't fail the build
		});

		const allPlatforms = new Set();
		const normalizedData = data
			.filter((entry) => {
				return entry.properties.Title.title.length > 0; // Remove Untitled entries
			})
			.map((entry) => {
				const props = entry.properties;

				const processedEntry = {
					id: entry.id,
					title: props.Title.title.pop().plain_text.replace(/'/, '’'),
					sortTitle: props['Sort Title'].rich_text.map((textBlock) => textBlock.plain_text).join(''),
					edition: props.Edition.rich_text.map((textBlock) => textBlock.plain_text).join(''),
					platform: props.Platform.select?.name,
					region: regions[props.Region.select?.name] || null,
					dlc: props.DLC.rich_text.map((textBlock) => textBlock.plain_text).join(''),
					discs: props.Discs.number || null,
					year: props.Year.number || null,
					rating: props.Rating.number || null,
					completed: props.Completed.checkbox || false,
					parentItem: props['Parent item'].relation || [],
					subItems: props['Sub-item'].relation || [],
					psnId: props['PSN ID'].rich_text
						.map((textBlock) => textBlock.plain_text)
						.join('')
						.trim(),
					boxart:
						props.Boxart.files.length > 0
							? {
									url:
										props.Boxart.files[0].type === 'external'
											? toCloudinary(props.Boxart.files[0].external.url, `c_fit,h_500/q_80/f_auto`)
											: props.Boxart.files[0].file.url,
									width: 375, // All games should use the IGDB image, which has a fixed size
									height: 500,
								}
							: null,
					trophyIcon:
						props.Thumbnail.files.length > 0
							? props.Thumbnail.files[0].type === 'external'
								? props.Thumbnail.files[0].external.url
								: props.Thumbnail.files[0].file.url
							: null,
				};

				allPlatforms.add(processedEntry.platform);

				const matchedPsnTrophyData = psnTrophyData.find((game) => game.npCommunicationId === processedEntry.psnId);
				if (matchedPsnTrophyData) {
					matchedPsnTrophyData._matched = true;
					processedEntry.trophyIcon = matchedPsnTrophyData.trophyTitleIconUrl;
					processedEntry.trophyProgress = matchedPsnTrophyData.progress;
					processedEntry.trophyEarned = matchedPsnTrophyData.earnedTrophies;
					processedEntry.trophyLastUpdate = matchedPsnTrophyData.lastUpdatedDateTime;
				}

				// If there's an icon, make sure it's resized appropriately
				if (processedEntry.trophyIcon) {
					processedEntry.trophyIcon = toCloudinary(processedEntry.trophyIcon, `c_fit,h_128/q_80/f_auto`);
				} else {
					delete processedEntry.trophyIcon;
				}

				return processedEntry;
			});

		// Using reduce to do map+filter in a single loop — very useful to be economical for this which takes… ~2.5ms on average :clown emoji:
		const filteredData = normalizedData.reduce((list, item) => {
			// If there are sub-items, let's find them in the list, grab their title + completion status, and use that as their value
			if (item.subItems.length > 0) {
				let totalCompletion = [];

				const processedSubItem = item.subItems
					.reduce((prev, curr) => {
						const matched = normalizedData.find((entry) => curr.id === entry.id);
						if (!matched) {
							return prev; // Hidden items will not be surfaced
						}

						totalCompletion.push(matched.completed);
						return prev.concat([
							{
								title: matched.title.replace(/'/, '’'),
								sortTitle: matched.sortTitle,
								completed: matched.completed,
								trophyProgress: matched.trophyProgress,
								trophyEarned: matched.trophyEarned,
							},
						]);
					}, [])
					.sort((a, b) => (a.sortTitle || a.title).localeCompare(b.sortTitle || b.title, 'en', { numeric: true }))
					.map((sub) => {
						delete sub.sortTitle; // We don't need this property once we've sorted the sub-items
						return sub;
					});
				item.subItems = processedSubItem;
				// If all items have the same checked value, we can use that as a parent-level completion indicator, or else use a null to indicate an indeterminate state
				item.completed = new Set(totalCompletion).size === 1 ? totalCompletion.at(0) : null;
			}

			// We only want to show top-level items, so we can reject sub-items if they have a non-empty parentItem value
			if (item.parentItem.length === 0) {
				list.push(item);
			}
			return list;
		}, []);

		// Provide a summed list of all trophy levels
		const totalTrophyData = {};
		for (const title of psnTrophyData) {
			const earnedTrophies = title.earnedTrophies; // Object that should look like `{ bronze: Number, silver: Number, gold: Number, platinum: Number }`
			for (const lvl in earnedTrophies) {
				totalTrophyData[lvl] = earnedTrophies[lvl] + (totalTrophyData[lvl] || 0); // Sum the existing amount (or 0 if undefined) with the counts from this title
			}
		}

		// Create an entry for PSN titles not part of the Notion data
		const unmatchedPsnTitles = psnTrophyData.reduce((p, c) => {
			if (c._matched || c.hiddenFlag || c.progress === 0) {
				return p; // Skip any already-matched item, hidden item, or title without any trophies
			}

			const title = c.trophyTitleName
				.replace(/(®|©|™|Trophies|Trophy Set)/gi, '') // Remove stupid symbols added just because of shareholders, and remove generic Trophy suffixes
				.trim()
				.replace(/'/, '’'); // Normalise apostrophes
			const platform = c.trophyTitlePlatform.split(',').at(-1); // If multiplatform, assume the last one is accurate…ish
			const processedEntry = {
				isTrophyEntryOnly: true,
				id: `psn_${c.npCommunicationId}`,
				title: title,
				sortTitle: title,
				edition: '',
				platform: platform === 'PSVITA' ? 'PSV' : platform,
				region: regions['EU'] || null, // Assume a trophy list is for an EU version of a game I "got" on PS+ way back when
				dlc: '',
				discs: null,
				year: null,
				rating: null,
				completed: false,
				parentItem: [],
				subItems: [],
				psnId: c.npCommunicationId,
				boxart: null,
				trophyIcon: toCloudinary(c.trophyTitleIconUrl, `c_fit,h_128/q_80/f_auto`),
				trophyProgress: c.progress,
				trophyEarned: c.earnedTrophies,
				trophyLastUpdate: c.lastUpdatedDateTime,
			};

			return [].concat(p, processedEntry);
		}, []);
		const consolidatedData = [].concat(filteredData, unmatchedPsnTitles);

		return {
			meta: { totalTrophyData, allPlatform: Array.from(allPlatforms) },
			data: consolidatedData,
		};
	},
});

export { gameslibrary };
