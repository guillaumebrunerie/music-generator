type SliderProps = {
	label: string;
	data: number;
	min: number;
	max: number;
	step: number;
	render: (value: number) => React.ReactNode;
	onChange: (value: number) => void;
};

export const Slider = ({
	label,
	data,
	min,
	max,
	step,
	render,
	onChange,
}: SliderProps) => {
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
			/>
		</div>
	);
};
