import type { NodeConfig, NodeContext } from "../nodesConfig";
import { connectToAudioNode } from "../connections";

export const audioDestination: NodeConfig = {
	nodeTypeConfig: {
		type: "audioDestination",
		label: "Audio destination",
		inputs: (ports) => [
			ports.boolean({ name: "muted", label: "Muted" }),
			ports.sound({ name: "sound" }),
		],
	},
	create: ({ audioContext, nested }: NodeContext) => {
		return {
			updateControl: {
				muted: (data: boolean) => {
					if (nested) {
						return;
					}
					if (data) {
						audioContext.suspend();
					} else {
						audioContext.resume();
					}
				},
			},
			addConnection: {
				sound:
					nested ?
						() => () => {}
					:	connectToAudioNode(audioContext.destination),
			},
		};
	},
};
