import { Controls } from "flume";
import { Emitter } from "../emitters";
import type { NodeConfig } from "../nodesConfig";
import {
	connectToEmitter,
	connectToTriggerValue,
	makeEmitterOutput,
} from "../connections";
import { makeTriggerValue } from "../triggerValue";
import type { EventType, TriggerEvent } from "../events";

export const ramp: NodeConfig = {
	portTypeConfigs: {
		type: "rampType",
		name: "rampType",
		label: "Type",
		hidePort: true,
		controls: [
			Controls.select({
				name: "type",
				label: "Type",
				options: [
					// { value: "linearRampTo", label: "Linear ramp to" },
					{ value: "setValueAtTime", label: "Set value at time" },
					{ value: "setTargetAtTime", label: "Set target at time" },
					{
						value: "linearRampToValueAtTime",
						label: "Linear ramp to value at time",
					},
					{
						value: "exponentialRampToValueAtTime",
						label: "Exponential ramp to value at time",
					},
					{
						value: "cancelScheduledValues",
						label: "Cancel scheduled values",
					},
					{
						value: "cancelAndHoldAtTime",
						label: "Cancel and hold at time",
					},
				],
				defaultValue: "linearRampToValueAtTime",
			}),
		],
	},
	nodeTypeConfig: {
		type: "ramp",
		label: "Ramp",
		initialWidth: 150,
		inputs: (ports) => (inputData) => {
			const getInputs = (rampType: EventType | undefined) => {
				switch (rampType) {
					// case "linearRampTo":
					// 	return [
					// 		ports.value({ name: "value", label: "Value" }),
					// 		ports.time({ name: "duration", label: "Duration" }),
					// 		ports.time({ name: "time", label: "Start time" }),
					// 	];
					case "setValueAtTime":
						return [
							ports.value({ name: "value", label: "Value" }),
							ports.time({ name: "time", label: "Start time" }),
						];
					case "setTargetAtTime":
						return [
							ports.value({ name: "value", label: "Target" }),
							ports.time({ name: "time", label: "Start time" }),
							ports.time({
								name: "timeConstant",
								label: "Time constant",
							}),
						];
					case "linearRampToValueAtTime":
						return [
							ports.value({ name: "value", label: "Value" }),
							ports.time({ name: "time", label: "End time" }),
						];
					case "exponentialRampToValueAtTime":
						return [
							ports.value({ name: "value", label: "Value" }),
							ports.time({ name: "time", label: "End time" }),
						];
					case "cancelScheduledValues":
						return [
							ports.time({ name: "time", label: "Start time" }),
						];
					case "cancelAndHoldAtTime":
						return [
							ports.time({ name: "time", label: "Cancel time" }),
						];
				}
				console.error(`Unknown ramp type: ${rampType}`);
				return [];
			};
			return [
				ports.rampType(),
				ports.trigger({ name: "input", label: "Trigger" }),
				...getInputs(inputData?.rampType?.type),
			];
		},
		outputs: (ports) => [
			ports.trigger({ name: "output", label: "Output" }),
		],
	},
	create: () => {
		const output = new Emitter();
		const rampType: { type: EventType } = {
			type: "linearRampToValueAtTime",
		};
		const value = makeTriggerValue();
		const time = makeTriggerValue();
		const duration = makeTriggerValue();
		const timeConstant = makeTriggerValue();
		return {
			updateControl: {
				rampType: (newType: EventType) => {
					rampType.type = newType;
				},
				value: (newValue: number) => {
					value.set("", newValue);
				},
				time: (newTime: number) => {
					time.set("", newTime);
				},
				duration: (newDuration: number) => {
					duration.set("", newDuration);
				},
				timeConstant: (newTimeConstant: number) => {
					timeConstant.set("", newTimeConstant);
				},
			},
			addConnection: {
				input: connectToEmitter(({ type, data }) => {
					switch (type) {
						case "trigger":
							output.notify({
								type: rampType.type,
								data: {
									value: value.getTotal(),
									time: data.time + time.getTotal(),
									timeConstant: timeConstant.getTotal(),
									duration: duration.getTotal(),
								},
							} as TriggerEvent);
					}
				}),
				value: connectToTriggerValue(value),
				time: connectToTriggerValue(time),
				rampDuration: connectToTriggerValue(duration),
				timeConstant: connectToTriggerValue(timeConstant),
			},
			outputs: {
				output: makeEmitterOutput(output),
			},
		};
	},
};
