import {
	FlumeConfig,
	RootEngine,
	type NodeMap,
	type NodeResolver,
	type PortResolver,
} from "flume";
import { Oscillator } from "./core/primitives/Oscillator";
import { Gain } from "./core/primitives/Gain";
import type { MyAudioNode } from "./core/jsx-runtime";
import { WhiteNoise } from "./core/primitives/WhiteNoise";
import { Filter } from "./core/primitives/Filter";

const resolvePorts: PortResolver = (portType, data) => {
	return data[portType];
};

const convertComponent = <T>(
	Component: (props: T, ctx: AudioContext) => MyAudioNode,
	props: (ctx: AudioContext) => T,
) => {
	return {
		sound: (ctx: AudioContext) => Component(props(ctx), ctx),
	};
};

const resolveNodes: NodeResolver = (node, inputValues) => {
	switch (node.type) {
		case "oscillator":
			return convertComponent(Oscillator, () => ({
				type: inputValues.type,
				frequency: inputValues.frequency,
			}));
		case "whiteNoise":
			return convertComponent(WhiteNoise, () => {});
		case "gain":
			return convertComponent(Gain, (ctx) => ({
				gain: inputValues.gain,
				children: inputValues.sound.map((s) => s(ctx)),
			}));
		case "filter":
			return convertComponent(Filter, (ctx) => ({
				type: inputValues.type,
				frequency: inputValues.frequency,
				q: inputValues.q,
				gain: inputValues.gain,
				children: inputValues.sound.map((s) => s(ctx)),
			}));
		case "linearRamp": {
			const time = inputValues.time.reduce((a, b) => a + b, 0);
			return {
				[inputValues.type]: {
					type: "linearRamp",
					at: time,
					from: inputValues.source,
					value: inputValues.target,
				},
				time,
			};
		}
		case "input": {
			let output = inputValues.input;
			if (inputValues.type == "time") {
				output = output.reduce((a, b) => a + b, 0);
			}
			return { output };
		}
		case "key": {
			return;
		}
		case "custom1": {
			// TODO
			break;
		}
		default:
			throw new Error(`Unknown node type: ${node.type}`);
	}
};

export const engine = (config: FlumeConfig) =>
	new RootEngine(config, resolvePorts, resolveNodes);

export const resolveRootNode = (
	configs: Record<string, FlumeConfig>,
	nodeMaps: Record<string, NodeMap>,
	nodeMapName: string,
	ctx: AudioContext,
) => {
	const engine = new RootEngine(
		configs[nodeMapName],
		resolvePorts,
		resolveNodes,
	);
	return engine.resolveRootNode(nodeMaps[nodeMapName], { context: ctx });
};
