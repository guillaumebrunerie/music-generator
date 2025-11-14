import { Emitter } from "../emitters";
import type { NodeConfig } from "../nodesConfig";

export const clock: NodeConfig = {
	nodeTypeConfig: {
		type: "clock",
		label: "Clock",
		inputs: (ports) => [
			ports.string({ name: "bpm", label: "BPM" }),
			ports.time({ name: "duration", label: "Duration" }),
		],
		outputs: (ports) => [
			ports.trigger({ name: "keyDown", label: "Key down" }),
			ports.trigger({ name: "keyUp", label: "Key up" }),
		],
	},
	create: ({ audioContext }) => {
		let bpm = 120;
		let duration = 0.1;
		const listenersDown = new Emitter<{ time: number }>();
		const listenersUp = new Emitter<{ time: number }>();
		let timer = 0;
		const refreshInterval = () => {
			clearInterval(timer);
			timer = setInterval(
				() => {
					listenersDown.notify({ time: audioContext.currentTime });
					listenersUp.notify({
						time: audioContext.currentTime + duration,
					});
				},
				(60 / bpm) * 1000,
			);
		};
		refreshInterval();
		return {
			destroy: () => {
				clearInterval(timer);
			},
			updateControl: {
				bpm: (newBpm: string) => {
					bpm = parseFloat(newBpm);
					refreshInterval();
				},
				duration: (newDuration: number) => {
					duration = newDuration;
					refreshInterval();
				},
			},
			outputs: {
				keyDown: { type: "emitter", emitter: listenersDown },
				keyUp: { type: "emitter", emitter: listenersUp },
			},
		};
	},
};
