import type { NodeConfig } from "../nodesConfig";
import {
	connectToAudioNode,
	connectToAudioParam,
	makeNodeOutput,
} from "../connections";

export const gain: NodeConfig = {
	nodeTypeConfig: {
		type: "gain",
		label: "Gain",
		initialWidth: 150,
		inputs: (ports) => [
			ports.signal({ name: "input", label: "Input" }),
			ports.gain({ name: "gain", label: "Gain" }),
		],
		outputs: (ports) => [ports.signal({ name: "output", label: "Output" })],
	},
	create: ({ audioContext }) => {
		const gain = audioContext.createGain();
		return {
			destroy: () => {
				gain.disconnect();
			},
			updateControl: {
				gain: (value: number) => {
					gain.gain.value = value;
				},
			},
			addConnection: {
				input: connectToAudioNode(gain),
				gain: connectToAudioParam(gain.gain),
			},
			outputs: {
				output: makeNodeOutput(gain),
			},
		};
	},
};
