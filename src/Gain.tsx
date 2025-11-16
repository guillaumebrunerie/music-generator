import { ExponentialSlider } from "./ExponentialSlider";

// export const gainDbToGain = (gainDb: number) =>
// 	Math.round(gainDb) == lowestGainDb ? 0 : Math.pow(10, gainDb / 20);
const gainToString = (gain: number) => (gain * 100).toFixed(0) + "%";

// const lowestGainDb = -50;
// const highestGainDb = 6;

// export const GainSlider = ({
// 	gainDb,
// 	onChange,
// 	label = "Gain",
// }: {
// 	gainDb: number;
// 	onChange: (gainDb: number) => void;
// 	label?: string;
// }) => {
// 	return (
// 		<Slider
// 			label={label}
// 			data={gainDb}
// 			min={lowestGainDb}
// 			max={highestGainDb}
// 			step={1}
// 			render={(gainDb) =>
// 				`${gainDb}dB (${gainToString(gainDbToGain(gainDb))})`
// 			}
// 			onChange={(gainDb) => onChange(gainDb)}
// 		/>
// 	);
// };

export const GainSlider = ({
	gain,
	onChange,
	label = "Gain",
}: {
	gain: number;
	onChange: (gainDb: number) => void;
	label?: string;
}) => {
	return (
		<ExponentialSlider
			baseValue={1}
			inputFactor={100}
			factor={10}
			stepsByFactor={200}
			min={0.01}
			max={10}
			ticks={[0.5, 1, 2]}
			label={label}
			render={gainToString}
			value={gain}
			onChange={onChange}
		/>
	);
};
