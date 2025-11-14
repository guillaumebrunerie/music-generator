import { Emitter } from "../emitters";
import type { NodeConfig } from "../nodesConfig";
import { makeEmitterOutput, makeNodeOutput } from "../connections";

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
	keys.map((key, index) => [key, 440 * Math.pow(semiTone, index)]),
);

export const piano: NodeConfig = {
	nodeTypeConfig: {
		type: "piano",
		label: "Piano",
		outputs: (ports) => [
			ports.frequency(),
			ports.trigger({ name: "keyDown", label: "Key down" }),
			ports.trigger({ name: "keyUp", label: "Key up" }),
		],
	},
	create: ({ audioContext, nested }) => {
		const frequency = audioContext.createConstantSource();
		frequency.start();
		frequency.offset.value = 0;

		const listenersDown = new Emitter();
		const callbackDown = (event: KeyboardEvent) => {
			if (event.code in pianoConfig && !event.repeat && !nested) {
				frequency.offset.setValueAtTime(
					pianoConfig[event.code as keyof typeof pianoConfig],
					audioContext.currentTime,
				);
				listenersDown.notify({ time: audioContext.currentTime });
			}
		};
		window.addEventListener("keydown", callbackDown);
		const listenersUp = new Emitter<{ time: number }>();
		const callbackUp = (event: KeyboardEvent) => {
			if (event.code in pianoConfig && !event.repeat && !nested) {
				listenersUp.notify({ time: audioContext.currentTime });
			}
		};
		window.addEventListener("keyup", callbackUp);
		return {
			destroy: () => {
				frequency.stop();
				frequency.disconnect();
				window.removeEventListener("keydown", callbackDown);
				window.removeEventListener("keyup", callbackUp);
			},
			outputs: {
				frequency: makeNodeOutput(frequency),
				keyDown: makeEmitterOutput(listenersDown),
				keyUp: makeEmitterOutput(listenersUp),
			},
		};
	},
};
