import type { NodeConfig } from "../nodesConfig";
import { makeNodeOutput } from "../connections";

export const knobValue: NodeConfig = {
	nodeTypeConfig: {
		type: "knobValue",
		label: "Knob value",
		initialWidth: 150,
		inputs: (ports) => [
			ports.value({ name: "input", label: "Value", hidePort: true }),
		],
		outputs: (ports) => [ports.signal({ name: "output", label: "Output" })],
	},
	create: ({ audioContext }) => {
		const value = audioContext.createConstantSource();
		value.offset.value = 0;
		value.start();
		return {
			destroy: () => {
				value.stop();
				value.disconnect();
			},
			updateControl: {
				input: (newValue: number) => {
					value.offset.value = newValue;
				},
			},
			outputs: {
				output: makeNodeOutput(value),
			},
		};
	},
};
