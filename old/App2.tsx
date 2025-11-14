import { Background, Panel, ReactFlow, ReactFlowProvider } from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { useStore, type Store } from "./store";
import { shallow } from "zustand/shallow";
import { Oscillator, type OscillatorN } from "./nodes/Oscillator";
import "./App2.css";
import {
	AudioDestination,
	type AudioDestinationN,
} from "./nodes/AudioDestination";
import { Gain, type GainN } from "./nodes/Gain";
import { Key, type KeyN } from "./nodes/Key";
import { LinearRampGain, type LinearRampGainN } from "./nodes/LinearRampGain";

export type NodeType =
	| OscillatorN
	| GainN
	| AudioDestinationN
	| KeyN
	| LinearRampGainN;

const selector = (store: Store) => ({
	nodes: store.nodes,
	edges: store.edges,
	onNodesChange: store.onNodesChange,
	onEdgesChange: store.onEdgesChange,
	addEdge: store.addEdge,
	createNode: store.createNode,
});

const nodeTypes = {
	oscillator: Oscillator,
	audioDestination: AudioDestination,
	gain: Gain,
	key: Key,
	linearRampGain: LinearRampGain,
};

const NodeEditor = () => {
	const store = useStore(selector, shallow);

	return (
		<ReactFlow<NodeType>
			colorMode="dark"
			nodes={store.nodes}
			nodeTypes={nodeTypes}
			edges={store.edges}
			onNodesChange={store.onNodesChange}
			onEdgesChange={store.onEdgesChange}
			onConnect={store.addEdge}
		>
			<Panel position="top-right">
				<button onClick={() => store.createNode("oscillator")}>
					Oscillator
				</button>
				<button onClick={() => store.createNode("gain")}>Gain</button>
				<button onClick={() => store.createNode("key")}>Key</button>
				<button onClick={() => store.createNode("linearRampGain")}>
					Linear ramp gain
				</button>
			</Panel>
			<Background />
		</ReactFlow>
	);
};

export const App2 = () => {
	return (
		<div style={{ width: "100vw", height: "100vh" }}>
			<ReactFlowProvider>
				<NodeEditor />
			</ReactFlowProvider>
		</div>
	);
};
