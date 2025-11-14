import { Handle, Position, type Node, type NodeProps } from "@xyflow/react";
import { useState } from "react";
import { OutputSoundHandle } from "./OutputSoundHandle";

export type OscillatorN = Node<{ node: OscillatorNode }, "oscillator">;

export const Oscillator = ({ data }: NodeProps<OscillatorN>) => {
	const [frequency, setFrequency] = useState(440);
	const [type, setType] = useState("sine" as OscillatorType);

	return (
		<div>
			<div className="node-content">
				<h1>Oscillator</h1>

				<label>
					<span>Waveform</span>
					<select
						className="nodrag"
						value={type}
						onChange={(e) => {
							const type = e.target.value as OscillatorType;
							setType(type);
							data.node.type = type;
						}}
					>
						<option value="sine">Sine</option>
						<option value="triangle">Triangle</option>
						<option value="sawtooth">Sawtooth</option>
						<option value="square">Square</option>
					</select>
				</label>

				<label>
					<span>Frequency</span>
					<input
						className="nodrag"
						type="range"
						min="10"
						max="1000"
						value={frequency}
						onChange={(e) => {
							const frequency = Number(e.target.value);
							setFrequency(frequency);
							data.node.frequency.value = frequency;
						}}
					/>
					<span>{frequency}Hz</span>
				</label>
			</div>

			<OutputSoundHandle />
		</div>
	);
};
