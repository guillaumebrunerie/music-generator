import { Emitter } from "../emitters";
import type { NodeConfig } from "../nodesConfig";
import {
	connectToEmitter,
	connectToTriggerValue,
	makeEmitterOutput,
} from "../connections";
import { makeTriggerValue } from "../triggerValue";
import type { TriggerEvent } from "../events";

export const delayTrigger: NodeConfig = {
	nodeTypeConfig: {
		type: "delayTrigger",
		label: "Delay trigger",
		initialWidth: 150,
		inputs: (ports) => [
			ports.trigger({ name: "input", label: "Input" }),
			ports.time({ name: "delay", label: "Delay" }),
		],
		outputs: (ports) => [
			ports.trigger({ name: "output", label: "Output" }),
		],
	},
	create: () => {
		const output = new Emitter();
		const delay = makeTriggerValue();
		return {
			updateControl: {
				delay: (newDelay: number) => {
					delay.set("", newDelay);
				},
			},
			addConnection: {
				input: connectToEmitter(({ type, data }) => {
					output.notify({
						type,
						data: {
							...data,
							time: data.time + delay.getTotal(),
						},
					} as TriggerEvent);
				}),
				delay: connectToTriggerValue(delay),
			},
			outputs: {
				output: makeEmitterOutput(output),
			},
		};
	},
};
