import { Colors, Controls } from "flume";
import { Emitter } from "../emitters";
import type { NodeConfig } from "../nodesConfig";
import {
	connectToBoxedValue,
	connectToEmitter,
	makeEmitterOutput,
} from "../connections";
import { makeBoxedValue } from "../boxedValue";

export const ramp: NodeConfig = {
	portTypeConfigs: {
		type: "rampType",
		name: "rampType",
		label: "Type",
		hidePort: true,
		color: Colors.grey,
		controls: [
			Controls.select({
				name: "type",
				label: "Type",
				options: [
					{ value: "frequency", label: "Frequency" },
					{ value: "gain", label: "Gain" },
					{ value: "time", label: "Duration" },
				],
				defaultValue: "gain",
			}),
		],
	},
	nodeTypeConfig: {
		type: "ramp",
		label: "Ramp",
		inputs: (ports) => {
			return [
				ports.rampType(),
				ports.trigger(),
				ports.time({ name: "duration", label: "Duration" }),
				ports.value({ name: "input", label: "Value" }),
			];
		},
		outputs: (ports) => {
			return [
				ports.value({ name: "output", label: "Output" }),
				ports.trigger({ name: "onDone", label: "On done" }),
			];
		},
	},
	create: () => {
		const output = new Emitter();
		const onDone = new Emitter();
		const duration = makeBoxedValue(0);
		const value = makeBoxedValue(1);
		return {
			destroy: () => {
				duration.destroy();
			},
			updateControl: {
				duration: (newDuration: number) => {
					duration.set(newDuration);
				},
				input: (newValue: number) => {
					value.set(newValue);
				},
			},
			addConnection: {
				trigger: connectToEmitter(({ time }) => {
					output.notify({
						type: "linearRamp",
						// value.get() > 0 ? "exponentialRamp" : "linearRamp",
						value: value.get(),
						time: time + duration.get(),
					});
					onDone.notify({ time: time + duration.get() });
				}),
				duration: connectToBoxedValue(duration),
				input: connectToBoxedValue(value),
			},
			outputs: {
				output: makeEmitterOutput(output),
				onDone: makeEmitterOutput(onDone),
			},
		};
	},
};
