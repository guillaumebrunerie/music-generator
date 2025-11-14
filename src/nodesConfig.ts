import type { NodeTypeConfig, PortTypeConfig } from "flume";

import { whiteNoise } from "./primitives/whiteNoise";
import { oscillator } from "./primitives/oscillator";
import { gain } from "./primitives/gain";
import { audioDestination } from "./primitives/audioDestination";
import { key } from "./primitives/key";
import { ramp } from "./primitives/ramp";
import { clock } from "./primitives/clock";
import { filter } from "./primitives/filter";
import { input } from "./primitives/input";
import { output } from "./primitives/output";
import { lfo } from "./primitives/lfo";
import { knob } from "./primitives/knob";
import { piano } from "./primitives/piano";
import { multiply } from "./primitives/multiply";
import { inputSignal } from "./primitives/inputSignal";
import { dispatcher } from "./primitives/dispatcher";
import { sequencer } from "./primitives/sequencer";
import { delayTrigger } from "./primitives/delayTrigger";

export type NodeContext = {
	audioContext: AudioContext;
	nested: boolean;
};

export type LiveNode = {
	/** Destroy the node */
	destroy?: () => void;
	/** Update things with controls (key: name of the input port) */
	updateControl?: Record<string, (data: never, controlId: string) => void>;
	/** Add a connection to a port (key: name of the input port) */
	addConnection?: Record<string, (output: never) => () => void>;
	/** Return an output (key: name of the output port) */
	outputs?: Record<string, unknown>;
};

export type NodeConfig = {
	portTypeConfigs?: PortTypeConfig | PortTypeConfig[];
	/** The Flume configuration for the UI */
	nodeTypeConfig: NodeTypeConfig;
	/** Create the live node in the AudioContext */
	create: (context: NodeContext) => LiveNode;
};

export const baseNodeConfigs: Record<string, NodeConfig> = {
	audioDestination,
	oscillator,
	lfo, // Merge with oscillator
	whiteNoise,
	gain, // Merge with multiply?
	multiply,
	ramp,
	clock,
	filter,
	input,
	inputSignal, // Do we need both?
	output,
	dispatcher,
	sequencer,
	delayTrigger,
	piano,
	knob,
	key, // Kinda useless?
};
