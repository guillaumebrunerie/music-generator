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
import { knobValue } from "./primitives/knobValue";
import { piano } from "./primitives/piano";
import { inputSignal } from "./primitives/inputSignal";
import { dispatcher } from "./primitives/dispatcher";
import { sequencer } from "./primitives/sequencer";
import { delayTrigger } from "./primitives/delayTrigger";
import { knobNote } from "./primitives/knobNote";
import { knobDetune } from "./primitives/knobDetune";
import { knobGain } from "./primitives/knobGain";
import { knobLFO } from "./primitives/knobLFO";
import { knobQ } from "./primitives/knobQ";
import { noteSplitter } from "./primitives/noteSplitter";
import { inputTrigger } from "./primitives/inputTrigger";
import { outputSignal } from "./primitives/outputSignal";
import { knobDuration } from "./primitives/knobDuration";
import { waveformAnalyser } from "./primitives/waveformAnalyser";
import { frequencyAnalyser } from "./primitives/frequencyAnalyser";
import { delay } from "./primitives/delay";
import { frequencyShifter } from "./primitives/frequencyShifter";
import { sequencerTest } from "./primitives/sequencerTest";
import { inputValue } from "./primitives/inputValue";
import { pulseOscillator } from "./primitives/pulseOscillator";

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
	whiteNoise,
	gain,
	ramp,
	clock,
	filter,
	input,
	inputTrigger,
	inputSignal, // Do we need both?
	inputValue,
	output,
	outputSignal,
	dispatcher,
	sequencer,
	delayTrigger,
	piano,
	knobValue,
	knobNote,
	knobDetune,
	knobGain,
	knobLFO,
	knobQ,
	knobDuration,
	noteSplitter,
	key,
	waveformAnalyser,
	frequencyAnalyser,
	delay,
	frequencyShifter,
	sequencerTest,
	pulseOscillator,
};
