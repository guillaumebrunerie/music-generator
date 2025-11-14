import { Slider } from "./Slider";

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
		<Slider
			label={label}
			data={gain}
			min={0}
			max={1}
			step={0.01}
			render={(gain) => gainToString(gain)}
			onChange={(gainDb) => onChange(gainDb)}
		/>
	);
};
