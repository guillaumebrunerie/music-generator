import type { Node, NodeProps } from "@xyflow/react";
import { useEffectEvent, useState } from "react";
import type { GainEvent } from "./LinearRampGain";
import { InputSoundHandle } from "./InputSoundHandle";
import { InputGainHandle } from "./InputGainHandle";
import { OutputSoundHandle } from "./OutputSoundHandle";

const gainDbToGain = (gainDb: number) => Math.pow(10, gainDb / 20);

export type GainN = Node<{ node: GainNode }, "gain">;

export const Gain = ({ id, data }: NodeProps<GainN>) => {
	const [gainDb, setGainDb] = useState(0);

	const onGainEvent = useEffectEvent((event: GainEvent) => {
		const { type, gainDb, time } = event;
		switch (type) {
			case "linearRamp": {
				data.node.gain.setValueAtTime(
					data.node.gain.value,
					data.node.context.currentTime,
				);
				data.node.gain.linearRampToValueAtTime(
					gainDbToGain(gainDb),
					time,
				);
			}
		}
	});

	return (
		<div>
			<InputSoundHandle nodeId={id} audioNode={data.node} />
			<InputGainHandle nodeId={id} onGainEvent={onGainEvent} />

			<div className="node-content">
				<h1>Gain</h1>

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
							data.node.gain.value = gainDbToGain(gainDb);
						}}
					/>
					<span>{gainDb}dB</span>
				</label>
			</div>

			<OutputSoundHandle />
		</div>
	);
};
