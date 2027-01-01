import { FlumeConfig, NodeEditor, type NodeMap } from "flume";
import { useCallback, useRef, useState } from "react";

import { getConfig } from "./config";
import { getNodeConfigFromNodeGroup } from "./customNodes";
import { type Id, newId, type NodeGroup } from "./nodeGroups";
import { baseNodeConfigs, type NodeConfig } from "./nodesConfig";
import {
	getInitialCurrentNodeGroup,
	saveNodeGroups,
	saveCurrentNodeGroup,
	getInitialNodeGroups,
} from "./persistence";
import { useAudioGraph } from "./useAudioGraph";

import "./App.css";
import { setContext } from "tone";

type MapEditorProps = {
	audioContext: AudioContext;
	nodeGroup: NodeGroup;
	config: FlumeConfig;
	nodeConfigs: Record<string, NodeConfig>;
	onChange: (nodeMap: NodeMap) => void;
};

const MapEditor = ({
	audioContext,
	nodeGroup,
	config,
	nodeConfigs,
	onChange,
}: MapEditorProps) => {
	useAudioGraph(
		{ audioContext, nested: false },
		nodeConfigs,
		nodeGroup.nodeMap,
	);

	return (
		<NodeEditor
			nodeTypes={config.nodeTypes}
			portTypes={config.portTypes}
			nodes={nodeGroup.nodeMap}
			onChange={onChange}
		/>
	);
};

const initialNodeConfigs = (nodeGroups: Record<Id, NodeGroup>) => {
	const nodeConfigs = { ...baseNodeConfigs };
	for (const [id, nodeGroup] of Object.entries(nodeGroups)) {
		nodeConfigs[id] = getNodeConfigFromNodeGroup(nodeGroup, nodeConfigs);
	}
	return nodeConfigs;
};

const context = new AudioContext();
setContext(context);

export const App = () => {
	const [nodeGroups, setNodeGroups] =
		useState<Record<Id, NodeGroup>>(getInitialNodeGroups);
	const [currentNodeGroupId, setCurrentNodeGroupId] = useState<Id | null>(
		getInitialCurrentNodeGroup,
	); // nuqs?
	const nodeConfigs = useRef<Record<Id, NodeConfig>>(
		initialNodeConfigs(nodeGroups),
	);
	const config = useRef<FlumeConfig>(getConfig(nodeConfigs.current));

	const onNodesChange = useCallback(
		(nodeMap: NodeMap) => {
			if (!currentNodeGroupId) {
				return;
			}
			const newNodeGroups: Record<Id, NodeGroup> = {
				...nodeGroups,
				[currentNodeGroupId]: {
					id: currentNodeGroupId,
					name: nodeGroups[currentNodeGroupId].name,
					nodeMap,
				},
			};
			saveNodeGroups(newNodeGroups);
			setNodeGroups(newNodeGroups);
		},
		[currentNodeGroupId, nodeGroups],
	);

	const switchNodeGroup = (id: Id | null) => {
		if (currentNodeGroupId) {
			nodeConfigs.current[currentNodeGroupId] =
				getNodeConfigFromNodeGroup(
					nodeGroups[currentNodeGroupId],
					nodeConfigs.current,
				);
		}
		config.current = getConfig(nodeConfigs.current);
		setCurrentNodeGroupId(id);
		saveCurrentNodeGroup(id);
	};

	const newNodeGroup = () => {
		const id = newId();
		setNodeGroups((nodeGroups) => ({
			...nodeGroups,
			[id]: {
				id,
				name: `Node group #${Object.keys(nodeGroups).length + 1}`,
				nodeMap: {},
			},
		}));
		switchNodeGroup(id);
	};

	const renameNodeGroup = () => {
		if (!currentNodeGroupId) {
			return;
		}
		const newName = prompt(
			"Enter new name for the node group",
			nodeGroups[currentNodeGroupId].name,
		);
		if (!newName) {
			return;
		}
		setNodeGroups((nodeGroups) => ({
			...nodeGroups,
			[currentNodeGroupId]: {
				...nodeGroups[currentNodeGroupId],
				name: newName,
			},
		}));
	};

	const duplicateNodeGroup = () => {
		if (!currentNodeGroupId) {
			return;
		}
		const nodeGroup = nodeGroups[currentNodeGroupId];
		const id = newId();
		setNodeGroups((nodeGroups) => ({
			...nodeGroups,
			[id]: {
				id,
				name: `Duplicate of ${nodeGroup.name}`,
				nodeMap: structuredClone(nodeGroup.nodeMap),
			},
		}));
		switchNodeGroup(id);
	};

	const deleteNodeGroup = () => {
		if (!currentNodeGroupId) {
			return;
		}
		if (!confirm("Are you sure you want to delete this node group?")) {
			return;
		}
		const ids = Object.keys(nodeGroups) as Id[];
		const index = ids.indexOf(currentNodeGroupId);
		const newId = ids[index + 1] || ids[index - 1] || null;
		setNodeGroups((nodeGroups) => {
			const newNodeGroups = { ...nodeGroups };
			delete newNodeGroups[currentNodeGroupId];
			return newNodeGroups;
		});
		switchNodeGroup(newId);
	};

	const exportAllNodeGroups = () => {
		const dataStr =
			"data:text/json;charset=utf-8," +
			encodeURIComponent(JSON.stringify(nodeGroups, null, 2));
		const dlAnchorElem = document.createElement("a");
		dlAnchorElem.setAttribute("href", dataStr);
		dlAnchorElem.setAttribute("download", "node-groups.json");
		dlAnchorElem.click();
	};

	return (
		<>
			<header>
				<h1>Node editor for the Web Audio API</h1>
				<div>
					<select
						value={currentNodeGroupId || "–"}
						onChange={(e) => {
							switchNodeGroup(e.target.value as Id);
						}}
					>
						{Object.entries(nodeGroups).map(([id, { name }]) => {
							return (
								<option key={id} value={id}>
									{name}
								</option>
							);
						})}
					</select>
					<button onClick={newNodeGroup}>New node group</button>
					<button onClick={renameNodeGroup}>Rename node group</button>
					<button onClick={duplicateNodeGroup}>
						Duplicate node group
					</button>
					<button onClick={deleteNodeGroup}>Delete node group</button>
					<button onClick={exportAllNodeGroups}>
						Export all node groups
					</button>
				</div>
			</header>
			<main>
				{currentNodeGroupId && nodeGroups[currentNodeGroupId] && (
					<MapEditor
						key={currentNodeGroupId}
						audioContext={context}
						nodeGroup={nodeGroups[currentNodeGroupId]}
						config={config.current}
						onChange={onNodesChange}
						nodeConfigs={nodeConfigs.current}
					/>
				)}
			</main>
		</>
	);
};
