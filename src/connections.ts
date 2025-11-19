import type { TriggerValue } from "./triggerValue";
import type { Emitter } from "./emitters";
import type { TriggerEvent } from "./events";
import { connect, connectSignal, Param, Signal, type OutputNode } from "tone";
import type { UnitName } from "tone/build/esm/core/type/Units";

// The types of outputs (things that can get out of ports)
export type Output =
	| { type: "triggerValue"; triggerValue: () => number }
	| { type: "node"; node: OutputNode }
	| { type: "emitter"; emitter: Emitter };

export const makeTriggerValueOutput = (triggerValue: () => number): Output => ({
	type: "triggerValue",
	triggerValue,
});

export const makeNodeOutput = (node: OutputNode): Output => ({
	type: "node",
	node,
});

export const makeEmitterOutput = (emitter: Emitter): Output => ({
	type: "emitter",
	emitter,
});

// Each function is a type of input (thing that can go into ports)

type MultiOutput = undefined | Output | MultiOutput[];

const multiConnect =
	<T>(fn: (v: T, output: Output) => void | (() => void)) =>
	(v: T): ((multiOutput: MultiOutput) => () => void) => {
		const result = (multiOutput: MultiOutput) => {
			if (!multiOutput) {
				console.error("No output!");
				return () => {};
			} else if (Array.isArray(multiOutput)) {
				const disposes = multiOutput.map((output) => result(output));
				return () => {
					for (const dispose of disposes) {
						dispose();
					}
				};
			} else {
				return fn(v, multiOutput) || (() => {});
			}
		};
		return result;
	};

// The port expects to receive an audio node
export const connectToAudioNode = multiConnect<OutputNode>((node, output) => {
	switch (output.type) {
		case "triggerValue":
			console.error("cannot connect a boxed value to a node");
			return;
		case "node":
			connect(output.node, node);
			// output.node.connect(node);
			return () => {
				try {
					output.node.disconnect(node);
				} catch {
					// Ignore errors
				}
			};
		case "emitter":
			console.error("cannot connect an emitter to a node");
			return;
	}
});

// The port expects to receive an emitter
export const connectToEmitter = multiConnect<(v: TriggerEvent) => void>(
	(callback, output) => {
		switch (output.type) {
			case "triggerValue":
				console.error("cannot connect a node to an emitter");
				return;
			case "node":
				console.error("cannot connect a node to an emitter");
				return;
			case "emitter":
				return output.emitter.addListener(callback);
		}
	},
);

const applyAudioParamEvent = (
	param: AudioParam | Param<UnitName> | Signal<UnitName>,
	event: TriggerEvent,
) => {
	const { type, data } = event;
	switch (type) {
		case "setValueAtTime":
			param.setValueAtTime(data.value, data.time);
			break;
		case "setTargetAtTime":
			param.setTargetAtTime(data.value, data.time, data.timeConstant);
			break;
		case "linearRampToValueAtTime":
			param.linearRampToValueAtTime(data.value, data.time);
			break;
		case "exponentialRampToValueAtTime":
			param.exponentialRampToValueAtTime(data.value, data.time);
			break;
		case "cancelScheduledValues":
			param.cancelScheduledValues(data.time);
			break;
		case "cancelAndHoldAtTime":
			param.cancelAndHoldAtTime(data.time);
			break;
		default:
			console.error("Unknown ramp type:", type);
			break;
	}
};

// The port is an audio param and can receive both nodes and emitters
export const connectToAudioParam = multiConnect<
	AudioParam | Param<UnitName> | Signal<UnitName>
>((param, output) => {
	param.value = 0;
	switch (output.type) {
		case "triggerValue":
			console.error("Cannot connect a triggerValue to a audioParam");
			return;
		case "node":
			connectSignal(output.node, param);
			return () => {
				try {
					output.node.disconnect(param);
				} catch {
					// Ignore errors
				}
			};
		case "emitter":
			return output.emitter.addListener((event) =>
				applyAudioParamEvent(param, event),
			);
	}
});

export const connectToTriggerValue = multiConnect<TriggerValue>(
	(value, output) => {
		value.set("", 0);
		if (output.type == "triggerValue") {
			return value.set(`${Math.random()}`, output.triggerValue);
		}
	},
);
