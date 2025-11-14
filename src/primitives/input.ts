import { makeBoxedValue } from "../boxedValue";
import type { NodeConfig } from "../nodesConfig";
import { portForType, portForTypeWithoutControls } from "../utils";
import { connectToBoxedValue, makeBoxedValueOutput } from "../connections";

export const input: NodeConfig = {
	nodeTypeConfig: {
		type: "input",
		label: "Input",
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
	create: () => {
		const value = makeBoxedValue(0);
		return {
			destroy: () => {
				value.destroy();
			},
			updateControl: {
				input: (newValue: number) => {
					value.set(newValue);
				},
			},
			addConnection: {
				input: connectToBoxedValue(value),
			},
			outputs: {
				output: makeBoxedValueOutput(value),
			},
		};
	},
};
