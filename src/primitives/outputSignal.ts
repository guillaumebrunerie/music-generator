import { connectToAudioParam, makeNodeOutput } from "../connections";
import type { NodeConfig } from "../nodesConfig";
import { portForType } from "../utils";

export const outputSignal: NodeConfig = {
	nodeTypeConfig: {
		type: "outputSignal",
		label: "Output signal",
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
	create: ({ audioContext }) => {
		const output = audioContext.createConstantSource();
		output.offset.value = 0;
		output.start();
		return {
			destroy: () => {
				output.stop();
				output.disconnect();
			},
			addConnection: {
				input: connectToAudioParam(output.offset),
			},
			outputs: {
				output: makeNodeOutput(output),
			},
		};
	},
};
