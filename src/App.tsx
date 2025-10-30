import { FlumeConfig, NodeEditor, type NodeMap } from "flume";
import "./App.css";
import { getConfig } from "./config";
import { useCallback, useEffectEvent, useRef, useState } from "react";
import { engine } from "./engine";
import type { MyAudioNode } from "./core/jsx-runtime";
import { getNodeConfigFromNodeMap } from "./customNodes";
// import { defaultNodes } from "./defaultNodes";
// import { playPiece } from "./core/music";

const defaultNodeMap = () =>
	JSON.parse(localStorage.getItem("music-nodes") || "null");

const savedNodeMap = (name: string): NodeMap => {
	return JSON.parse(
		localStorage.getItem(`nodemap-${name}`) || "null",
	) as NodeMap;
};

const savedNodeMaps: Record<string, NodeMap> = {
	Default: savedNodeMap("Default") || defaultNodeMap(),
	Custom1: savedNodeMap("Custom1") || defaultNodeMap(),
	Custom2: savedNodeMap("Custom2") || defaultNodeMap(),
};

const ctx = new AudioContext();
export const App = () => {
	const [nodeMapName, setNodeMapName] = useState("Default");
	const [nodeMaps, setNodeMaps] =
		useState<Record<string, NodeMap>>(savedNodeMaps);

	const onChange = useCallback(
		(nodeMap: NodeMap) => {
			// Do whatever you want with the nodes
			localStorage.setItem(
				`nodemap-${nodeMapName}`,
				JSON.stringify(nodeMap),
			);
			setNodeMaps((nodeMaps) => ({
				...nodeMaps,
				[nodeMapName]: nodeMap,
			}));
		},
		[nodeMapName],
	);

	const [rootNode, setRootNode] = useState<MyAudioNode[]>([]);
	const intervalRef = useRef<number>(0);

	const duration = 1000;

	const play = () => {
		clearInterval(intervalRef.current);
		intervalRef.current = setInterval(() => {
			playOnce();
		}, duration);
	};
	const playOnce = useEffectEvent(() => {
		// const result = engine(configs[nodeMapName]).resolveRootNode(
		// 	nodeMaps[nodeMapName],
		// 	{
		// 		context: ctx,
		// 	},
		// );
		const result = resolveRootNode(configs, nodeMaps, nodeMapName, ctx);
		const nodes: MyAudioNode[] = result.sound.map((node) => node(ctx));
		for (const node of nodes) {
			node.node.connect(ctx.destination);
			node.start(ctx.currentTime);
		}
		setRootNode(nodes);
		setTimeout(() => {
			for (const node of nodes) {
				node?.stop(ctx.currentTime);
			}
		}, duration);
	});
	const stop = () => {
		for (const node of rootNode) {
			node?.stop(ctx.currentTime);
		}
		setRootNode([]);
		clearInterval(intervalRef.current);
		intervalRef.current = 0;
	};

	const [config1, setConfig1] = useState(getConfig());
	const [config2, setConfig2] = useState(getConfig());
	const [config3, setConfig3] = useState(getConfig());

	const resetConfigs = () => {
		const config = getConfig();
		config.addNodeType(
			getNodeConfigFromNodeMap("Custom1", nodeMaps["Custom1"]),
		);
		setConfig1(config);
	};

	const configs: Record<string, FlumeConfig> = {
		Default: config1,
		Custom1: config2,
		Custom2: config3,
	};

	return (
		<>
			<header>
				<select
					value={nodeMapName}
					onChange={(e) => {
						setNodeMapName(e.target.value);
						resetConfigs();
					}}
				>
					<option>Default</option>
					<option>Custom1</option>
					<option>Custom2</option>
				</select>
				<h1>Node editor for the Web Audio API</h1>
				<div>
					<button onClick={play}>Play</button>
					<button onClick={stop}>Stop</button>
				</div>
			</header>
			<main>
				<NodeEditor
					key={nodeMapName}
					nodeTypes={configs[nodeMapName].nodeTypes}
					portTypes={configs[nodeMapName].portTypes}
					nodes={nodeMaps[nodeMapName]}
					onChange={onChange}
				/>
			</main>
		</>
	);
};
