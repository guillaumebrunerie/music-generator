import type { NodeConfig } from "../nodesConfig";
import { makeNodeOutput } from "../connections";

export const knobGain: NodeConfig = {
	nodeTypeConfig: {
		type: "knobGain",
		label: "Knob gain",
		initialWidth: 150,
		inputs: (ports) => [
			ports.gain({ name: "gain", label: "Gain", hidePort: true }),
		],
		outputs: (ports) => [ports.signal({ name: "output", label: "Output" })],
	},
	create: ({ audioContext }) => {
		const gain = audioContext.createConstantSource();
		gain.offset.value = 0;
		gain.start();
		return {
			destroy: () => {
				gain.stop();
				gain.disconnect();
			},
			updateControl: {
				gain: (newGain: number) => {
					gain.offset.value = newGain;
				},
			},
			outputs: {
				output: makeNodeOutput(gain),
			},
		};
	},
};
