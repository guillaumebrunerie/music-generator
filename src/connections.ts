import type { BoxedValue } from "./boxedValue";
import type { Emitter, ValueEvent } from "./emitters";

// outputs: value, node, emitter
// inputs: value, node, emitter, audio param

// The types of outputs (things that can get out of ports)
export type Output =
	| { type: "boxedValue"; boxedValue: BoxedValue }
	| { type: "node"; node: AudioNode }
	| {
			type: "emitter";
			emitter: Emitter;
	  }
	| { type: "array"; connections: Output[] };

export const makeBoxedValueOutput = (boxedValue: BoxedValue): Output => ({
	type: "boxedValue",
	boxedValue,
});

export const makeNodeOutput = (node: AudioNode): Output => ({
	type: "node",
	node,
});

export const makeEmitterOutput = (emitter: Emitter): Output => ({
	type: "emitter",
	emitter,
});

export const makeArrayOutput = (connections: Output[]): Output => ({
	type: "array",
	connections,
});

// Each function is a type of input (thing that can go into ports)

// The port expects to receive a boxed value
export const connectToBoxedValue =
	(boxedValue: BoxedValue) =>
	(output: Output): (() => void) => {
		switch (output.type) {
			case "boxedValue":
				boxedValue.set(output.boxedValue.get());
				return connectToBoxedValue(boxedValue)({
					type: "emitter",
					emitter: output.boxedValue.emitter,
				});
			case "node":
				console.error("cannot connect a node to an boxedValue");
				return () => {};
			case "emitter":
				return output.emitter.addListener((event) => {
					boxedValue.emitter.notify(event);
				});
			case "array": {
				const disposers = output.connections.map((connection) =>
					connectToBoxedValue(boxedValue)(connection),
				);
				return () => {
					disposers.forEach((dispose) => dispose());
				};
			}
		}
	};

// The port expects to receive an audio node
export const connectToAudioNode =
	(node: AudioNode) =>
	(output: Output): (() => void) => {
		switch (output.type) {
			case "boxedValue":
				console.error("cannot connect a boxed value to a node");
				return () => {};
			case "node":
				output.node.connect(node);
				return () => {
					try {
						output.node.disconnect(node);
					} catch {
						// Ignore errors
					}
				};
			case "emitter":
				console.error("cannot connect an emitter to a node");
				return () => {};
			case "array": {
				const disposers = output.connections.map((connection) =>
					connectToAudioNode(node)(connection),
				);
				return () => {
					disposers.forEach((dispose) => dispose());
				};
			}
		}
	};

// The port expects to receive an emitter
export const connectToEmitter =
	(callback: (v: ValueEvent) => void) =>
	(output: Output): (() => void) => {
		switch (output.type) {
			case "boxedValue":
				return output.boxedValue.emitter.addListener(callback);
			case "node":
				throw new Error("cannot connect a node to an emitter");
			case "emitter":
				return output.emitter.addListener(callback);
			case "array": {
				const disposers = output.connections.map((connection) =>
					connectToEmitter(callback)(connection),
				);
				return () => {
					disposers.forEach((dispose) => dispose());
				};
			}
		}
	};

// The port is an audio param and can receive both nodes and emitters
export const connectToAudioParam =
	(param: AudioParam, context: AudioContext) =>
	(output: Output): (() => void) => {
		if (!output) {
			return () => {};
		}
		const oldValue = param.value;
		let connections = 0;
		param.value = 0;
		switch (output.type) {
			case "boxedValue":
				param.value = output.boxedValue.get();
				return connectToAudioParam(
					param,
					context,
				)({
					type: "emitter",
					emitter: output.boxedValue.emitter,
				});
			case "node":
				output.node.connect(param);
				connections++;
				return () => {
					try {
						output.node.disconnect(param);
						connections--;
						if (connections == 0) {
							param.value = oldValue;
						}
					} catch {
						// Ignore errors
					}
				};
			case "emitter":
				return output.emitter.addListener((event) => {
					const { type, value, time } = event;
					if (value === undefined) {
						return;
					}
					switch (type) {
						case "setValue":
							param.setValueAtTime(value, context.currentTime);
							break;
						case "linearRamp":
							param.setValueAtTime(
								param.value,
								context.currentTime,
							);
							if (time > 0) {
								param.linearRampToValueAtTime(value, time);
							}
							break;
						case "exponentialRamp":
							param.setValueAtTime(
								param.value,
								context.currentTime,
							);
							param.exponentialRampToValueAtTime(value, time);
							break;
					}
				});
			case "array": {
				const disposers = output.connections.map(
					connectToAudioParam(param, context),
				);
				return () => {
					disposers.forEach((dispose) => dispose());
				};
			}
		}
	};

// The port is an array?
export const connectToArray =
	(array: Output[]) =>
	(output: Output): (() => void) => {
		array.push(output);
		return () => {
			const index = array.indexOf(output);
			if (index !== -1) {
				array.splice(index, 1);
			}
		};
	};

export const combine =
	(...array: ((output: Output) => () => void)[]) =>
	(output: Output) => {
		const disposers = array.map((fn) => fn(output));
		return () => {
			disposers.forEach((dispose) => dispose());
		};
	};
