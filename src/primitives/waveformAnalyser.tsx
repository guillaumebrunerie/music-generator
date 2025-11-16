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
			<canvas ref={ref} id="visualizer" width={width} height={height} />
		</div>
	);
};

export const waveformAnalyser: NodeConfig = {
	portTypeConfigs: {
		type: "visualization",
		name: "visualization",
		label: "Visualization",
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
		type: "waveformAnalyser",
		label: "Waveform analyser",
		initialWidth: 510,
		inputs: (ports) => [
			ports.signal({ name: "input", label: "Input" }),
			ports.visualization({ name: "canvas", label: "Canvas" }),
		],
	},
	create: ({ audioContext }: NodeContext) => {
		const analyser = audioContext.createAnalyser();
		analyser.fftSize = 1024;
		const bufferLength = analyser.fftSize;
		const dataArray = new Float32Array(bufferLength);

		const ctx = (
			document.getElementById("visualizer") as HTMLCanvasElement
		).getContext("2d")!;

		const draw = () => {
			// Get data
			analyser.getFloatTimeDomainData(dataArray);

			// Set up constants
			const rangeHeight = height * 0.9;
			const sliceWidth = width / bufferLength;

			// Clear
			ctx.clearRect(0, 0, width, height);

			// Draw background
			ctx.fillStyle = "#DDD";
			ctx.fillRect(0, 0, width, height);
			ctx.strokeStyle = "rgb(0 0 0 / 0.2)";
			ctx.lineWidth = 1;
			ctx.beginPath();
			ctx.moveTo(0, height / 2);
			ctx.lineTo(width, height / 2);
			ctx.moveTo(0, height / 2 + rangeHeight / 2);
			ctx.lineTo(width, height / 2 + rangeHeight / 2);
			ctx.moveTo(0, height / 2 - rangeHeight / 2);
			ctx.lineTo(width, height / 2 - rangeHeight / 2);
			ctx.stroke();

			// Draw curve
			ctx.strokeStyle = "rgb(0 0 0 / 1)";
			ctx.lineWidth = 1;
			ctx.beginPath();
			let x = 0;
			for (let i = 0; i < bufferLength; i++) {
				const v = (dataArray[i] * rangeHeight) / 2;
				const y = height / 2 + v;
				if (i === 0) {
					ctx.moveTo(x, y);
				} else {
					ctx.lineTo(x, y);
				}
				x += sliceWidth;
			}
			ctx.stroke();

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
