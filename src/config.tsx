import { Colors, Controls, FlumeConfig } from "flume";

import type { NodeConfig } from "./nodesConfig";
import { NoteSlider } from "./Note";
import { GainControls } from "./GainControls";
import { DurationControls } from "./DurationControls";
import { FrequencySlider } from "./FrequencySlider";
import { QFactorControls } from "./QFactorControls";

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
		type: "audioParam",
		name: "audioParam",
		label: "Audio param",
		color: Colors.yellow,
		acceptTypes: [
			"audioParam",
			"signal",
			"value",
			"frequency",
			"gain",
			"sound",
			"trigger",
		],
		inputsType: "multiple",
	});

	config.addPortType({
		type: "value",
		name: "value",
		label: "Value",
		color: Colors.yellow,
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
		color: Colors.yellow,
		acceptTypes: ["frequency", "value", "signal", "sound"],
		controls: [
			Controls.custom({
				name: "frequency",
				label: "Frequency",
				defaultValue: 440,
				render: (frequency, onChange) => (
					<FrequencySlider
						frequency={frequency}
						onChange={onChange}
					/>
				),
			}),
		],
	});

	config.addPortType({
		type: "note",
		name: "note",
		label: "Note",
		color: Colors.green,
		acceptTypes: ["frequency", "value", "signal", "sound"],
		controls: [
			Controls.custom({
				name: "note",
				label: "Note",
				defaultValue: 440,
				render: (frequency, onChange) => (
					<NoteSlider frequency={frequency} onChange={onChange} />
				),
			}),
		],
	});

	config.addPortType({
		type: "gain",
		name: "gain",
		label: "Gain",
		color: Colors.yellow,
		acceptTypes: ["gain", "value", "signal"],
		controls: [
			Controls.custom({
				name: "gain",
				label: "Gain",
				defaultValue: 0.5,
				render: (gain, onChange, _1, _2, { inputLabel }) => (
					<GainControls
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
		type: "qFactor",
		name: "qFactor",
		label: "Q factor",
		color: Colors.yellow,
		acceptTypes: ["gain", "value", "signal"],
		controls: [
			Controls.custom({
				name: "qFactor",
				label: "Q factor",
				defaultValue: 0.5,
				render: (qFactor, onChange, _1, _2, { inputLabel }) => (
					<QFactorControls
						label={inputLabel}
						qFactor={qFactor}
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
				label: "xxx",
				defaultValue: 1,
				render: (duration, onChange, _1, _2, { inputLabel }) => (
					<DurationControls
						label={inputLabel}
						duration={duration}
						onChange={onChange}
					/>
				),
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
					{ value: "signal", label: "Signal" },
					{ value: "time", label: "Duration" },
					{ value: "value", label: "Value" },
					{ value: "trigger", label: "Trigger" },
					{ value: "audioParam", label: "Audio param" },
				],
				defaultValue: "signal",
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
