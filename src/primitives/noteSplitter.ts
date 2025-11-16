import { Emitter } from "../emitters";
import type { NodeConfig } from "../nodesConfig";
import {
	connectToEmitter,
	makeEmitterOutput,
	makeNodeOutput,
} from "../connections";

export const noteSplitter: NodeConfig = {
	nodeTypeConfig: {
		type: "noteSplitter",
		label: "Note splitter",
		initialWidth: 150,
		inputs: (ports) => [ports.trigger({ name: "input", label: "Input" })],
		outputs: (ports) => [
			ports.signal({ name: "frequency", label: "Frequency" }),
			ports.trigger({ name: "keyDown", label: "Key down" }),
			ports.trigger({ name: "keyUp", label: "Key up" }),
		],
	},
	create: ({ audioContext }) => {
		const frequency = audioContext.createConstantSource();
		frequency.offset.value = 0;
		frequency.start();
		const keyDown = new Emitter();
		const keyUp = new Emitter();
		return {
			destroy: () => {
				frequency.stop();
				frequency.disconnect();
			},
			addConnection: {
				input: connectToEmitter(({ type, data }) => {
					switch (type) {
						case "noteOn": {
							frequency.offset.value = data.frequency;
							keyDown.notify({
								type: "trigger",
								data: { time: data.time },
							});
							return;
						}
						case "noteOff": {
							frequency.offset.value = data.frequency;
							keyUp.notify({
								type: "trigger",
								data: { time: data.time },
							});
							return;
						}
						default:
							console.error(
								`Invalid event '${type}' in note splitter.`,
							);
					}
				}),
			},
			outputs: {
				frequency: makeNodeOutput(frequency),
				keyDown: makeEmitterOutput(keyDown),
				keyUp: makeEmitterOutput(keyUp),
			},
		};
	},
};
