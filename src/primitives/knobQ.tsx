import type { NodeConfig } from "../nodesConfig";
import { makeNodeOutput } from "../connections";
import { Controls } from "flume";
import { Slider } from "../Slider";

export const knobQ: NodeConfig = {
	portTypeConfigs: {
		type: "q",
		name: "q",
		label: "Q Factor",
		controls: [
			Controls.custom({
				name: "q",
				label: "Q Factor",
				defaultValue: 1,
				render: (frequency, onChange) => (
					<Slider
						label="Q factor"
						min={0.1}
						max={40}
						step={0.1}
						render={(d) => `${d}`}
						data={frequency}
						onChange={onChange}
					/>
				),
			}),
		],
	},
	nodeTypeConfig: {
		type: "knobQ",
		label: "Knob Q",
		initialWidth: 150,
		inputs: (ports) => [
			ports.q({
				name: "q",
				label: "Q Factor",
				hidePort: true,
			}),
		],
		outputs: (ports) => [ports.signal({ name: "output", label: "Output" })],
	},
	create: ({ audioContext }) => {
		const q = audioContext.createConstantSource();
		q.offset.value = 0;
		q.start();
		return {
			destroy: () => {
				q.stop();
				q.disconnect();
			},
			updateControl: {
				q: (newDetune: number) => {
					q.offset.value = newDetune;
				},
			},
			outputs: {
				output: makeNodeOutput(q),
			},
		};
	},
};
