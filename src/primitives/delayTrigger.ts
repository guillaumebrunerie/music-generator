import { Emitter } from "../emitters";
import type { NodeConfig } from "../nodesConfig";
import {
	connectToBoxedValue,
	connectToEmitter,
	makeEmitterOutput,
} from "../connections";
import { makeBoxedValue } from "../boxedValue";

export const delayTrigger: NodeConfig = {
	nodeTypeConfig: {
		type: "delayTrigger",
		label: "Delay trigger",
		inputs: (ports) => [
			ports.trigger(),
			ports.time({ name: "delay", label: "Delay" }),
		],
		outputs: (ports) => [ports.trigger()],
	},
	create: () => {
		const output = new Emitter();
		const delay = makeBoxedValue(0);
		return {
			destroy: () => {
				delay.destroy();
			},
			updateControl: {
				delay: (newDelay: number) => {
					delay.set(newDelay);
				},
			},
			addConnection: {
				trigger: connectToEmitter(({ time }) => {
					output.notify({ time: time + delay.get() });
				}),
				delay: connectToBoxedValue(delay),
			},
			outputs: {
				trigger: makeEmitterOutput(output),
			},
		};
	},
};
