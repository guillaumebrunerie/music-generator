import { Slider } from "./Slider";

export const ExponentialSlider = ({
	baseValue,
	factor,
	stepsByFactor,
	min,
	max,

	label,
	render,
	value,
	onChange,
}: {
	baseValue: number;
	factor: number;
	stepsByFactor: number;
	min: number;
	max: number;

	label: string;
	render: (value: number) => string;
	value: number;
	onChange: (f: number) => void;
}) => {
	const linearize = (value: number) => {
		return Math.round(
			(Math.log(value / baseValue) / Math.log(factor)) * stepsByFactor,
		);
	};
	const delinearize = (lValue: number) => {
		return Math.pow(factor, lValue / stepsByFactor) * baseValue;
	};

	return (
		<Slider
			label={label}
			data={linearize(value)}
			min={linearize(min)}
			max={linearize(max)}
			step={1}
			render={(lValue) => render(delinearize(lValue))}
			onChange={(lValue) => onChange(delinearize(lValue))}
		/>
	);
};
