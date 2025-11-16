import type { NodeConfig } from "../nodesConfig";
import { makeTriggerValueOutput } from "../connections";

export const knobDuration: NodeConfig = {
	nodeTypeConfig: {
		type: "knobDuration",
		label: "Knob duration",
		initialWidth: 150,
		inputs: (ports) => [
			ports.time({
				name: "input",
				label: "Duration",
				hidePort: true,
			}),
		],
		outputs: (ports) => [ports.time({ name: "output", label: "Output" })],
	},
	create: () => {
		let duration = 0;
		return {
			updateControl: {
				input: (newDuration: number) => {
					duration = newDuration;
				},
			},
			outputs: {
				output: makeTriggerValueOutput(() => duration),
			},
		};
	},
};
