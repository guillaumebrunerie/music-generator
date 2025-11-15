import { Colors, Controls, FlumeConfig } from "flume";

import type { NodeConfig } from "./nodesConfig";
import { Slider } from "./Slider";
import { NoteSlider } from "./Note";
import { GainSlider } from "./Gain";

export const getConfig = (nodeConfigs: Record<string, NodeConfig>) => {
	const config = new FlumeConfig();

	config.addPortType({
		type: "boolean",
		name: "boolean",
		label: "Boolean",
		hidePort: true,
		controls: [Controls.checkbox({ defaultValue: true })],
	});

	config.addPortType({
		type: "signal",
		name: "signal",
		label: "Signal",
		color: Colors.orange,
		acceptTypes: ["signal", "value", "frequency", "gain", "sound"],
		inputsType: "multiple",
	});

	config.addPortType({
		type: "value",
		name: "value",
		label: "Value",
		color: Colors.purple,
		inputsType: "multiple",
		acceptTypes: ["value", "frequency"],
		controls: [Controls.number({})],
	});

	config.addPortType({
		type: "sound",
		name: "sound",
		label: "Sound",
		color: Colors.blue,
		inputsType: "multiple",
		acceptTypes: ["sound", "value", "signal"],
	});

	config.addPortType({
		type: "frequency",
		name: "frequency",
		label: "Frequency",
		color: Colors.green,
		acceptTypes: ["frequency", "value", "signal", "sound"],
		controls: [
			Controls.custom({
				name: "frequency",
				label: "Frequency",
				defaultValue: 440,
				render: (frequency, onChange) => (
					<NoteSlider frequency={frequency} onChange={onChange} />
				),
			}),
		],
	});

	config.addPortType({
		type: "detune",
		name: "detune",
		label: "Detune",
		color: Colors.orange,
		acceptTypes: ["detune", "value", "signal"],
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
	});

	config.addPortType({
		type: "lowFrequency",
		name: "frequency",
		label: "Frequency",
		color: Colors.green,
		controls: [
			Controls.custom({
				name: "frequency",
				label: "Frequency",
				defaultValue: 10,
				render: (frequency, onChange) => (
					<Slider
						label="Frequency"
						min={1}
						max={400}
						step={1}
						render={(d) => `${d}Hz`}
						data={frequency}
						onChange={onChange}
					/>
				),
			}),
		],
	});

	config.addPortType({
		type: "gain",
		name: "gain",
		label: "Gain",
		color: Colors.red,
		acceptTypes: ["gain", "value", "signal"],
		controls: [
			Controls.custom({
				name: "gain",
				label: "Gain",
				defaultValue: 0,
				render: (gain, onChange, _1, _2, { inputLabel }) => (
					<GainSlider
						label={inputLabel}
						gain={gain}
						onChange={onChange}
					/>
				),
			}),
		],
		inputsType: "multiple",
	});

	config.addPortType({
		type: "time",
		name: "time",
		label: "Time",
		color: Colors.yellow,
		controls: [
			Controls.custom({
				name: "time",
				label: "Time (ms)",
				defaultValue: 1,
				render: (data, onChange, _1, _2, { inputLabel }) => {
					return (
						<Slider
							label={inputLabel}
							min={0}
							max={1}
							step={0.001}
							render={(v) => `${Math.round(v * 1000)}ms`}
							data={data}
							onChange={onChange}
						/>
					);
				},
			}),
		],
		inputsType: "multiple",
	});

	config.addPortType({
		type: "trigger",
		name: "trigger",
		label: "Trigger",
		color: Colors.grey,
	});

	config.addPortType({
		type: "string",
		name: "string",
		label: "String",
		hidePort: true,
		color: Colors.green,
		controls: [Controls.text({})],
	});

	config.addPortType({
		type: "type",
		name: "type",
		label: "Type",
		hidePort: true,
		color: Colors.grey,
		controls: [
			Controls.select({
				name: "type",
				label: "Type",
				options: [
					{ value: "sound", label: "Sound" },
					{ value: "value", label: "Value" },
					{ value: "frequency", label: "Frequency" },
					{ value: "gain", label: "Gain" },
					{ value: "time", label: "Duration" },
					{ value: "trigger", label: "Trigger" },
				],
				defaultValue: "sound",
			}),
		],
	});

	// Port types and node types from nodesConfig

	for (const { portTypeConfigs, nodeTypeConfig } of Object.values(
		nodeConfigs,
	)) {
		if (Array.isArray(portTypeConfigs)) {
			for (const portTypeConfig of portTypeConfigs) {
				config.addPortType(portTypeConfig);
			}
		} else if (portTypeConfigs) {
			config.addPortType(portTypeConfigs);
		}
		config.addNodeType(nodeTypeConfig);
	}

	return config;
};
