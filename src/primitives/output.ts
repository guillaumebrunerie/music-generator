import { connectToEmitter, makeEmitterOutput } from "../connections";
import { Emitter } from "../emitters";
import type { NodeConfig } from "../nodesConfig";
import { portForType } from "../utils";

export const output: NodeConfig = {
	nodeTypeConfig: {
		type: "output",
		label: "Output",
		initialWidth: 150,
		inputs: (ports) => (inputData) => [
			ports.string({ name: "name", label: "Name" }),
			ports.type(),
			...portForType(ports, inputData.type?.type, { name: "input" }),
		],
		outputs: (ports) => [
			ports.audioParam({
				name: "output",
				label: "Output",
				hidePort: true,
			}),
		],
	},
	create: () => {
		const output = new Emitter();
		return {
			addConnection: {
				input: connectToEmitter((event) => {
					output.notify(event);
				}),
			},
			outputs: {
				output: makeEmitterOutput(output),
			},
		};
	},
};
