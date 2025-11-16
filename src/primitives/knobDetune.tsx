import type { NodeConfig } from "../nodesConfig";
import { makeNodeOutput } from "../connections";
import { Controls } from "flume";
import { Slider } from "../Slider";

export const knobDetune: NodeConfig = {
	portTypeConfigs: {
		type: "detune",
		name: "detune",
		label: "Detune",
		controls: [
			Controls.custom({
				name: "detune",
				label: "Detune",
				defaultValue: 0,
				render: (value, onChange) => (
					<Slider
						label="Detune"
						min={-1200}
						max={1200}
						step={1}
						render={(d) => `${d} cents`}
						data={value}
						onChange={onChange}
					/>
				),
			}),
		],
	},
	nodeTypeConfig: {
		type: "knobDetune",
		label: "Knob detune",
		initialWidth: 150,
		inputs: (ports) => [
			ports.detune({
				name: "detune",
				label: "Detune",
				hidePort: true,
			}),
		],
		outputs: (ports) => [ports.signal({ name: "output", label: "Output" })],
	},
	create: ({ audioContext }) => {
		const detune = audioContext.createConstantSource();
		detune.offset.value = 0;
		detune.start();
		return {
			destroy: () => {
				detune.stop();
				detune.disconnect();
			},
			updateControl: {
				detune: (newDetune: number) => {
					detune.offset.value = newDetune;
				},
			},
			outputs: {
				output: makeNodeOutput(detune),
			},
		};
	},
};
