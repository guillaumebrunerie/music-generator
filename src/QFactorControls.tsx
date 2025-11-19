import { EditableValue } from "./EditableValue";
import { LinearSlider } from "./LinearSlider";

export const QFactorControls = ({
	qFactor,
	onChange,
	label = "Q factor",
}: {
	qFactor: number;
	onChange: (gainDb: number) => void;
	label?: string;
}) => {
	return (
		<div>
			<label style={{ fontSize: "13px" }}>
				{label}:{" "}
				<EditableValue
					value={qFactor}
					render={(v) => String(v)}
					renderInput={(v) => String(v)}
					parseInput={(str) => Number(str)}
					onChange={onChange}
				/>
			</label>
			<LinearSlider
				value={qFactor}
				min={0.1}
				max={40}
				step={0.1}
				render={(v) => String(v)}
				onChange={onChange}
			/>
		</div>
	);
};
