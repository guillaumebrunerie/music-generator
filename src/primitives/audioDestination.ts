import type { NodeConfig, NodeContext } from "../nodesConfig";
import { connectToAudioNode } from "../connections";

export const audioDestination: NodeConfig = {
	nodeTypeConfig: {
		type: "audioDestination",
		label: "Audio destination",
		initialWidth: 150,
		inputs: (ports) => [
			ports.boolean({ name: "muted", label: "Muted" }),
			ports.signal({ name: "input", label: "Input" }),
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
				input:
					nested ?
						() => () => {}
					:	connectToAudioNode(audioContext.destination),
			},
		};
	},
};
