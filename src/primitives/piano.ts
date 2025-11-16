import { Emitter } from "../emitters";
import type { NodeConfig } from "../nodesConfig";
import { makeEmitterOutput } from "../connections";

const semiTone = Math.pow(2, 1 / 12);
const keys = [
	"KeyZ", // A
	"KeyS",
	"KeyX", // B
	"KeyC", // C
	"KeyF",
	"KeyV", // D
	"KeyG",
	"KeyB", // E
	"KeyN", // F
	"KeyJ",
	"KeyM", // G
	"KeyK",
	"Comma", // A
];
const pianoConfig = Object.fromEntries(
	keys.map((key, index) => [key, 220 * Math.pow(semiTone, index)]),
);

export const piano: NodeConfig = {
	nodeTypeConfig: {
		type: "piano",
		label: "Piano",
		initialWidth: 150,
		outputs: (ports) => [
			ports.trigger({ name: "output", label: "Output" }),
		],
	},
	create: ({ audioContext, nested }) => {
		const emitter = new Emitter();

		const callbackDown = (event: KeyboardEvent) => {
			if (event.code in pianoConfig && !event.repeat && !nested) {
				emitter.notify({
					type: "noteOn",
					data: {
						time: audioContext.currentTime,
						frequency:
							pianoConfig[event.code as keyof typeof pianoConfig],
					},
				});
			}
		};
		window.addEventListener("keydown", callbackDown);

		const callbackUp = (event: KeyboardEvent) => {
			if (event.code in pianoConfig && !event.repeat && !nested) {
				emitter.notify({
					type: "noteOff",
					data: {
						time: audioContext.currentTime,
						frequency:
							pianoConfig[event.code as keyof typeof pianoConfig],
					},
				});
			}
		};
		window.addEventListener("keyup", callbackUp);
		return {
			destroy: () => {
				window.removeEventListener("keydown", callbackDown);
				window.removeEventListener("keyup", callbackUp);
			},
			outputs: {
				output: makeEmitterOutput(emitter),
			},
		};
	},
};
