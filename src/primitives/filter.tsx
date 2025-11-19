import { Controls } from "flume";
import type { NodeConfig } from "../nodesConfig";
import {
	connectToAudioNode,
	connectToAudioParam,
	makeNodeOutput,
} from "../connections";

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
	],
	nodeTypeConfig: {
		type: "filter",
		label: "Filter",
		initialWidth: 150,
		inputs: (ports) => (inputData) => {
			const filterType = inputData?.filterType?.filterType;
			const usesQ = [
				"lowpass",
				"highpass",
				"bandpass",
				"peaking",
				"notch",
				"allpass",
			].includes(filterType);
			const usesGain = ["lowshelf", "highshelf", "peaking"].includes(
				filterType,
			);
			return [
				ports.filterType(),
				ports.note({ name: "frequency", label: "Frequency" }),
				...(usesQ ?
					[ports.qFactor({ name: "qFactor", label: "Q Factor" })]
				:	[]),
				...(usesGain ?
					[ports.audioParam({ name: "gain", label: "Gain (dB)" })]
				:	[]),
				ports.signal({ name: "input", label: "Input" }),
			];
		},
		outputs: (ports) => [ports.signal({ name: "output", label: "Output" })],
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
				frequency: (frequency: number) => {
					filter.frequency.value = frequency;
				},
				qFactor: (qFactor: number) => {
					filter.Q.value = qFactor;
				},
			},
			addConnection: {
				frequency: connectToAudioParam(filter.frequency),
				qFactor: connectToAudioParam(filter.Q),
				gain: connectToAudioParam(filter.gain),
				input: connectToAudioNode(filter),
			},
			outputs: {
				output: makeNodeOutput(filter),
			},
		};
	},
};
