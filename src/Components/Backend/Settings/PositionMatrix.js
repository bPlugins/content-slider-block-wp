import { useRef } from 'react';
import { __ } from '@wordpress/i18n';

import './PositionMatrix.scss';

const cells = [
	{ value: 'top left', label: __('Top left', 'content-slider-block') },
	{ value: 'top center', label: __('Top center', 'content-slider-block') },
	{ value: 'top right', label: __('Top right', 'content-slider-block') },
	{ value: 'center left', label: __('Center left', 'content-slider-block') },
	{ value: 'center center', label: __('Center', 'content-slider-block') },
	{ value: 'center right', label: __('Center right', 'content-slider-block') },
	{ value: 'bottom left', label: __('Bottom left', 'content-slider-block') },
	{ value: 'bottom center', label: __('Bottom center', 'content-slider-block') },
	{ value: 'bottom right', label: __('Bottom right', 'content-slider-block') }
];

// Arrow keys move between the cells: one step sideways, three steps (a row) up or down
const keySteps = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -3, ArrowDown: 3 };

/**
 * A 3 x 3 position picker. Unlike core's AlignmentMatrixControl it can show no selected cell
 * (value null: the content was dragged), and every click calls onChange, the selected cell's too,
 * so a position can be applied again after dragging.
 */
const PositionMatrix = ({ label, value = null, onChange }) => {
	const cellRefs = useRef([]);
	const selected = cells.findIndex(cell => cell.value === value);
	const tabbable = -1 === selected ? 4 : selected;

	const onKeyDown = (event, index) => {
		const step = keySteps[event.key];
		if (!step) return;

		const next = index + step;
		const sameRow = 1 === Math.abs(step) ? Math.floor(next / 3) === Math.floor(index / 3) : true;
		if (next < 0 || next > 8 || !sameRow) return;

		event.preventDefault();
		cellRefs.current[next]?.focus();
	}

	return <div className='csbPositionMatrix' role='group' aria-label={label}>
		{cells.map((cell, index) => <button
			key={cell.value}
			ref={el => { cellRefs.current[index] = el; }}
			type='button'
			className={`csbPositionMatrixCell${index === selected ? ' isSelected' : ''}`}
			aria-label={cell.label}
			aria-pressed={index === selected}
			tabIndex={index === tabbable ? 0 : -1}
			onClick={() => onChange(cell.value)}
			onKeyDown={event => onKeyDown(event, index)}
		>
			<span className='csbPositionMatrixPoint' aria-hidden='true' />
		</button>)}
	</div>;
}
export default PositionMatrix;
