import { Emitter } from "../emitters";
import type { NodeConfig } from "../nodesConfig";
import { connectToEmitter, makeEmitterOutput } from "../connections";

export const dispatcher: NodeConfig = {
	nodeTypeConfig: {
		type: "dispatcher",
		label: "Dispatcher",
		initialWidth: 150,
		inputs: (ports) => [ports.trigger({ name: "input", label: "Input" })],
		outputs: (ports) => [
			ports.trigger({ name: "output1", label: "Output 1" }),
			ports.trigger({ name: "output2", label: "Output 2" }),
			ports.trigger({ name: "output3", label: "Output 3" }),
		],
	},
	create: () => {
		const listeners = [new Emitter(), new Emitter(), new Emitter()];
		let i = 0;
		return {
			destroy: () => {},
			addConnection: {
				input: connectToEmitter((event) => {
					listeners[i].notify(event);
					i = (i + 1) % listeners.length;
				}),
			},
			outputs: {
				output1: makeEmitterOutput(listeners[0]),
				output2: makeEmitterOutput(listeners[1]),
				output3: makeEmitterOutput(listeners[2]),
			},
		};
	},
};
