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
		inputs: (ports) => [ports.sound(), ports.gain()],
		outputs: (ports) => [ports.sound()],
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
				sound: connectToAudioNode(gain),
				gain: connectToAudioParam(gain.gain, audioContext),
			},
			outputs: {
				sound: makeNodeOutput(gain),
			},
		};
	},
};
