import { __ } from '@wordpress/i18n';

import { gutenbergTabIcon } from './icons';

// Bundled with the plugin, so the dashboard loads no image from another server
import logo from '../images/icon.png';
import thumbnail from '../images/thumbnail.png';

const slug = 'content-slider-block';

export const dashboardInfo = (info) => {
	const { version, startUrl, adminUrl = '', licenseActiveNonce, currentUser = null, deleteDataOnUninstall = false, uninstallNonce = '', googleFonts = false, googleFontsNonce = '' } = info;

	return {
		name: `Content Slider Block`,
		displayName: `Content Slider Block - ${__('Slide Through Text or Media Content', 'content-slider-block')}`,
		description: __('Professionally showcase your carousel slider with the Content Slider Block plugin. This plugin adds a new block in the Block Editor by which you can create a professional-looking content slider!', 'content-slider-block'),
		slug,
		version,
		adminUrl,
		currentUser,
		displayOurPlugins: true,
		media: {
			logo,
			thumbnail,
			video: '',
			isYoutube: true
		},
		pages: {
			org: `https://wordpress.org/plugins/${slug}/`,
			// landing: `https://bplugins.com/products/${slug}/`,
			docs: `https://bplugins.com/docs/${slug}/`,
			pricing: `https://bplugins.com/products/${slug}/pricing/`,
		},
		freemius: {
			product_id: 14795,
			plan_id: 24643,
			public_key: 'pk_9c4ec15b2a1340392c3932bd66c9e'
		},
		licenseActiveNonce,
		startButton: {
			label: __('Start Now', 'content-slider-block'),
			url: startUrl
		},
		// Settings page: the saved values and the nonces of their AJAX saves
		deleteDataOnUninstall,
		uninstallNonce,
		googleFonts,
		googleFontsNonce
	}
}

