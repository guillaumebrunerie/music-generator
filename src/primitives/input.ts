import type { NodeConfig } from "../nodesConfig";
import { portForType } from "../utils";
import { makeTriggerValueOutput } from "../connections";

export const input: NodeConfig = {
	nodeTypeConfig: {
		type: "input",
		label: "Input",
		initialWidth: 150,
		inputs: (ports) => (inputData) => [
			ports.string({ name: "name", label: "Name" }),
			ports.type(),
			...portForType(ports, inputData.type?.type, {
				name: "input",
				label: "Input",
			}),
		],
		outputs: (ports) => (inputData) => [
			...portForType(ports, inputData.type?.type, {
				name: "output",
				label: "Output",
			}),
		],
	},
	create: () => {
		let value = 0;
		return {
			updateControl: {
				input: (newValue: number) => {
					value = newValue;
				},
			},
			outputs: {
				output: makeTriggerValueOutput(() => value),
			},
		};
	},
};
