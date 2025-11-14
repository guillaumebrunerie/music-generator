import { Controls } from "flume";
import type { NodeConfig } from "../nodesConfig";
import { connectToAudioParam, makeNodeOutput } from "../connections";

export const oscillator: NodeConfig = {
	portTypeConfigs: {
		type: "waveform",
		name: "waveform",
		label: "Waveform",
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
		hidePort: true,
	},
	nodeTypeConfig: {
		type: "oscillator",
		label: "Oscillator",
		inputs: (ports) => [
			ports.waveform({ name: "type" }),
			ports.frequency(),
			ports.detune(),
		],
		outputs: (ports) => [ports.sound()],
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
				frequency: (data: number) => {
					oscillator.frequency.value = data;
				},
				detune: (data: number) => {
					oscillator.detune.value = data;
				},
			},
			addConnection: {
				frequency: connectToAudioParam(
					oscillator.frequency,
					audioContext,
				),
				detune: connectToAudioParam(oscillator.detune, audioContext),
			},
			outputs: {
				sound: makeNodeOutput(oscillator),
			},
		};
	},
};
