import { Emitter } from "../emitters";
import type { NodeConfig } from "../nodesConfig";
import { connectToEmitter, makeEmitterOutput } from "../connections";

export const sequencer: NodeConfig = {
	nodeTypeConfig: {
		type: "sequencer",
		label: "Sequencer",
		initialWidth: 150,
		inputs: (ports) => [ports.trigger(), ports.string()],
		outputs: (ports) => [
			ports.trigger({ name: "C", label: "C" }),
			ports.trigger({ name: "D", label: "D" }),
			ports.trigger({ name: "E", label: "E" }),
			ports.trigger({ name: "-", label: "-" }),
		],
	},
	create: () => {
		const listeners = {
			C: new Emitter(),
			D: new Emitter(),
			E: new Emitter(),
			"-": new Emitter(),
		};
		let melody = "";
		let i = 0;
		return {
			destroy: () => {},
			updateControl: {
				string: (newValue: string) => {
					melody = newValue;
					i = 0;
				},
			},
			addConnection: {
				trigger: connectToEmitter((event) => {
					const listener =
						listeners[melody[i] as keyof typeof listeners];
					listener.notify(event);
					i = (i + 1) % melody.length;
				}),
			},
			outputs: {
				C: makeEmitterOutput(listeners.C),
				D: makeEmitterOutput(listeners.D),
				E: makeEmitterOutput(listeners.E),
				"-": makeEmitterOutput(listeners["-"]),
			},
		};
	},
};
