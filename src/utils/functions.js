export const calcPercentage = (child, parent) => 100 * parseFloat(child / parent);

export const elWidth = el => parseInt(el?.clientWidth);
export const elHeight = el => parseInt(el?.clientHeight);
export const childPositionSet = (position, contentEl, childPositionsForOld, isBackend = false, resetPosition) => {
	const contentChildEls = contentEl?.children || [];

	if (contentChildEls?.length) {
		const revI = [...Array(contentChildEls.length).keys()].reverse();
		const middleI = Math.ceil(contentChildEls.length / 2 - 1);
		const beforeMiddleRevI = [...Array(middleI).keys()].reverse();
		for (let i = 0; i < contentChildEls.length; i++) {
			const contentChildWidthPer = calcPercentage(elWidth(contentChildEls[i]), elWidth(contentEl));
			const contentChildHeightPer = calcPercentage(elHeight(contentChildEls[i]), elHeight(contentEl));

			if (0 < contentChildWidthPer && 0 < contentChildHeightPer && isFinite(contentChildWidthPer) && isFinite(contentChildHeightPer)) {
				const verticalLeft = 5.8;
				const verticalCenter = (50 - (contentChildWidthPer / 2));
				const verticalRight = (100 - contentChildWidthPer - verticalLeft);

				const horizontalTop = ((i + 1) * 11);
				const horizontalCenterQuery = i === middleI ? 50 : i < middleI ? 50 - (11 * (beforeMiddleRevI[i] + 1)) : 50 + (11 * (i - middleI));
				const horizontalCenter = (horizontalCenterQuery - (contentChildHeightPer / 2));
				const horizontalBottom = (100 - (11 * (i + 1)) - contentChildHeightPer);

				switch (position) {
					case 'top left':
						childPositionsForOld(i, horizontalTop, verticalLeft);
						isBackend && i + 1 === contentChildEls.length && resetPosition();
						break;
					case 'top center':
						childPositionsForOld(i, horizontalTop, verticalCenter);
						isBackend && i + 1 === contentChildEls.length && resetPosition();
						break;
					case 'top right':
						childPositionsForOld(i, horizontalTop, verticalRight);
						isBackend && i + 1 === contentChildEls.length && resetPosition();
						break;
					case 'center left':
						childPositionsForOld(i, horizontalCenter, verticalLeft);
						isBackend && i + 1 === contentChildEls.length && resetPosition();
						break;
					case 'center center':
						childPositionsForOld(i, horizontalCenter, verticalCenter);
						isBackend && i + 1 === contentChildEls.length && resetPosition();
						break;
					case 'center right':
						childPositionsForOld(i, horizontalCenter, verticalRight);
						isBackend && i + 1 === contentChildEls.length && resetPosition();
						break;
					case 'bottom left':
						childPositionsForOld(revI[i], horizontalBottom, verticalLeft);
						isBackend && 0 === revI[i] && resetPosition();
						break;
					case 'bottom center':
						childPositionsForOld(revI[i], horizontalBottom, verticalCenter);
						isBackend && 0 === revI[i] && resetPosition();
						break;
					case 'bottom right':
						childPositionsForOld(revI[i], horizontalBottom, verticalRight);
						isBackend && 0 === revI[i] && resetPosition();
						break;
				}
			}
		}
	}
}

// The slide's elements in their fixed order. A slide with elementPositions keeps one childPositions entry per element,
// in this order, whether the element is shown or not. Slides saved without it kept one entry per shown element.
export const childClasses = ['slideTitle', 'slideDesc', 'slideBtn'];

