import type { NodeConfig } from "../nodesConfig";
import { portForType } from "../utils";
import { connectToArray, makeArrayOutput, type Output } from "../connections";

export const output: NodeConfig = {
	nodeTypeConfig: {
		type: "output",
		label: "Output",
		inputs: (ports) => (inputData) => {
			return [
				ports.string({ name: "name", label: "Name" }),
				ports.type(),
				...portForType(ports, inputData.type?.type, { name: "output" }),
			];
		},
		outputs: (ports) => (inputData) => [
			...portForType(ports, inputData.type?.type, {
				name: "output",
				hidePort: true,
			}),
		],
	},
	create: () => {
		const output: Output[] = [];
		return {
			addConnection: {
				output: connectToArray(output),
			},
			outputs: {
				output: makeArrayOutput(output),
			},
		};
	},
};
