import type { NodeConfig } from "../nodesConfig";
import { makeNodeOutput } from "../connections";

export const knobNote: NodeConfig = {
	nodeTypeConfig: {
		type: "knobNote",
		label: "Knob note",
		initialWidth: 150,
		inputs: (ports) => [
			ports.frequency({
				name: "note",
				label: "Note",
				hidePort: true,
			}),
		],
		outputs: (ports) => [ports.signal({ name: "output", label: "Output" })],
	},
	create: ({ audioContext }) => {
		const frequency = audioContext.createConstantSource();
		frequency.offset.value = 0;
		frequency.start();
		return {
			destroy: () => {
				frequency.stop();
				frequency.disconnect();
			},
			updateControl: {
				note: (newFrequency: number) => {
					frequency.offset.value = newFrequency;
				},
			},
			outputs: {
				output: makeNodeOutput(frequency),
			},
		};
	},
};
