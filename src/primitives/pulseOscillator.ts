import type { NodeConfig } from "../nodesConfig";
import { connectToAudioParam, makeNodeOutput } from "../connections";
import { PulseOscillator } from "tone";

export const pulseOscillator: NodeConfig = {
	nodeTypeConfig: {
		type: "pulseOscillator",
		label: "Pulse oscillator",
		initialWidth: 150,
		inputs: (ports) => [
			ports.frequency({ name: "frequency", label: "Frequency" }),
			ports.audioParam({ name: "detune", label: "Detune" }),
			ports.gain({ name: "dutyCycle", label: "Duty cycle" }),
		],
		outputs: (ports) => [ports.signal({ name: "output", label: "Output" })],
	},
	create: () => {
		const oscillator = new PulseOscillator();
		oscillator.start();
		return {
			destroy: () => {
				oscillator.dispose();
			},
			updateControl: {
				frequency: (frequency: number) => {
					oscillator.frequency.value = frequency;
				},
				detune: (newDetune: number) => {
					oscillator.detune.value = newDetune;
				},
				dutyCycle: (value: number) => {
					oscillator.width.value = value * 2 - 1;
				},
			},
			addConnection: {
				frequency: connectToAudioParam(oscillator.frequency),
				detune: connectToAudioParam(oscillator.detune),
				dutyCycle: connectToAudioParam(oscillator.width),
			},
			outputs: {
				output: makeNodeOutput(oscillator),
			},
		};
	},
};
