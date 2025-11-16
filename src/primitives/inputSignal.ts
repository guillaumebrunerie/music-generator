import type { NodeConfig } from "../nodesConfig";
import { portForType, portForTypeWithoutControls } from "../utils";
import { connectToAudioParam, makeNodeOutput } from "../connections";

export const inputSignal: NodeConfig = {
	nodeTypeConfig: {
		type: "inputSignal",
		label: "Input signal",
		initialWidth: 150,
		inputs: (ports) => (inputData) => {
			return [
				ports.string({ name: "name", label: "Name" }),
				ports.type(),
				...portForTypeWithoutControls(ports, inputData.type?.type, {
					name: "input",
				}),
			];
		},
		outputs: (ports) => (inputData) => {
			return [
				...portForType(ports, inputData.type?.type, {
					name: "output",
				}),
			];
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
