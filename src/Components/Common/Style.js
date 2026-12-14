import { sanitizeCSSValue } from '../../../../bpl-tools/utils/common';
import { primaryColor, secondaryColor } from '../../../../bpl-tools/utils/data';
import { getBackgroundCSS, getBorderCSS, getColorsCSS, getSpaceCSS, getTypoCSS } from '../../../../bpl-tools/utils/getCSS';

import { prefix } from '../../utils/data';

const aligns = ['left', 'center', 'right', 'justify'];

const toNumber = value => {
	const number = parseFloat(value);
	return Number.isFinite(number) ? number : undefined;
}

const defaultChildPositions = [
	{
		top: 36,
		right: 44.71,
		bottom: 44.5,
		left: 44.71
	},
	{
		top: 47.5,
		right: 34.67,
		bottom: 52.5,
		left: 34.67
	},
	{
		top: 55.5,
		right: 44.54,
		bottom: 67,
		left: 44.54
	}
];

const Style = ({ attributes, id }) => {
	const { slides = [], sliderWidth, sliderHeight, pageColor, pageWidth, pageHeight, pageBorder, prevNextColor, sliderAlign, isTitle, titleTypo, isDesc, descTypo, isBtn, btnTypo, btnPadding, btnBorder } = attributes;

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
		${getTypoCSS(`${gSlideSl} .slideTitle`, titleTypo)?.styles}
		${getTypoCSS(`${gSlideSl} .slideDesc`, descTypo)?.styles}
		${getTypoCSS(`${gSlideSl} .slideBtn`, btnTypo)?.styles}

		${mainSl}{
			text-align: ${align};
			height: ${css(sliderHeight)};
		}
		${sliderSl}{
			width: ${css(sliderWidth)};
			height: ${css(sliderHeight)};
		}

		${gSlideSl} .slideBtn{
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
			const { background, childPositions = defaultChildPositions, title, titleColor, description, descColor, btnText, btnColors, btnHovColors } = item;

			const totalChild = (isTitle && title ? 1 : 0) + (isDesc && description ? 1 : 0) + (isBtn && btnText ? 1 : 0);

			const slideSl = `${mainSl} .swiper-wrapper .slide-${index}`;
			const contentSl = `${slideSl} .slideContent`;

			let childElPositionCSS = '';
			for (let i = 0; i < totalChild; i++) {
				const [top, right, bottom, left] = ['top', 'right', 'bottom', 'left'].map(side => toNumber(childPositions[i]?.[side]));

				const posV = top > bottom ? `bottom: ${bottom}%;` : `top: ${top}%;`;
				const posH = left > right ? `right: ${right}%;` : `left: ${left}%;`;

				childElPositionCSS += `${contentSl} > *:nth-child(${i + 1}){${posV}${posH}}`;
			}

			return `
				${slideSl}{
					${getBackgroundCSS(background)}
				}
				${slideSl} .slideTitle{
					color: ${css(titleColor) || '#fff'};
				}
				${slideSl} .slideDesc{
					color: ${css(descColor) || '#fff'};
				}
				${slideSl} .slideBtn{
					${getColorsCSS(btnColors) || `color: #fff; background: ${primaryColor};`}
				}
				${slideSl} .slideBtn:hover{
					${getColorsCSS(btnHovColors) || `color: #fff; background: ${secondaryColor};`}
				}
				${childElPositionCSS}
			`;
		}).join('')}
		`.replace(/\s+/g, ' ').replace(/</g, '')
	}} />;
}
export default Style;