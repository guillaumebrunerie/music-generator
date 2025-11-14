import { Handle, Position, type Node, type NodeProps } from "@xyflow/react";
import { useEffectEvent, useState } from "react";
import type { Listeners } from "../emitters";
import { InputTriggerHandle } from "./InputTriggerHandle";
import { OutputGainHandle } from "./OutputGainHandle";
import { OutputTriggerHandle } from "./OutputTriggerHandle";

export type ValueEvent = {
	type?: "linearRamp" | "exponentialRamp" | "setValue";
	time: number;
	value?: number;
};

export type LinearRampGainN = Node<
	{
		gain: Listeners<GainEvent>;
		onDone: Listeners<{ time: number }>;
	},
	"linearRampGain"
>;

export const LinearRampGain = ({ id, data }: NodeProps<LinearRampGainN>) => {
	const [duration, setDuration] = useState(0);
	const [gainDb, setGainDb] = useState(0);

	const onTrigger = useEffectEvent(({ time }: { time: number }) => {
		data.gain.notify({
			type: "linearRamp",
			time: time + duration,
			gainDb,
		});
	});

	return (
		<div>
			<InputTriggerHandle nodeId={id} onTrigger={onTrigger} />

			<div className="node-content">
				<h1>Linear ramp (gain)</h1>

				<label>
					<span>Duration (s)</span>
					<input
						className="nodrag"
						type="range"
						min="0"
						max="1"
						step="0.01"
						value={duration}
						onChange={(e) => {
							const duration = Number(e.target.value);
							setDuration(duration);
						}}
					/>
					<span>{duration}s</span>
				</label>

				<label>
					<span>Gain (dB)</span>
					<input
						className="nodrag"
						type="range"
						min="-60"
						max="6"
						value={gainDb}
						onChange={(e) => {
							const gainDb = Number(e.target.value);
							setGainDb(gainDb);
						}}
					/>
					<span>{gainDb}dB</span>
				</label>
			</div>

			<OutputTriggerHandle />
			<OutputTriggerHandle style={{ top: 150 }} />
		</div>
	);
};
