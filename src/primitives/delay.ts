import type { NodeConfig } from "../nodesConfig";
import {
	connectToAudioNode,
	connectToAudioParam,
	makeNodeOutput,
} from "../connections";

export const delay: NodeConfig = {
	nodeTypeConfig: {
		type: "delay",
		label: "Delay",
		initialWidth: 150,
		inputs: (ports) => [
			ports.signal({ name: "input", label: "Input" }),
			ports.time({ name: "delay", label: "Delay" }),
		],
		outputs: (ports) => [ports.signal({ name: "output", label: "Output" })],
	},
	create: ({ audioContext }) => {
		const delay = audioContext.createDelay(10);
		return {
			destroy: () => {
				delay.disconnect();
			},
			updateControl: {
				delay: (newDelay: number) => {
					if (newDelay > 0 && newDelay <= delay.delayTime.maxValue) {
						delay.delayTime.value = newDelay;
					}
				},
			},
			addConnection: {
				input: connectToAudioNode(delay),
				// delay: connectToAudioParam(delay.delayTime),
			},
			outputs: {
				output: makeNodeOutput(delay),
			},
		};
	},
};
