import type { NodeConfig } from "../nodesConfig";
import { connectToAudioNode, makeNodeOutput } from "../connections";
import { FrequencyShifter } from "tone";

export const frequencyShifter: NodeConfig = {
	nodeTypeConfig: {
		type: "frequencyShifter",
		label: "Frequency shifter",
		initialWidth: 150,
		inputs: (ports) => [
			ports.signal({ name: "input", label: "Input" }),
			ports.frequency({ name: "shift", label: "Frequency shift" }),
		],
		outputs: (ports) => [ports.signal({ name: "output", label: "Output" })],
	},
	create: () => {
		const frequencyShifter = new FrequencyShifter();
		return {
			destroy: () => {
				frequencyShifter.dispose();
			},
			updateControl: {
				shift: (value: number) => {
					frequencyShifter.frequency.value = value;
				},
			},
			addConnection: {
				input: connectToAudioNode(frequencyShifter.input),
			},
			outputs: {
				output: makeNodeOutput(frequencyShifter.output),
			},
		};
	},
};