export const defaultChildPositions = [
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

// Indexes, in childClasses, of the elements the slide shows (the same conditions as Slider)
export const visibleChildren = (slide = {}, attributes = {}) => {
	const { title, description, btnText } = slide || {};
	const { isTitle, isDesc, isBtn } = attributes;

	return [isTitle && title, isDesc && description, isBtn && btnText].reduce((shown, isShown, i) => isShown ? [...shown, i] : shown, []);
}

const toPosition = (value, fallback) => {
	const position = { ...fallback };

	if (value && 'object' === typeof value) {
		['top', 'right', 'bottom', 'left'].forEach(side => {
			const number = parseFloat(value[side]);
			if (Number.isFinite(number)) {
				position[side] = number;
			}
		});
	}

	return position;
}

// One complete position per element (title, description, button). Positions of a slide saved without
// elementPositions belong to the elements it shows, in order: mapping them that way keeps its layout as it was.
export const getChildPositions = (slide = {}, attributes = {}) => {
	const saved = Array.isArray(slide?.childPositions) ? slide.childPositions : [];

	if (slide?.elementPositions) {
		return childClasses.map((_, el) => toPosition(saved[el], defaultChildPositions[el]));
	}

	const positions = defaultChildPositions.map(position => ({ ...position }));
	visibleChildren(slide, attributes).forEach((el, i) => {
		positions[el] = toPosition(saved[i], defaultChildPositions[i]);
	});

	return positions;
}

// Index in childClasses of a slide element, -1 for anything else
export const childIndex = el => childClasses.findIndex(className => el?.classList?.contains(className));

// The offsets place an element only while it is absolutely positioned: up to 768px wide the content is in normal flow
export const isFreeLayout = el => 'absolute' === el?.ownerDocument?.defaultView?.getComputedStyle(el)?.position;

const sides = ['top', 'right', 'bottom', 'left'];

// The default positions, or none: what a slide saved without the flags has until something is dragged
const isDefaultPositions = positions => !Array.isArray(positions) || (positions.length <= defaultChildPositions.length && positions.every((position, i) => position && sides.every(side => Math.abs(parseFloat(position[side]) - defaultChildPositions[i][side]) < 0.001)));

/**
 * Whether the slide's elements are placed one by one by their dragged offsets (childPositions).
 * Otherwise they stack, aligned by the alignment matrix (position), so a longer text pushes the next element down.
 * A slide saved without elementPositions has offsets other than the defaults only if something was dragged there.
 */
export const isCustomLayout = (slide = {}) => slide?.elementPositions ? true === slide.customPosition : !isDefaultPositions(slide?.childPositions);

// An element's visible box relative to `parentRect`: the text's for the title and description, which are as wide as the content when stacked
const visibleBox = (el, parentRect) => {
	const rect = el.getBoundingClientRect();
	let { left, width } = rect;

	if (!el.classList.contains('slideBtn')) {
		const range = el.ownerDocument.createRange();
		range.selectNodeContents(el);
		const textRect = range.getBoundingClientRect();
		if (textRect.width) {
			({ left, width } = textRect);
		}
	}

	return { left: left - parentRect.left, top: rect.top - parentRect.top, width };
}

/**
 * Turns stacked slide content into one-by-one placed elements where they are now, so dragging one doesn't move
 * the others. Only in the DOM: the drag's stop saves the offsets. Returns a function that undoes it.
 */
export const freeStackedContent = contentEl => {
	const slideRect = contentEl.parentElement.getBoundingClientRect();
	const els = [...contentEl.children].filter(el => -1 !== childIndex(el));
	const boxes = els.map(el => visibleBox(el, slideRect));
	const styles = [contentEl, ...els].map(el => el.getAttribute('style'));

	Object.assign(contentEl.style, { top: '0', bottom: 'auto', transform: 'none', height: '100%', padding: '0' });
	els.forEach((el, i) => {
		const { left, top, width } = boxes[i];
		el.style.setProperty('position', 'absolute', 'important');
		Object.assign(el.style, { margin: '0', left: `${left}px`, top: `${top}px`, right: 'auto', bottom: 'auto', width: `${Math.ceil(width) + 1}px`, maxWidth: 'none', transform: 'none', transition: 'none' });
	});

	return () => [contentEl, ...els].forEach((el, i) => null === styles[i] ? el.removeAttribute('style') : el.setAttribute('style', styles[i]));
}

// An element's offsets, in % of the slide content, from where it is now
export const measurePosition = el => {
	const rect = el.getBoundingClientRect();
	const parentRect = el.parentElement.getBoundingClientRect();
	const { width: pw, height: ph } = parentRect;

	return {
		top: (rect.top - parentRect.top) / ph * 100,
		right: (parentRect.right - rect.right) / pw * 100,
		bottom: (parentRect.bottom - rect.bottom) / ph * 100,
		left: (rect.left - parentRect.left) / pw * 100
	};
}
