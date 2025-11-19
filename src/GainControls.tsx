import { ExponentialEditableValue } from "./ExponentialEditableValue";
import { LinearSlider } from "./LinearSlider";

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

export const GainControls = ({
	gain,
	onChange,
	label = "Gain",
}: {
	gain: number;
	onChange: (gainDb: number) => void;
	label?: string;
}) => {
	return (
		<div>
			<label style={{ fontSize: "13px" }}>
				{label}:{" "}
				<ExponentialEditableValue
					baseValue={1}
					inputFactor={100}
					factor={10}
					stepsByFactor={200}
					min={0.01}
					max={10}
					render={gainToString}
					value={gain}
					onChange={onChange}
				/>
			</label>
			<LinearSlider
				value={gain}
				min={0}
				max={1}
				step={0.01}
				render={gainToString}
				onChange={onChange}
			/>
		</div>
	);
};
