import type { NodeConfig, NodeContext } from "../nodesConfig";
import { connectToAudioNode } from "../connections";
import { Controls } from "flume";
import { useId, useRef, useState } from "react";

const width = 500;
const height = 400;

type CanvasVisualizerProps = {};

const CanvasVisualizer = () => {
	const ref = useRef(null);

	return (
		<div>
			<canvas ref={ref} id="visualizer2" width={width} height={height} />
		</div>
	);
};

export const frequencyAnalyser: NodeConfig = {
	portTypeConfigs: {
		type: "visualization2",
		name: "visualization2",
		label: "Visualization2",
		hidePort: true,
		controls: [
			Controls.custom({
				name: "canvas",
				label: "Canvas",
				render: () => <CanvasVisualizer />,
			}),
		],
	},
	nodeTypeConfig: {
		type: "frequencyAnalyser",
		label: "Frequency analyser",
		initialWidth: 510,
		inputs: (ports) => [
			ports.signal({ name: "input", label: "Input" }),
			ports.visualization2({ name: "canvas", label: "Canvas" }),
		],
	},
	create: ({ audioContext }: NodeContext) => {
		const analyser = audioContext.createAnalyser();
		analyser.fftSize = 2048;
		analyser.smoothingTimeConstant = 0.1;
		const bufferLength = analyser.frequencyBinCount;
		const dataArray = new Float32Array(bufferLength);

		const ctx = (
			document.getElementById("visualizer2") as HTMLCanvasElement
		).getContext("2d")!;

		const draw = () => {
			// Get data
			analyser.getFloatFrequencyData(dataArray);

			// Set up constants
			const rangeHeight = height * 0.9;

			// Clear
			ctx.clearRect(0, 0, width, height);

			// Draw background
			ctx.fillStyle = "#DDD";
			ctx.fillRect(0, 0, width, height);
			ctx.strokeStyle = "rgb(0 0 0 / 0.2)";
			ctx.lineWidth = 1;
			ctx.beginPath();
			ctx.moveTo(0, height / 2 + rangeHeight / 2);
			ctx.lineTo(width, height / 2 + rangeHeight / 2);
			ctx.moveTo(0, height / 2 - rangeHeight / 2);
			ctx.lineTo(width, height / 2 - rangeHeight / 2);
			ctx.stroke();

			// Draw spectrum
			ctx.fillStyle = `rgb(0 0 0)`;
			let x = 0;
			for (let i = 0; i < bufferLength; i++) {
				const frequency =
					((i + 1) * (audioContext.sampleRate / 2)) / bufferLength;
				const minX = Math.log(
					audioContext.sampleRate / 2 / bufferLength,
				);
				const maxX = Math.log(audioContext.sampleRate / 2);
				const newX =
					((Math.log(frequency) - minX) / (maxX - minX)) * width;

				const heightUnscaled = dataArray[i];
				const minHeight = -85;
				const maxHeight = -10;
				const barHeight =
					((heightUnscaled - minHeight) / (maxHeight - minHeight)) *
					height;
				ctx.fillRect(x, height - barHeight, newX - x, barHeight);
				x = newX;
			}

			// Next frame
			requestAnimationFrame(draw);
		};
		draw();

		return {
			destroy: () => {
				analyser.disconnect();
			},
			addConnection: {
				input: connectToAudioNode(analyser),
			},
		};
	},
};
