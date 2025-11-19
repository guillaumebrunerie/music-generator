import type { NodeConfig } from "../nodesConfig";
import { connectToAudioParam, makeNodeOutput } from "../connections";

export const inputValue: NodeConfig = {
	nodeTypeConfig: {
		type: "inputValue",
		label: "Input value",
		initialWidth: 150,
		inputs: (ports) => {
			return [
				ports.string({ name: "name", label: "Name" }),
				ports.type(),
				ports.value({ name: "input", label: "Input" }),
			];
		},
		outputs: (ports) => {
			return [ports.value({ name: "output", label: "Output" })];
		},
	},
	create: ({ audioContext }) => {
		const value = audioContext.createConstantSource();
		value.offset.value = 0;
		value.start();
		return {
			destroy: () => {
				value.stop();
				value.disconnect();
			},
			updateControl: {
				input: (newValue: number) => {
					value.offset.value = newValue;
				},
			},
			addConnection: {
				input: connectToAudioParam(value.offset),
			},
			outputs: {
				output: makeNodeOutput(value),
			},
		};
	},
};
