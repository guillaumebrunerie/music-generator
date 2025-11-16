import type { NodeConfig } from "../nodesConfig";
import { makeNodeOutput } from "../connections";
import { Controls } from "flume";
import { LFOSlider } from "../LFOSlider";

export const knobLFO: NodeConfig = {
	portTypeConfigs: {
		type: "lowFrequency",
		name: "frequency",
		label: "Frequency",
		hidePort: true,
		controls: [
			Controls.custom({
				name: "frequency",
				label: "Frequency",
				defaultValue: 0,
				render: (frequency, onChange) => (
					<LFOSlider frequency={frequency} onChange={onChange} />
				),
			}),
		],
	},
	nodeTypeConfig: {
		type: "knobLFO",
		label: "Knob LFO",
		initialWidth: 150,
		inputs: (ports) => [
			ports.lowFrequency({
				name: "frequency",
				label: "Frequency",
				hidePort: true,
			}),
		],
		outputs: (ports) => [ports.signal({ name: "output", label: "Output" })],
	},
	create: ({ audioContext }) => {
		const frequency = audioContext.createConstantSource();
		frequency.offset.value = 0;
		frequency.start();
		return {
			destroy: () => {
				frequency.stop();
				frequency.disconnect();
			},
			updateControl: {
				frequency: (newFrequency: number) => {
					frequency.offset.value = newFrequency;
				},
			},
			outputs: {
				output: makeNodeOutput(frequency),
			},
		};
	},
};
