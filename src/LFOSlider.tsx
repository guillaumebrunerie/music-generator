import { ExponentialSlider } from "./ExponentialSlider";

const frequencyToString = (frequency: number) => {
	if (frequency == 100) {
		return `100Hz`;
	} else {
		return `${frequency.toPrecision(2)}Hz`;
	}
};

type LFOSliderProps = {
	frequency: number;
	onChange: (f: number) => void;
};

export const LFOSlider = ({ frequency, onChange }: LFOSliderProps) => {
	return (
		<ExponentialSlider
			baseValue={1}
			factor={10}
			stepsByFactor={30}
			min={0.1}
			max={100}
			label="Frequency"
			render={frequencyToString}
			value={frequency}
			onChange={onChange}
		/>
	);
};
