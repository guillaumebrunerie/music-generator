import { Param } from "tone";
import { connectToAudioParam, makeNodeOutput } from "../connections";
import type { NodeConfig } from "../nodesConfig";

export const outputSignal: NodeConfig = {
	nodeTypeConfig: {
		type: "outputSignal",
		label: "Output signal",
		initialWidth: 150,
		inputs: (ports) => [
			ports.string({ name: "name", label: "Name" }),
			ports.type(),
			ports.audioParam({ name: "input", label: "Input" }),
		],
		outputs: (ports) => [
			ports.signal({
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
				input: connectToAudioParam(new Param(output.offset)),
			},
			outputs: {
				output: makeNodeOutput(output),
			},
		};
	},
};
