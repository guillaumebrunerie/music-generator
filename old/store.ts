import {
	applyNodeChanges,
	applyEdgeChanges,
	type NodeChange,
	type EdgeChange,
	type Edge,
} from "@xyflow/react";
import { nanoid } from "nanoid";
import { createWithEqualityFn } from "zustand/traditional";
import type { NodeType } from "./App2";
import { Listeners } from "./emitters";
import type { GainEvent } from "./nodes/LinearRampGain";

export type Store = {
	nodes: NodeType[];
	edges: Edge[];
	onNodesChange: (changes: NodeChange<NodeType>[]) => void;
	onEdgesChange: (changes: EdgeChange<Edge>[]) => void;
	addEdge: (data: Omit<Edge, "id">) => void;
	createNode: (type: NodeType["type"]) => void;
};

const context = new AudioContext();

const newOscillatorNode = (context: AudioContext) => {
	const node = new OscillatorNode(context);
	node.frequency.value = 440;
	node.type = "sine";
	node.start();
	return node;
};

export const useStore = createWithEqualityFn<Store>((set, get) => ({
	nodes: [
		{
			id: "a",
			type: "oscillator",
			data: { node: newOscillatorNode(context) },
			position: { x: 0, y: 0 },
		},
		{
			id: "b",
			type: "gain",
			data: { node: new GainNode(context) },
			position: { x: 50, y: 50 },
		},
		{
			id: "c",
			type: "audioDestination",
			data: { context },
			position: { x: -50, y: 100 },
		},
	],
	edges: [],

	onNodesChange(changes) {
		set({
			nodes: applyNodeChanges(changes, get().nodes),
		});
	},

	onEdgesChange(changes) {
		set({
			edges: applyEdgeChanges(changes, get().edges),
		});
	},

	addEdge(data) {
		const id = nanoid(6);
		const edge = { id, ...data };

		set({ edges: [edge, ...get().edges] });
	},

	createNode(type) {
		const id = nanoid();
		switch (type) {
			case "oscillator": {
				const data = { node: newOscillatorNode(context) };
				const position = { x: 0, y: 0 };
				set({ nodes: [...get().nodes, { id, type, data, position }] });
				break;
			}
			case "gain": {
				const data = { node: new GainNode(context) };
				const position = { x: 0, y: 0 };
				set({ nodes: [...get().nodes, { id, type, data, position }] });
				break;
			}
			case "key": {
				const onKeyDown = new Listeners<{ time: number }>();
				const callbackDown = (e: KeyboardEvent) => {
					if (e.code == "Space" && !e.repeat) {
						onKeyDown.notify({ time: context.currentTime });
					}
				};
				window.addEventListener("keydown", callbackDown);
				// onKeyDown.onDestroy(() =>
				// 	window.removeEventListener("keydown", callbackDown),
				// );
				const onKeyUp = new Listeners<{ time: number }>();
				const callbackUp = (e: KeyboardEvent) => {
					if (e.code == "Space") {
						onKeyUp.notify({ time: context.currentTime });
					}
				};
				window.addEventListener("keyup", callbackUp);
				// onKeyUp.onDestroy(() =>
				// 	window.removeEventListener("keyup", callbackUp),
				// );
				const data = { onKeyDown, onKeyUp };
				const position = { x: 0, y: 0 };
				set({ nodes: [...get().nodes, { id, type, data, position }] });
				break;
			}
			case "linearRampGain": {
				const gain = new Listeners<GainEvent>();
				const onDone = new Listeners<{ time: number }>();
				const data = { gain, onDone };
				const position = { x: 0, y: 0 };
				set({ nodes: [...get().nodes, { id, type, data, position }] });
				break;
			}
		}
	},
}));
