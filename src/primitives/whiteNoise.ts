import type { NodeConfig } from "../nodesConfig";
import { makeNodeOutput } from "../connections";

export const whiteNoise: NodeConfig = {
	nodeTypeConfig: {
		type: "whiteNoise",
		label: "White noise",
		initialWidth: 150,
		outputs: (ports) => [ports.signal({ name: "output", label: "Output" })],
	},
	create: ({ audioContext }) => {
		const bufferSize = audioContext.sampleRate;
		const buffer = audioContext.createBuffer(
			1,
			bufferSize,
			audioContext.sampleRate,
		);
		const data = buffer.getChannelData(0);
		for (let i = 0; i < bufferSize; i++) {
			data[i] = Math.random() * 2 - 1;
		}
		const noise = audioContext.createBufferSource();
		noise.buffer = buffer;
		noise.loop = true;
		noise.start();
		return {
			destroy: () => {
				noise.stop();
				noise.disconnect();
			},
			outputs: {
				output: makeNodeOutput(noise),
			},
		};
	},
};
