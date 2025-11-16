import { makeEmitterOutput } from "../connections";
import { Emitter } from "../emitters";
import type { NodeConfig } from "../nodesConfig";

export const clock: NodeConfig = {
	nodeTypeConfig: {
		type: "clock",
		label: "Clock",
		initialWidth: 150,
		inputs: (ports) => [ports.string({ name: "bpm", label: "BPM" })],
		outputs: (ports) => [
			ports.trigger({ name: "output", label: "Output" }),
		],
	},
	create: ({ audioContext }) => {
		let bpm = 120;
		const output = new Emitter();
		let timer = 0;
		const refreshInterval = () => {
			clearInterval(timer);
			timer = setInterval(
				() => {
					output.notify({
						type: "trigger",
						data: { time: audioContext.currentTime },
					});
				},
				(60 / bpm) * 1000,
			);
		};
		refreshInterval();
		return {
			destroy: () => {
				clearInterval(timer);
			},
			updateControl: {
				bpm: (newBpm: string) => {
					bpm = parseFloat(newBpm);
					refreshInterval();
				},
			},
			outputs: {
				output: makeEmitterOutput(output),
			},
		};
	},
};
