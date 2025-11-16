import { Controls } from "flume";
import type { NodeConfig } from "../nodesConfig";
import { connectToAudioParam, makeNodeOutput } from "../connections";

export const oscillator: NodeConfig = {
	portTypeConfigs: {
		type: "waveform",
		name: "waveform",
		label: "Waveform",
		hidePort: true,
		controls: [
			Controls.select({
				name: "waveform",
				label: "Waveform",
				defaultValue: "sine",
				options: [
					{ value: "sine", label: "Sine" },
					{ value: "square", label: "Square" },
					{ value: "sawtooth", label: "Sawtooth" },
					{ value: "triangle", label: "Triangle" },
				],
			}),
		],
	},
	nodeTypeConfig: {
		type: "oscillator",
		label: "Oscillator",
		initialWidth: 150,
		inputs: (ports) => [
			ports.waveform({ name: "type" }),
			ports.frequency({ name: "frequency", label: "Frequency" }),
			ports.audioParam({ name: "detune", label: "Detune" }),
		],
		outputs: (ports) => [ports.signal({ name: "output", label: "Output" })],
	},
	create: ({ audioContext }) => {
		const oscillator = audioContext.createOscillator();
		oscillator.start();
		return {
			destroy: () => {
				oscillator.stop();
				oscillator.disconnect();
			},
			updateControl: {
				type: (data: OscillatorType) => {
					oscillator.type = data;
				},
				frequency: (frequency: number) => {
					oscillator.frequency.value = frequency;
				},
			},
			addConnection: {
				frequency: connectToAudioParam(oscillator.frequency),
				detune: connectToAudioParam(oscillator.detune),
			},
			outputs: {
				output: makeNodeOutput(oscillator),
			},
		};
	},
};
