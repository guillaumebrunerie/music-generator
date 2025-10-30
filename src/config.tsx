import {
	Colors,
	Controls,
	FlumeConfig,
	type PortType,
	type PortTypeBuilder,
} from "flume";

import { Slider } from "./Slider";
import { NoteSlider } from "./Note";

export const getConfig = () => {
	const config = new FlumeConfig();

	// Base port types

	config.addPortType({
		type: "sound",
		name: "sound",
		label: "Sound",
		color: Colors.blue,
		inputsType: "multiple",
	});

	config.addPortType({
		type: "frequency",
		name: "frequency",
		label: "Frequency",
		color: Colors.green,
		controls: [
			Controls.custom({
				name: "frequency",
				label: "Frequency",
				defaultValue: 440,
				render: (data, onChange) => (
					<NoteSlider frequency={data} onChange={onChange} />
				),
			}),
		],
	});

	config.addPortType({
		type: "gain",
		name: "gain",
		label: "Gain",
		color: Colors.red,
		controls: [
			Controls.custom({
				name: "gain",
				label: "Gain",
				defaultValue: 1,
				render: (data, onChange, _1, _2, { inputLabel }) => (
					<Slider
						label={inputLabel}
						min={0}
						max={1}
						step={0.01}
						render={(v) => `${Math.round(v * 100)}%`}
						data={data}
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
		type: "waveform",
		name: "waveform",
		label: "Waveform",
		color: Colors.pink,
		controls: [
			Controls.select({
				name: "waveform",
				label: "Waveform",
				defaultValue: "sine",
				options: [
					{ value: "sine", label: "Sine" },
					{ value: "square", label: "Square" },
					{ value: "sawtooth", label: "Sawtooth" },
					{ value: "triangle", label: "Triangle" },
				],
			}),
		],
	});

	config.addPortType({
		type: "filterType",
		name: "filterType",
		label: "Filter type",
		color: Colors.purple,
		controls: [
			Controls.select({
				name: "filterType",
				label: "Filter Type",
				defaultValue: "lowpass",
				options: [
					{ value: "lowpass", label: "Low-pass" },
					{ value: "highpass", label: "High-pass" },
					{ value: "bandpass", label: "Band-pass" },
					{ value: "lowshelf", label: "Low-shelf" },
					{ value: "highshelf", label: "High-shelf" },
					{ value: "peaking", label: "Peaking" },
					{ value: "notch", label: "Notch" },
					{ value: "allpass", label: "All-pass" },
				],
			}),
		],
	});

	// Meta port types, for inputs/outputs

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
					{ value: "frequency", label: "Frequency" },
					{ value: "gain", label: "Gain" },
					{ value: "time", label: "Duration" },
				],
				defaultValue: "sound",
			}),
		],
	});

	// Base node types

	config.addNodeType({
		type: "oscillator",
		label: "Oscillator",
		description: "Generates a periodic waveform",
		inputs: (ports) => [
			ports.waveform({ name: "type" }),
			ports.frequency(),
		],
		outputs: (ports) => [ports.sound()],
	});

	config.addNodeType({
		type: "whiteNoise",
		label: "White noise",
		description: "Generates white noise",
		outputs: (ports) => [ports.sound()],
	});

	config.addNodeType({
		type: "gain",
		label: "Gain",
		description: "Amplifies the audio signal",
		inputs: (ports) => [ports.gain(), ports.sound({ name: "sound" })],
		outputs: (ports) => [ports.sound()],
	});

	config.addNodeType({
		type: "filter",
		label: "Filter",
		description: "Applies a filter to the audio signal",
		inputs: (ports) => [
			ports.filterType({ name: "type" }),
			ports.frequency(),
			ports.gain({ name: "q", label: "Q Factor" }),
			ports.gain(),
			ports.sound({ name: "sound" }),
		],
		outputs: (ports) => [ports.sound()],
	});

	// Utilities

	const portForType = (
		ports: { [portType: string]: PortTypeBuilder },
		type: string | undefined,
		options?: Partial<PortType>,
	) => {
		if (!type) {
			return [];
		}
		const typeCapitalized = type[0].toUpperCase() + type.slice(1);
		return [
			ports[type]({
				label: typeCapitalized,
				...options,
			}),
		];
	};

	config.addNodeType({
		type: "linearRamp",
		label: "Linear ramp",
		description: "Linearly ramps value over time",
		inputs: (ports) => (inputData) => {
			return [
				ports.type(),
				...portForType(ports, inputData.type?.type, {
					name: "source",
					label: "Source",
				}),
				ports.time({ label: "Duration" }),
				...portForType(ports, inputData.type?.type, {
					name: "target",
					label: "Target",
				}),
			];
		},
		outputs: (ports) => (inputData) => {
			return [...portForType(ports, inputData.type?.type), ports.time()];
		},
	});

	// Meta node types

	config.addNodeType({
		type: "input",
		label: "Input",
		description: "Input value",
		inputs: (ports) => (inputData) => {
			return [
				ports.string({ name: "name", label: "Name" }),
				ports.type(),
				...portForType(ports, inputData.type?.type, {
					name: "input",
					hidePort: true,
				}),
			];
		},
		outputs: (ports) => (inputData) => {
			return [
				...portForType(ports, inputData.type?.type, {
					name: "output",
				}),
			];
		},
	});

	config.addNodeType({
		type: "output",
		label: "Output",
		description: "Audio destination",
		inputs: (ports) => (inputData) => {
			return [
				ports.string({ name: "name", label: "Name" }),
				ports.type(),
				...portForType(ports, inputData.type?.type, { name: "output" }),
			];
		},
	});

	return config;
};
