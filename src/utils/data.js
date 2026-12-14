export const prefix = 'csbContentSlider';
export const pluginSlug = 'content-slider-block';

export const pricingUrl = typeof csbpricingurl !== 'undefined' ? csbpricingurl : 'https://bplugins.com/products/content-slider-block/pricing/';

// A font picked in the Typography settings loads from Google Fonts only after an administrator turned that on. plugin.php prints var csbgooglefonts (true/false)
// before the editor and view scripts, and var csbgooglefontsurl (where that setting is, for administrators while it is off) before the editor script. Off when they are missing.
// Passed to bpl-tools' setGoogleFonts() in index.js (editor) and view.js (frontend)
export const getGoogleFonts = () => ({
	enabled: 'undefined' !== typeof csbgooglefonts && true === csbgooglefonts,
	settingsUrl: 'undefined' !== typeof csbgooglefontsurl && 'string' === typeof csbgooglefontsurl ? csbgooglefontsurl : ''
});