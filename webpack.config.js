const fs = require('fs');
const path = require('path');
const defaultConfig = require('@wordpress/scripts/config/webpack.config');
const ESLintPlugin = require('eslint-webpack-plugin');

const plugins = defaultConfig.plugins.filter(p => {
	if (Object.values(p).length === 2 && Object.values(p)?.[1]['filename'] && Object.values(p)?.[1]['filename'] === '[name]-rtl.css') {
		return false;
	}
	return true;
});

// Swiper 14 (package.json). A normal `npm ci` installs it as "swiper" and needs nothing here. The bPlugins workspace
// links node_modules to a folder shared with other plugins that still use Swiper 11, so it installs Swiper 14 as
// "swiper14"; only then are the swiper imports pointed at it.
const swiperAlias = (() => {
	const modules = path.join(__dirname, 'node_modules');
	try {
		const { version } = JSON.parse(fs.readFileSync(path.join(modules, 'swiper', 'package.json'), 'utf8'));
		return !version.startsWith('14.') && fs.existsSync(path.join(modules, 'swiper14', 'package.json')) ? { swiper: 'swiper14' } : {};
	} catch {
		return {};
	}
})();

// Immer is imported by the plugin and by the shared bpl-tools, each with its own node_modules: one copy is bundled
const immerAlias = { immer: path.join(__dirname, 'node_modules', 'immer') };

// Slide sorting is a Pro feature: the free build swaps the shared sorting components (dnd-kit) for an empty one
const { NormalModuleReplacementPlugin } = require('webpack');
const noSortable = new NormalModuleReplacementPlugin(/[\\/](ItemsPanel[\\/]Sortable|SortableControl[\\/]SortableControl)(\.js)?$/, path.resolve(__dirname, 'src/build-tools/no-sortable.js'));

// Swiper 14's CSS uses native CSS nesting, which older browsers (Safari < 16.5, Chrome < 120) drop.
// postcss-nesting flattens it before the default PostCSS plugins (autoprefixer, cssnano) run.
const withNesting = rules => rules.map(rule => Array.isArray(rule.use) ? {
	...rule,
	use: rule.use.map(loader => {
		if (!loader || 'object' !== typeof loader || !String(loader.loader).includes('postcss-loader') || !loader.options?.postcssOptions) {
			return loader;
		}
		const { postcssOptions } = loader.options;
		return { ...loader, options: { ...loader.options, postcssOptions: { ...postcssOptions, plugins: [require('postcss-nesting'), ...(postcssOptions.plugins || [])] } } };
	})
} : rule);

module.exports = {
	...defaultConfig,
	module: {
		...defaultConfig.module,
		rules: withNesting(defaultConfig.module.rules)
	},
	resolve: {
		...defaultConfig.resolve,
		alias: { ...defaultConfig.resolve?.alias, ...swiperAlias, ...immerAlias }
	},
	entry: {
		...defaultConfig.entry(),
		'admin/dashboard': './src/admin/dashboard.js'
	},
	plugins: [
		...plugins,
		noSortable,
		new ESLintPlugin()
	],
	optimization: {}
};