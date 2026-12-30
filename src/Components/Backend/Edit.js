import { useState, useEffect, useRef, useCallback } from 'react';
import { withSelect } from '@wordpress/data';
import { useBlockProps } from '@wordpress/block-editor';
import { produce } from 'immer';
const $ = jQuery;

import useIframeAssetSync from '../../../../bpl-tools/hooks/useIframeAssetSync';

import Settings from './Settings/Settings';
import Slider from '../Common/Slider';
import Style from '../Common/Style';
import { prefix } from '../../utils/data';
import { childIndex, freeStackedContent, getChildPositions, isCustomLayout, isFreeLayout, measurePosition } from '../../utils/functions';

// Per slide content element: undo for freeStackedContent() and whether a drag started since the mousedown
const dragStates = new WeakMap();

const Edit = props => {
	const { attributes, setAttributes, clientId, isSelected, isEditorSidebarOpened } = props;
	const { slides = [], columns, columnGap, isLoop, speed, effect, isPage, isPageClickable, isPageDynamic, isPrevNext, isTitle, isDesc, isBtn } = attributes;

	const blockProps = useBlockProps();
	const id = blockProps.id;

	useIframeAssetSync(['csb-content-slider-block-editor-style-css', 'csb-content-slider-block-style-css']);

	const [activeIndex, setActiveIndex] = useState(0);
	const [rendered, setRendered] = useState(true);
	const blockRef = useRef(null);

	// Merge useBlockProps ref with our blockRef
	const mergedRef = useCallback(node => {
		blockRef.current = node;
		if (blockProps.ref) {
			if (typeof blockProps.ref === 'function') {
				blockProps.ref(node);
			} else {
				blockProps.ref.current = node;
			}
		}
	}, [blockProps.ref]);

	useEffect(() => {
		setRendered(!rendered);
	}, [slides, columns, columnGap, isLoop, speed, effect, isPage, isPageClickable, isPageDynamic, isPrevNext, isTitle, isDesc, isBtn, isEditorSidebarOpened]);

	$(document).ready(function () {
		const doc = document.querySelector('iframe[name="editor-canvas"]')?.contentDocument || document;

		slides?.length && slides.map((slide, index) => {
			const contentEl = doc.querySelector(`#${id} .${prefix} .csbSlide${index}:not(.swiper-slide-duplicate) .csbSlideContent`);
			if (!contentEl) return;

			// Stacked content (alignment matrix): each element is placed where it is before a drag can start, so the others stay put
			if (!isCustomLayout(slide) && !dragStates.has(contentEl)) {
				const state = { restore: null, isDragging: false };
				dragStates.set(contentEl, state);

				contentEl.addEventListener('mousedown', event => {
					const win = contentEl.ownerDocument.defaultView;
					// Up to 768px wide the content is in normal flow and isn't dragged
					if (0 !== event.button || win.matchMedia('(max-width: 768px)').matches) return;
					if (-1 === childIndex(event.target?.closest?.('.csbSlideContent > *'))) return;

					state.restore = freeStackedContent(contentEl);
					state.isDragging = false;

					// A click without a drag: back to the stack
					contentEl.ownerDocument.addEventListener('mouseup', () => {
						!state.isDragging && state.restore?.();
						state.restore = null;
					}, { once: true });
				}, true);
			}

			const contentChildEls = contentEl.children || [];

			for (let i = 0; i < contentChildEls.length; i++) {
				$(contentChildEls[i]).draggable({
					containment: 'parent',
					cursor: 'move',

					start() {
						// Up to 768px wide (tablet and mobile previews) the content is in normal flow: there is nothing to drag
						if (!isFreeLayout(this)) return false;

						const state = dragStates.get(contentEl);
						if (state) {
							state.isDragging = true;
						}

						// jQuery UI places the element by its visible box: a centred one would move by its translateX(-50%) shift.
						// The button's transition would make it trail the pointer.
						Object.assign(this.style, { transform: 'none', transition: 'none' });
					},

					stop(event, ui) {
						const el = this;
						const child = childIndex(el);
						const { clientWidth: parentWidth, clientHeight: parentHeight } = el.parentElement || {};
						if (-1 === child || !parentWidth || !parentHeight) return;

						// Saved per element (title, description, button), so hiding one doesn't move the others
						const childPositions = getChildPositions(slides[index], attributes);

						// From stacked content every element keeps the place it has now; in the middle ones stay centred
						if (!isCustomLayout(slides[index])) {
							const [, horizontal] = (slides[index].position || 'center center').split(' ');

							[...el.parentElement.children].forEach(sibling => {
								const siblingIndex = childIndex(sibling);
								if (-1 === siblingIndex || sibling === el) return;

								const position = measurePosition(sibling);
								if ('center' === horizontal) {
									position.left = position.right = (position.left + position.right) / 2;
								}
								childPositions[siblingIndex] = position;
							});
						}

						// Where it was dropped, in % of the slide content
						const { top, left } = ui.position;
						childPositions[child] = {
							top: top / parentHeight * 100,
							right: (parentWidth - left - el.offsetWidth) / parentWidth * 100,
							bottom: (parentHeight - top - el.offsetHeight) / parentHeight * 100,
							left: left / parentWidth * 100
						};

						setAttributes({
							slides: produce(slides, draft => {
								draft[index].childPositions = childPositions;
								draft[index].elementPositions = true;
								// The matrix shows no position until one is clicked
								draft[index].customPosition = true;
							})
						});
						setActiveIndex(index);
					}
				});
			}
		});
	});

	const SliderEl = () => <Slider attributes={attributes} initialSlide={activeIndex} isBackend={true} />

	return <>
		<Settings attributes={attributes} setAttributes={setAttributes} clientId={clientId} activeIndex={activeIndex} setActiveIndex={setActiveIndex} id={id} />

		<div {...blockProps} ref={mergedRef}>
			{!isSelected && <div className='csbMouse'></div>}

			<Style attributes={attributes} id={id} />

			<SliderEl />
		</div>
	</>;
};
export default withSelect((select) => {
	return {
		isEditorSidebarOpened: !!select('core/edit-post')?.isEditorSidebarOpened()
	};
})(Edit);