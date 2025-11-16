import { Controls } from "flume";
import { Emitter } from "../emitters";
import type { NodeConfig } from "../nodesConfig";
import { makeEmitterOutput } from "../connections";

export const key: NodeConfig = {
	portTypeConfigs: {
		type: "keyCode",
		name: "keyCode",
		label: "Key code",
		hidePort: true,
		controls: [
			Controls.select({
				name: "keyCode",
				label: "Key code",
				defaultValue: "KeyC",
				options: [
					{ value: "KeyC", label: "C" },
					{ value: "KeyV", label: "V" },
					{ value: "KeyB", label: "B" },
				],
			}),
		],
	},
	nodeTypeConfig: {
		type: "key",
		label: "Key",
		initialWidth: 150,
		inputs: (ports) => [ports.keyCode({ name: "keyCode" })],
		outputs: (ports) => [
			ports.trigger({ name: "keyDown", label: "Key down" }),
			ports.trigger({ name: "keyUp", label: "Key up" }),
		],
	},
	create: ({ audioContext, nested }) => {
		let code = "KeyC";
		const listenersDown = new Emitter();
		const callbackDown = (event: KeyboardEvent) => {
			if (event.code == code && !event.repeat && !nested) {
				listenersDown.notify({
					type: "trigger",
					data: { time: audioContext.currentTime },
				});
			}
		};
		window.addEventListener("keydown", callbackDown);
		const listenersUp = new Emitter();
		const callbackUp = (event: KeyboardEvent) => {
			if (event.code == code && !event.repeat && !nested) {
				listenersUp.notify({
					type: "trigger",
					data: { time: audioContext.currentTime },
				});
			}
		};
		window.addEventListener("keyup", callbackUp);
		return {
			destroy: () => {
				window.removeEventListener("keydown", callbackDown);
				window.removeEventListener("keyup", callbackUp);
			},
			updateControl: {
				keyCode: (newCode: string) => {
					code = newCode;
				},
			},
			outputs: {
				keyDown: makeEmitterOutput(listenersDown),
				keyUp: makeEmitterOutput(listenersUp),
			},
		};
	},
};
