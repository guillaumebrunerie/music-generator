import { ExponentialSlider } from "./ExponentialSlider";

const durationToString = (duration: number) => {
	if (duration >= 10) {
		return `${duration.toPrecision(2)}s`;
	} else if (duration >= 1) {
		return `${duration.toPrecision(2)}s`;
	} else if (duration >= 0.1) {
		return `${(duration * 1000).toFixed(0)}ms`;
	} else if (duration >= 0.01) {
		return `${(duration * 1000).toPrecision(2)}ms`;
	} else {
		return `${(duration * 1000).toPrecision(2)}ms`;
	}
};

type DurationSliderProps = {
	label: string;
	duration: number;
	onChange: (f: number) => void;
};

export const DurationSlider = ({
	label,
	duration,
	onChange,
}: DurationSliderProps) => {
	return (
		<ExponentialSlider
			baseValue={10}
			inputFactor={1000}
			factor={10}
			stepsByFactor={200}
			min={0.001}
			max={10}
			label={label}
			render={durationToString}
			value={duration || 0.001}
			onChange={onChange}
		/>
	);
};
