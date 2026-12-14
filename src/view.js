import { createRoot } from 'react-dom/client';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import './style.scss';
import Slider from './Components/Common/Slider';
import Style from './Components/Common/Style';
import { getGoogleFonts } from './utils/data';
import { setGoogleFonts } from '../../bpl-tools/utils/googleFonts';

// The Typography fonts' Google Fonts links only after an administrator turned Google Fonts on (var csbgooglefonts)
setGoogleFonts(getGoogleFonts());

document.addEventListener('DOMContentLoaded', () => {
	const sliderEls = document.querySelectorAll('.wp-block-csb-content-slider-block');
	sliderEls.forEach(sliderEl => {
		const attributes = JSON.parse(sliderEl.dataset.attributes);

		createRoot(sliderEl).render(<>
			<Style attributes={attributes} id={sliderEl.id} />
			<Slider attributes={attributes} />
		</>);

		sliderEl?.removeAttribute('data-attributes');
	});
});