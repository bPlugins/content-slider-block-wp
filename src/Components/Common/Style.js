import { sanitizeCSSValue } from '../../../../bpl-tools/utils/common';
import { primaryColor, secondaryColor } from '../../../../bpl-tools/utils/data';
import { getBackgroundCSS, getBorderCSS, getColorsCSS, getSpaceCSS, getTypoCSS } from '../../../../bpl-tools/utils/getCSS';

import { prefix } from '../../utils/data';
import { childClasses, getChildPositions, isCustomLayout, visibleChildren } from '../../utils/functions';

const aligns = ['left', 'center', 'right', 'justify'];

const Style = ({ attributes, id }) => {
	const { slides = [], sliderWidth, sliderHeight, pageColor, pageWidth, pageHeight, pageBorder, prevNextColor, sliderAlign, titleTypo, descTypo, btnTypo, btnPadding, btnBorder } = attributes;

	const css = sanitizeCSSValue;
	const align = aligns.includes(sliderAlign) ? sliderAlign : 'center';

	const mainSl = `#${id}`;
	const sliderSl = `${mainSl} .${prefix}`;
	const gSlideSl = `${sliderSl} .swiper-slide`;

	return <style dangerouslySetInnerHTML={{
		__html: `
		${getTypoCSS('', titleTypo)?.googleFontLink}
		${getTypoCSS('', descTypo)?.googleFontLink}
		${getTypoCSS('', btnTypo)?.googleFontLink}
		${getTypoCSS(`${gSlideSl} .csbSlideTitle`, titleTypo)?.styles}
		${getTypoCSS(`${gSlideSl} .csbSlideDesc`, descTypo)?.styles}
		${getTypoCSS(`${gSlideSl} .csbSlideBtn`, btnTypo)?.styles}

		${mainSl}{
			text-align: ${align};
			height: ${css(sliderHeight)};
		}
		${sliderSl}{
			width: ${css(sliderWidth)};
			height: ${css(sliderHeight)};
		}

		${gSlideSl} .csbSlideBtn{
			padding: ${getSpaceCSS(btnPadding)};
			${getBorderCSS(btnBorder)}
		}

		${sliderSl} .swiper-pagination .swiper-pagination-bullet{
			background: ${css(pageColor)};
			width: ${css(pageWidth)};
			height: ${css(pageHeight)};
			${getBorderCSS(pageBorder)}
		}
		
		${sliderSl} .swiper-button-prev, ${sliderSl} .swiper-button-next{
			color: ${css(prevNextColor)};
		}

		@media (max-width: 768px) {
			${sliderSl} .swiper-pagination{
				display: block;
			}
			${sliderSl} .swiper-button-prev, ${sliderSl} .swiper-button-next{
				display: flex;
			}
		}
		@media (max-width: 576px) { 
			${sliderSl} .swiper-pagination{
				display: block;
			}
			${sliderSl} .swiper-button-prev, ${sliderSl} .swiper-button-next{
				display: flex;
			}
		}

		${slides.map((item, index) => {
			const { background, titleColor, descColor, btnColors, btnHovColors } = item;

			const slideSl = `${mainSl} .swiper-wrapper .csbSlide${index}`;
			const contentSl = `${slideSl} .csbSlideContent`;

			// Dragged content: each shown element by its own position, so hiding one doesn't move the others.
			// Otherwise the elements stack (style.scss), aligned by the slide's position class.
			const childPositions = getChildPositions(item, attributes);
			const childElPositionCSS = !isCustomLayout(item) ? '' : visibleChildren(item, attributes).map(el => {
				const { top, right, bottom, left } = childPositions[el];

				const childSl = `${contentSl} > .${childClasses[el]}`;

				// Equal left and right offsets mean the middle (a stacked element in the middle when the drag began).
				// They were measured with the element's width in the editor, so 50% and translateX keep it in the
				// middle at any slider width. Up to 768px the content is in normal flow: no shift there.
				const isCentered = Math.abs(left - right) < 0.01;

				const posV = top > bottom ? `bottom: ${bottom}%;` : `top: ${top}%;`;
				const posH = isCentered ? 'left: 50%;' : left > right ? `right: ${right}%;` : `left: ${left}%;`;
				const centerCSS = isCentered ? `@media screen and (min-width: 769px){${childSl}{transform: translateX(-50%); width: max-content; max-width: 88.4%;}}` : '';

				return `${childSl}{${posV}${posH}}${centerCSS}`;
			}).join('');

			return `
				${slideSl}{
					${getBackgroundCSS(background)}
				}
				${slideSl} .csbSlideTitle{
					color: ${css(titleColor) || '#fff'};
				}
				${slideSl} .csbSlideDesc{
					color: ${css(descColor) || '#fff'};
				}
				${slideSl} .csbSlideBtn{
					${getColorsCSS(btnColors) || `color: #fff; background: ${primaryColor};`}
				}
				${slideSl} .csbSlideBtn:hover{
					${getColorsCSS(btnHovColors) || `color: #fff; background: ${secondaryColor};`}
				}
				${childElPositionCSS}
			`;
		}).join('')}
		`.replace(/\s+/g, ' ').replace(/</g, '')
	}} />;
}
export default Style;