import { useId } from "react";

type SliderProps = {
	label: string;
	data: number;
	min: number;
	max: number;
	step: number;
	ticks?: number[];
	render: (value: number) => React.ReactNode;
	onChange: (value: number) => void;
};

export const Slider = ({
	label,
	data,
	min,
	max,
	step,
	ticks = [],
	render,
	onChange,
}: SliderProps) => {
	const id = useId();
	return (
		<div>
			<label style={{ fontSize: "13px" }}>
				{label}: {render(data)}
			</label>
			<input
				type="range"
				min={min}
				max={max}
				step={step}
				value={data}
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
		</div>
	);
};
