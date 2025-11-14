import type { NodeConfig } from "../nodesConfig";
import {
	connectToAudioNode,
	connectToAudioParam,
	makeNodeOutput,
} from "../connections";

export const multiply: NodeConfig = {
	nodeTypeConfig: {
		type: "multiply",
		label: "Multiply",
		inputs: (ports) => [
			ports.signal({ name: "a" }),
			ports.signal({ name: "b" }),
		],
		outputs: (ports) => [ports.signal()],
	},
	create: ({ audioContext }) => {
		const output = audioContext.createGain();
		output.gain.value = 0;
		return {
			destroy: () => {
				output.disconnect();
			},
			updateControl: {
				a: () => {
					// throw new Error("Not implemented");
				},
				b: (newValueB: number) => {
					output.gain.value = newValueB;
				},
			},
			addConnection: {
				a: connectToAudioNode(output),
				b: connectToAudioParam(output.gain, audioContext),
			},
			outputs: {
				signal: makeNodeOutput(output),
			},
		};
	},
};