export const welcomeInfo = (adminUrl) => ({
	keywords: [__('Slider', 'content-slider-block'), __('Layout', 'content-slider-block'), __('Effects', 'content-slider-block'), __('Autoplay', 'content-slider-block')],
	keywordsLabel: __('Features', 'content-slider-block'),
	gettingStarted: {
		tabs: [
			{
				key: 'gutenberg',
				label: 'Gutenberg',
				icon: gutenbergTabIcon,
				steps: [
					{
						num: 1,
						title: __('Add the Content Slider Block', 'content-slider-block'),
						body: __('Open the block editor on any page or post. Click the <strong>+</strong> icon in the top-left corner or type <strong>/Content Slider</strong> to find and insert the Content Slider block.', 'content-slider-block'),
						link: { url: `${adminUrl}post-new.php?post_type=page`, label: __('Open Editor', 'content-slider-block') }
					},
					{
						num: 2,
						title: __('Add Slides & Content', 'content-slider-block'),
						body: __('Click the <strong>Add New Slide</strong> button inside the block to add slides. Customize each slide\'s background (image or color), title, description, and button settings.', 'content-slider-block')
					},
					{
						num: 3,
						title: __('Configure Slider & Publish', 'content-slider-block'),
						body: __('Select the parent block to configure layout settings in the sidebar: adjust slider height, transition effects, navigation/pagination, speed, and autoplay. Publish when ready.', 'content-slider-block')
					}
				]
			}
		]
	},
	changelogs: [
		{
			version: '3.3.0 - 14 Dec 2026',
			type: 'update',
			list: [
				'<strong>New:</strong> Settings page (Tools > Content Slider > Settings) with Load Google Fonts and Delete data on uninstall.',
				'<strong>Privacy:</strong> Google Fonts are off by default; nothing loads from Google until an administrator turns them on.',
				'<strong>Privacy:</strong> Pricing, Feature Comparison and the dashboard images are bundled with the plugin; the dashboard no longer contacts bplugins.com or WordPress.org.',
				'<strong>Security:</strong> The create-page shortcut checks the user\'s permissions, and admin links and scripts are escaped.',
				'<strong>Improvement:</strong> All settings are stored in one option, csbOptions; older options move into it automatically.',
				'<strong>Improvement:</strong> The free plugin stays idle, without a notice, while Pro is active, and never deactivates either plugin.',
				'<strong>Fix:</strong> Activating Content Slider Block Pro never deactivates the free plugin, even when another plugin loads the full Freemius SDK.',
				'<strong>Fix:</strong> Deleting the plugin removes its settings only when Delete data on uninstall is on.',
				'<strong>Fix:</strong> The block\'s stylesheet no longer sets a global body style on the front end.',
				'<strong>Fix:</strong> Asset versions no longer change on every page load when WP_DEBUG is on.',
				'<strong>Fix:</strong> The usage-tracking opt-in text uses the plugin\'s text domain, and the plugin header licence matches the readme.',
				'<strong>Security:</strong> Swiper 14.5.0 replaces Swiper 11, which has a critical prototype-pollution advisory (CVE-2026-27212); navigation arrows are now SVG icons.',
				'<strong>Update:</strong> Tested up to WordPress 7.2.',
				'<strong>Removed:</strong> Pro transition effects (Creative, Cube, Coverflow, Flip, Cards) are no longer in the free plugin; sliders saved with one fall back to Slide.',
				'<strong>Removed:</strong> Unused Pro control styles and the Pro-only admin script.',
				'<strong>Removed:</strong> The Black Friday sale page, dashboard banner and Plugins-screen sale link.',
				'<strong>Readme:</strong> External services lists every service the plugin can contact, and Source Code explains how to build the plugin.',
				'<strong>Fix:</strong> Slider arrows and pagination keep their styles in older browsers; Swiper\'s nested CSS is flattened at build time.',
				'<strong>Fix:</strong> The plugin\'s styles no longer change Dashicons or block previews outside the slider.',
				'<strong>Improvement:</strong> The slider no longer loads the unused wp-util (front end) and wp-api (editor) scripts.',
				'<strong>Removed:</strong> The B Blocks promotion in the block settings and the readme.',
				'<strong>Removed:</strong> The placeholder Pro panels (Free Mode, Keyboard Control, Mousewheel, Slider style) and Pro badges in the block settings.',
				'<strong>Readme:</strong> Third-Party Libraries lists React Router, Immer and dnd-kit, and the Description names only the free Slide and Fade effects.'
			]
		},
		{
			version: '3.2.4 - 02 Dec 2026',
			type: 'update',
			list: [
				'<strong>Improvement:</strong> Admin dashboard and plugin page links updated.',
				'<strong>Improvement:</strong> Fix minor issues.'
			]
		},
		{
			version: '3.2.3 - 17 Nov 2026',
			type: 'new',
			list: [
				'<strong>Improvement:</strong> Fix minor issues.'
			]
		},
		{
			version: '3.2.2 - 26 Oct 2026',
			type: 'security',
			list: [
				'Security: Fixed a stored XSS through the slide button link and style settings, reported by Patchstack',
				'Security: Slider attributes are now sanitized on the server before they reach the page'
			]
		},
		{
			version: '3.2.1 - 11 Jun 2026',
			type: 'update',
			list: [
				'Update: SDK',
				'Update: Performance Improvement'
			]
		},
		{
			version: '3.2.0 - 04 Mar 2026',
			type: 'update',
			list: [
				'Update: Admin Dashboard - Improved UI with better navigation and clearer feature organization.'
			]
		},
		{
			version: '3.1.9 - 27 Nov 2025',
			type: 'update',
			list: [
				'Update Admin Dashboard.',
				'Update SDK.'
			]
		},
		{
			version: '3.1.8 - 5 May 2025',
			type: 'fix',
			list: [
				'Fix textdomain issue.'
			]
		},
		{
			version: '3.1.7 - 27 Jan 2025',
			type: 'update',
			list: [
				'Update SDK.'
			]
		},
		{
			version: '3.1.6 - 2 Nov 2024',
			type: 'fix',
			list: [
				'Fix ShortCode Issue'
			]
		}
	],
	changelogsLimit: 5,
	changelogsReadMoreLabel: __('View More Changelogs', 'content-slider-block')
})

