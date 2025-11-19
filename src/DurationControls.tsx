import { EditableValue } from "./EditableValue";
import { ExponentialEditableValue } from "./ExponentialEditableValue";
import { LinearSlider } from "./LinearSlider";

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

export const DurationControls = ({
	label,
	duration,
	onChange,
}: DurationSliderProps) => {
	return (
		<div>
			<label style={{ fontSize: "13px" }}>
				{label}:{" "}
				<EditableValue
					value={duration}
					render={durationToString}
					renderInput={(v) => String(v * 1000)}
					parseInput={(str) => Number(str) / 1000}
					onChange={onChange}
				/>
			</label>
			<LinearSlider
				value={duration}
				min={0.001}
				max={0.5}
				step={0.001}
				render={durationToString}
				onChange={onChange}
			/>
		</div>
	);
};
