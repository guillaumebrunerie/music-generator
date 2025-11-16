import type { NodeConfig } from "../nodesConfig";
import { connectToEmitter, makeEmitterOutput } from "../connections";
import { Emitter } from "../emitters";

export const inputTrigger: NodeConfig = {
	nodeTypeConfig: {
		type: "inputTrigger",
		label: "Input trigger",
		initialWidth: 150,
		inputs: (ports) => [
			ports.string({ name: "name", label: "Name" }),
			ports.type(),
			ports.trigger({ name: "input", label: "Input" }),
		],
		outputs: (ports) => [
			ports.trigger({ name: "output", label: "Output" }),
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