// Each demo opens on the demo site in a new tab (bpl-tools Demos); the dashboard itself loads nothing from it.
// Demos of Pro features say so in the title.
export const demoInfo = {
	allInOneLabel: __('See All Demos', 'content-slider-block'),
	allInOneLink: '',
	demos: [
		{
			icon: `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512'><path d='M0 96C0 60.7 28.7 32 64 32H448c35.3 0 64 28.7 64 64V416c0 35.3-28.7 64-64 64H64c-35.3 0-64-28.7-64-64V96zM323.8 202.5c-4.5-6.6-11.9-10.5-19.8-10.5s-15.4 3.9-19.8 10.5l-87 127.6L170.7 297c-4.6-5.7-11.5-9-18.7-9s-14.2 3.3-18.7 9l-64 80c-5.8 7.2-6.9 17.1-2.9 25.4s12.4 13.6 21.6 13.6h96 32H424c8.9 0 17.1-4.9 21.2-12.8s3.6-17.4-1.4-24.7l-120-176zM112 192a48 48 0 1 0 0-96 48 48 0 1 0 0 96z'/>`,
			title: __('Default, Image Background', 'content-slider-block'),
			type: 'iframe',
			url: 'https://csb.bplugins.com/demo/default-image-background/',
			category: 'Basic'
		},
		{
			icon: `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512'><path d='M278.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-64 64c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l9.4-9.4V224H109.3l9.4-9.4c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-64 64c-12.5 12.5-12.5 32.8 0 45.3l64 64c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-9.4-9.4H224V402.7l-9.4-9.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l64 64c12.5 12.5 32.8 12.5 45.3 0l64-64c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-9.4 9.4V288H402.7l-9.4 9.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l64-64c12.5-12.5 12.5-32.8 0-45.3l-64-64c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l9.4 9.4H288V109.3l9.4 9.4c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-64-64z'/>`,
			title: __('Layout', 'content-slider-block'),
			children: [
				{
					title: __('Custom Content Position', 'content-slider-block'),
					type: 'iframe',
					url: 'https://csb.bplugins.com/demo/custom-content-position/'
				},
				{
					icon: `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512'><path d='M448 80c8.8 0 16 7.2 16 16V415.8l-5-6.5-136-176c-4.5-5.9-11.6-9.3-19-9.3s-14.4 3.4-19 9.3L202 340.7l-30.5-42.7C167 291.7 159.8 288 152 288s-15 3.7-19.5 10.1l-80 112L48 416.3l0-.3V96c0-8.8 7.2-16 16-16H448zM64 32C28.7 32 0 60.7 0 96V416c0 35.3 28.7 64 64 64H448c35.3 0 64-28.7 64-64V96c0-35.3-28.7-64-64-64H64zm80 192a48 48 0 1 0 0-96 48 48 0 1 0 0 96z'/>`,
					title: __('Image Slider, Width 80%', 'content-slider-block'),
					type: 'iframe',
					url: 'https://csb.bplugins.com/demo/image-slider-width-80/'
				}
			]
		},
		{
			icon: `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 384 512'><path d='M16 64C16 28.7 44.7 0 80 0H304c35.3 0 64 28.7 64 64V448c0 35.3-28.7 64-64 64H80c-35.3 0-64-28.7-64-64V64zM144 448c0 8.8 7.2 16 16 16h64c8.8 0 16-7.2 16-16s-7.2-16-16-16H160c-8.8 0-16 7.2-16 16zM304 64H80V384H304V64z'/>`,
			title: __('Hide Pagination-Navigation on Tablet and Mobile (Pro)', 'content-slider-block'),
			type: 'iframe',
			url: 'https://csb.bplugins.com/demo/hide-pagination-navigation-on-tablet-and-mobile/',
			category: 'Responsive'
		},
		{
			icon: `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' id='mouse'><path d='M8 3a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 3m4 8a4 4 0 0 1-8 0V5a4 4 0 1 1 8 0zM8 0a5 5 0 0 0-5 5v6a5 5 0 0 0 10 0V5a5 5 0 0 0-5-5'/>`,
			title: __('Slide on Mousewheel (Pro)', 'content-slider-block'),
			type: 'iframe',
			url: 'https://csb.bplugins.com/demo/slide-on-mousewheel/',
			category: 'Interaction'
		},
		{
			icon: `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' id='collection-fill'><path d='M0 13a1.5 1.5 0 0 0 1.5 1.5h13A1.5 1.5 0 0 0 16 13V6a1.5 1.5 0 0 0-1.5-1.5h-13A1.5 1.5 0 0 0 0 6zM2 3a.5.5 0 0 0 .5.5h11a.5.5 0 0 0 0-1h-11A.5.5 0 0 0 2 3m2-2a.5.5 0 0 0 .5.5h7a.5.5 0 0 0 0-1h-7A.5.5 0 0 0 4 1'/>`,
			title: __('Effect', 'content-slider-block'),
			children: [
				{
					icon: `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' id='mask'><path d='M6.225 1.227A7.5 7.5 0 0 1 10.5 8a7.5 7.5 0 0 1-4.275 6.773 7 7 0 1 0 0-13.546M4.187.966a8 8 0 1 1 7.627 14.069A8 8 0 0 1 4.186.964z'/>`,
					title: __('Fade Effect', 'content-slider-block'),
					type: 'iframe',
					url: 'https://csb.bplugins.com/demo/fade-effect/'
				},
				{
					icon: `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512'><path d='M234.5 5.7c13.9-5 29.1-5 43.1 0l192 68.6C495 83.4 512 107.5 512 134.6V377.4c0 27-17 51.2-42.5 60.3l-192 68.6c-13.9 5-29.1 5-43.1 0l-192-68.6C17 428.6 0 404.5 0 377.4V134.6c0-27 17-51.2 42.5-60.3l192-68.6zM256 66L82.3 128 256 190l173.7-62L256 66zm32 368.6l160-57.1v-188L288 246.6v188z'/>`,
					title: __('Cube Effect (Pro)', 'content-slider-block'),
					type: 'iframe',
					url: 'https://csb.bplugins.com/demo/cube-effect/'
				},
				{
					icon: `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 384 512'><path d='M192 32c17.7 0 32 14.3 32 32V199.5l111.5-66.9c15.2-9.1 34.8-4.2 43.9 11s4.2 34.8-11 43.9L254.2 256l114.3 68.6c15.2 9.1 20.1 28.7 11 43.9s-28.7 20.1-43.9 11L224 312.5V448c0 17.7-14.3 32-32 32s-32-14.3-32-32V312.5L48.5 379.4c-15.2 9.1-34.8 4.2-43.9-11s-4.2-34.8 11-43.9L129.8 256 15.5 187.4c-15.2-9.1-20.1-28.7-11-43.9s28.7-20.1 43.9-11L160 199.5V64c0-17.7 14.3-32 32-32z'/>`,
					title: __('Creative Effect (Pro)', 'content-slider-block'),
					type: 'iframe',
					url: 'https://csb.bplugins.com/demo/creative-effect/'
				},
				{
					icon: `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' id='collection-fill'><path d='M0 13a1.5 1.5 0 0 0 1.5 1.5h13A1.5 1.5 0 0 0 16 13V6a1.5 1.5 0 0 0-1.5-1.5h-13A1.5 1.5 0 0 0 0 6zM2 3a.5.5 0 0 0 .5.5h11a.5.5 0 0 0 0-1h-11A.5.5 0 0 0 2 3m2-2a.5.5 0 0 0 .5.5h7a.5.5 0 0 0 0-1h-7A.5.5 0 0 0 4 1'/>`,
					title: __('Coverflow Effect (Pro)', 'content-slider-block'),
					type: 'iframe',
					url: 'https://csb.bplugins.com/demo/coverflow-effect/'
				},
				{
					icon: `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512'><path d='M105.1 202.6c7.7-21.8 20.2-42.3 37.8-59.8c62.5-62.5 163.8-62.5 226.3 0L386.3 160H352c-17.7 0-32 14.3-32 32s14.3 32 32 32H463.5c0 0 0 0 0 0h.4c17.7 0 32-14.3 32-32V80c0-17.7-14.3-32-32-32s-32 14.3-32 32v35.2L414.4 97.6c-87.5-87.5-229.3-87.5-316.8 0C73.2 122 55.6 150.7 44.8 181.4c-5.9 16.7 2.9 34.9 19.5 40.8s34.9-2.9 40.8-19.5zM39 289.3c-5 1.5-9.8 4.2-13.7 8.2c-4 4-6.7 8.8-8.1 14c-.3 1.2-.6 2.5-.8 3.8c-.3 1.7-.4 3.4-.4 5.1V432c0 17.7 14.3 32 32 32s32-14.3 32-32V396.9l17.6 17.5 0 0c87.5 87.4 229.3 87.4 316.7 0c24.4-24.4 42.1-53.1 52.9-83.7c5.9-16.7-2.9-34.9-19.5-40.8s-34.9 2.9-40.8 19.5c-7.7 21.8-20.2 42.3-37.8 59.8c-62.5 62.5-163.8 62.5-226.3 0l-.1-.1L125.6 352H160c17.7 0 32-14.3 32-32s-14.3-32-32-32H48.4c-1.6 0-3.2 .1-4.8 .3s-3.1 .5-4.6 1z'/>`,
					title: __('Flip Effect (Pro)', 'content-slider-block'),
					type: 'iframe',
					url: 'https://csb.bplugins.com/demo/flip-effect/'
				},
				{
					icon: `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' id='card-heading'><path d='M14.5 3a.5.5 0 0 1 .5.5v9a.5.5 0 0 1-.5.5h-13a.5.5 0 0 1-.5-.5v-9a.5.5 0 0 1 .5-.5zm-13-1A1.5 1.5 0 0 0 0 3.5v9A1.5 1.5 0 0 0 1.5 14h13a1.5 1.5 0 0 0 1.5-1.5v-9A1.5 1.5 0 0 0 14.5 2z'/><path d='M3 8.5a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5m0 2a.5.5 0 0 1 .5-.5h6a.5.5 0 0 1 0 1h-6a.5.5 0 0 1-.5-.5m0-5a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5z'/>`,
					title: __('Cards Effect (Pro)', 'content-slider-block'),
					type: 'iframe',
					url: 'https://csb.bplugins.com/demo/cards-effect/'
				}
			]
		}
	]
}

