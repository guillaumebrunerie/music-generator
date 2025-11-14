import { Colors, Controls } from "flume";
import type { NodeConfig } from "../nodesConfig";
import {
	connectToAudioNode,
	connectToAudioParam,
	makeNodeOutput,
} from "../connections";
import { Slider } from "../Slider";

export const filter: NodeConfig = {
	portTypeConfigs: [
		{
			type: "filterType",
			name: "filterType",
			label: "Type",
			hidePort: true,
			controls: [
				Controls.select({
					name: "filterType",
					label: "Filter Type",
					defaultValue: "lowpass",
					options: [
						{ value: "lowpass", label: "Low-pass" },
						{ value: "highpass", label: "High-pass" },
						{ value: "bandpass", label: "Band-pass" },
						{ value: "lowshelf", label: "Low-shelf" },
						{ value: "highshelf", label: "High-shelf" },
						{ value: "peaking", label: "Peaking" },
						{ value: "notch", label: "Notch" },
						{ value: "allpass", label: "All-pass" },
					],
				}),
			],
		},
		{
			type: "q",
			name: "q",
			label: "Q Factor",
			color: Colors.orange,
			controls: [
				Controls.custom({
					name: "q",
					label: "Q Factor",
					defaultValue: 1,
					render: (frequency, onChange) => (
						<Slider
							label="Q factor"
							min={0.1}
							max={40}
							step={0.1}
							render={(d) => `${d}`}
							data={frequency}
							onChange={onChange}
						/>
					),
				}),
			],
		},
	],
	nodeTypeConfig: {
		type: "filter",
		label: "Filter",
		inputs: (ports) => [
			ports.filterType(),
			ports.frequency(),
			ports.q(),
			ports.gain(),
			ports.sound(),
		],
		outputs: (ports) => [ports.sound()],
	},
	create: ({ audioContext }) => {
		const filter = audioContext.createBiquadFilter();
		return {
			destroy: () => {
				try {
					filter.disconnect();
				} catch {
					// Ignore errors
				}
			},
			updateControl: {
				filterType: (data: BiquadFilterType) => {
					filter.type = data;
				},
				frequency: (data: number) => {
					filter.frequency.value = data;
				},
				q: (data: number) => {
					filter.Q.value = data;
				},
				gain: (data: number) => {
					filter.gain.value = data;
				},
			},
			addConnection: {
				frequency: connectToAudioParam(filter.frequency, audioContext),
				q: connectToAudioParam(filter.Q, audioContext),
				gain: connectToAudioParam(filter.gain, audioContext),
				sound: connectToAudioNode(filter),
			},
			outputs: {
				sound: makeNodeOutput(filter),
			},
		};
	},
};
