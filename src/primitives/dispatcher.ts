import { Emitter } from "../emitters";
import type { NodeConfig } from "../nodesConfig";
import { connectToEmitter, makeEmitterOutput } from "../connections";

export const dispatcher: NodeConfig = {
	nodeTypeConfig: {
		type: "dispatcher",
		label: "Dispatcher",
		inputs: (ports) => [ports.trigger()],
		outputs: (ports) => [
			ports.trigger({ name: "1", label: "1" }),
			ports.trigger({ name: "2", label: "2" }),
			ports.trigger({ name: "3", label: "3" }),
		],
	},
	create: () => {
		const listeners = [new Emitter(), new Emitter(), new Emitter()];
		let i = 0;
		return {
			destroy: () => {},
			addConnection: {
				trigger: connectToEmitter((event) => {
					listeners[i].notify(event);
					i = (i + 1) % listeners.length;
				}),
			},
			outputs: {
				"1": makeEmitterOutput(listeners[0]),
				"2": makeEmitterOutput(listeners[1]),
				"3": makeEmitterOutput(listeners[2]),
			},
		};
	},
};
