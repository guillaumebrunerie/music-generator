import type { NodeConfig } from "../nodesConfig";
import { connectToAudioParam, makeNodeOutput } from "../connections";

export const lfo: NodeConfig = {
	nodeTypeConfig: {
		type: "lfo",
		label: "LFO",
		inputs: (ports) => [
			ports.waveform({ name: "type" }),
			ports.lowFrequency(),
		],
		outputs: (ports) => [ports.signal()],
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
			},
			addConnection: {
				frequency: connectToAudioParam(
					oscillator.frequency,
					audioContext,
				),
			},
			outputs: {
				signal: makeNodeOutput(oscillator),
			},
		};
	},
};
