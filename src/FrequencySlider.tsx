import { ExponentialSlider } from "./ExponentialSlider";

const frequencyToString = (frequency: number) => {
	if (frequency >= 100) {
		return `${frequency.toFixed(0)}Hz`;
	} else {
		return `${frequency.toPrecision(2)}Hz`;
	}
};

type FrequencySliderProps = {
	frequency: number;
	onChange: (f: number) => void;
};

export const FrequencySlider = ({
	frequency,
	onChange,
}: FrequencySliderProps) => {
	return (
		<ExponentialSlider
			baseValue={440}
			inputFactor={1}
			factor={2}
			stepsByFactor={12}
			min={440 / 4096}
			max={440 * 32}
			label="Frequency"
			render={frequencyToString}
			value={frequency}
			onChange={onChange}
		/>
	);
};
