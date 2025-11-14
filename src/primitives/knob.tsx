import { makeBoxedValue } from "../boxedValue";
import type { NodeConfig } from "../nodesConfig";
import { makeBoxedValueOutput } from "../connections";

export const knob: NodeConfig = {
	nodeTypeConfig: {
		type: "knob",
		label: "Knob",
		inputs: (ports) => {
			return [ports.value()];
		},
		outputs: (ports) => {
			return [ports.value()];
		},
	},
	create: () => {
		const value = makeBoxedValue(0);
		return {
			destroy: () => {
				value.destroy();
			},
			updateControl: {
				value: (newValue: number) => {
					value.set(newValue);
				},
			},
			outputs: {
				value: makeBoxedValueOutput(value),
			},
		};
	},
};
