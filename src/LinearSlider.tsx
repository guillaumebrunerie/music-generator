import { useId } from "react";

type LinearSliderProps = {
	value: number;
	min: number;
	max: number;
	step: number;
	ticks?: number[];
	render: (value: number) => string;
	onChange: (value: number) => void;
};

export const LinearSlider = ({
	value,
	min,
	max,
	step,
	ticks = [],
	render,
	onChange,
}: LinearSliderProps) => {
	const id = useId();
	return (
		<>
			<input
				type="range"
				min={min}
				max={max}
				step={step}
				value={value}
				onMouseDown={(e) => e.stopPropagation()}
				onChange={(e) => onChange(parseFloat(e.target.value))}
				style={{ width: "100%" }}
				list={id}
			/>
			<datalist id={id}>
				{ticks.map((tick) => (
					<option key={tick} value={tick} label={render(tick)} />
				))}
			</datalist>
		</>
	);
};