// The Settings page (bpl-tools Admin/Settings): its AJAX action and what uninstalling deletes while "Delete data on uninstall" is on
export const settingsInfo = {
	ajaxAction: 'csbSaveUninstallOption',
	cleanupItems: [
		__('Plugin settings, including Load Google Fonts and "Delete data on uninstall"', 'content-slider-block'),
		__('Which users dismissed the Black Friday banner', 'content-slider-block')
	]
}

export const pricingInfo = {
	logo, // Optional
	pluginId: 14795,
	planId: 24643,
	licenses: [
		1,
		3,
		null
	],
	button: {
		label: __('Buy Now ➜', 'content-slider-block')
	},
	featured: {
		selected: 3, // choose from licenses item
		text: __('Best Value', 'content-slider-block')
	}
}

/**
 * Content Slider Block's plans, prices and features for the Pricing and Feature Comparison pages.
 * Bundled with the plugin (plans and prices from bPlugins' product data for product 14795 on 14 Dec 2026),
 * so those pages request nothing from another server. The feature lists follow the plugin itself
 * (readme.txt and the block's settings): the free plugin has the Slide and Fade effects and the autoplay
 * on/off switch; everything else listed under Pro needs Pro. Update it here when the plans or prices
 * change; the checkout always shows the current price.
 */
