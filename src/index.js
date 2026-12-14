import { registerBlockType, updateCategory } from '@wordpress/blocks';

import { setGoogleFonts } from '../../bpl-tools/utils/googleFonts';

import './editor.scss';
import metadata from './block.json';
import Edit from './Components/Backend/Edit';
import icons from './utils/icons';
import { getGoogleFonts } from './utils/data';

// No Google Fonts request (and a note instead of the "Load Google Font" toggle) until an administrator turned them on
setGoogleFonts(getGoogleFonts());

// Update Block Category Icon
updateCategory('CSBlock', { icon: icons.slider(20) });

registerBlockType(metadata, {
	icon: icons.slider(24),

	// Build in Functions
	edit: Edit,

	save: () => null
});