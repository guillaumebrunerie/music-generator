import { Emitter } from "../emitters";
import type { NodeConfig } from "../nodesConfig";
import { connectToEmitter, makeEmitterOutput } from "../connections";
import { pitchIndexToFrequency } from "../Note";

const randomNote = () => {
	const notes = [0, 3, 5, 7, 10];
	return pitchIndexToFrequency(
		notes[Math.floor(Math.random() * notes.length)],
	);
};

export const sequencerTest: NodeConfig = {
	nodeTypeConfig: {
		type: "sequencerTest",
		label: "Sequencer test",
		initialWidth: 150,
		inputs: (ports) => [ports.trigger()],
		outputs: (ports) => [
			ports.trigger({ name: "output", label: "Output" }),
		],
	},
	create: ({ audioContext }) => {
		const listener = new Emitter();
		const melody = "abcdefghijklmnopqrstuvwxyz";
		let i = 0;
		return {
			destroy: () => {},
			addConnection: {
				trigger: connectToEmitter((event) => {
					if (i <= 25) {
						listener.notify({
							type: "noteOn",
							data: {
								time: audioContext.currentTime,
								frequency: randomNote(),
							},
						});
					}
					i = (i + 1) % 32;
				}),
			},
			outputs: {
				output: makeEmitterOutput(listener),
			},
		};
	},
};