const sharedFeatures = [
	{ title: 'Set color, gradient, or image background for each slide' },
	{ title: 'Title, Description, and Button for each slide' },
	{ title: 'Set typography for the Title, Description, and Button' },
	{ title: 'Specify link tab, padding, and border for the Button' },
	{ title: 'Set different positions for the content, and drag the slide content' },
	{ title: 'Set colors for the slide title and description, and button colors and hover colors' },
	{ title: 'Apply different columns for responsive devices' },
	{ title: 'Set column gap, width, and height to set your desired layout' },
	{ title: 'Slider options like Loop, Touch Move, Slide Speed, and Autoplay' },
	{ title: 'Slide and Fade effects' },
	{ title: 'Show/Hide the Pagination and Navigation and configure their styles' },
	{ title: 'Enable/Disable Pagination Clickable and Dynamic Bullets' }
];

export const productInfo = {
	id: 14795,
	plans: [
		{
			id: 24642,
			name: 'free',
			title: 'Free',
			description: null,
			features: sharedFeatures
		},
		{
			id: 24643,
			name: 'pro',
			title: 'Pro',
			description: null,
			pricing: [
				{ licenses: 1, lifetime: 29.99 },
				{ licenses: 3, lifetime: 79.99 },
				{ licenses: null, lifetime: 199.99 }
			],
			features: [
				...sharedFeatures,
				{ title: 'Sort the slides' },
				{ title: 'Border style for every single slide' },
				{ title: 'Delay time option in autoplay' },
				{ title: 'Disable on Interaction option in autoplay' },
				{ title: 'Reverse Direction option in autoplay' },
				{ title: 'Pause on Mouse Enter option in autoplay' },
				{ title: 'Stop on Last Slide option in autoplay' },
				{ title: 'Creative, Cube, Coverflow, Flip, and Cards effects' },
				{ title: 'Free Mode option on drag slide' },
				{ title: 'Sticky option in free mode' },
				{ title: 'Slide with Keyboard control' },
				{ title: 'Slide on Mousewheel option' },
				{ title: 'Show/Hide pagination in different devices (tablet and mobile)' },
				{ title: 'Show/Hide navigation in different devices (tablet and mobile)' },
				{ title: 'Background and padding for the slider wrapper' },
				{ title: 'Shortcode to use the slider anywhere' }
			]
		}
	]
};
