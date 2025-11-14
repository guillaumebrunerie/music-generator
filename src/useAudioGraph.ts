import type { FlumeNode, NodeMap } from "flume";
import { useEffect, useRef, useState } from "react";
import type { LiveNode, NodeConfig, NodeContext } from "./nodesConfig";
import type { Id } from "./nodeGroups";

export class LiveNodes {
	nodes = new Map<string, LiveNode>();
	connectionsDestroyers = new Map<string, (() => void) | undefined>();
	context: NodeContext;
	nodeConfigs: Record<string, NodeConfig>;

	constructor(context: NodeContext, nodeConfigs: Record<string, NodeConfig>) {
		this.context = context;
		this.nodeConfigs = nodeConfigs;
	}

	destroy() {
		for (const destroyer of this.connectionsDestroyers.values()) {
			destroyer?.();
		}
		for (const nodeData of this.nodes.values()) {
			nodeData.destroy?.();
		}
	}

	getNode(node: FlumeNode) {
		return this.nodes.get(node.id);
	}

	addNode(node: FlumeNode) {
		const config = this.nodeConfigs[node.type]?.create(this.context);
		if (!config) {
			console.error(`addAudioNode: unknown node type '${node.type}'`);
			return;
		}
		this.nodes.set(node.id, config);
	}

	deleteNode(node: FlumeNode) {
		const nodeData = this.nodes.get(node.id);
		if (!nodeData) {
			console.error(
				`deleteAudioNode: node with id '${node.id}' does not exist`,
			);
			return;
		}
		nodeData.destroy?.();
	}

	updateInputData(oldNode: FlumeNode | undefined, node: FlumeNode) {
		diffObjects(
			oldNode?.inputData,
			node.inputData,
			(oldCData, newCData, id) => {
				diffObjects(
					oldCData,
					newCData,
					(oldValue, newValue, controlId) => {
						if (oldValue == newValue) {
							return;
						}
						const conf = this.nodes.get(node.id);
						conf?.updateControl?.[id]?.(
							newValue as never,
							controlId,
						);
					},
				);
			},
		);
	}

	updateConnections(oldNode: FlumeNode | undefined, node: FlumeNode) {
		diffObjects(
			oldNode?.connections.inputs,
			node.connections.inputs,
			(oldConnections, newConnections, inPortName) => {
				diffUnorderedArrays(
					oldConnections,
					newConnections,
					(oldConnection, newConnection) => {
						if (!oldConnection && newConnection) {
							const output = this.nodes.get(newConnection.nodeId)
								?.outputs?.[newConnection.portName];
							const key = `${node.id}-${inPortName}-${newConnection.nodeId}-${newConnection.portName}`;
							const dispose = this.nodes
								.get(node.id)
								?.addConnection?.[
									inPortName
								]?.(output as never);
							this.connectionsDestroyers.set(key, () => {
								dispose?.();
								this.connectionsDestroyers.delete(key);
							});
						} else if (oldConnection && !newConnection) {
							const key = `${node.id}-${inPortName}-${oldConnection.nodeId}-${oldConnection.portName}`;
							this.connectionsDestroyers.get(key)?.();
						}
					},
				);
			},
		);
	}
}

const diffObjects = <T>(
	oldObj: Record<string, T> | undefined = {},
	newObj: Record<string, T> | undefined = {},
	updateValue: (
		oldValue: T | undefined,
		newValue: T | undefined,
		key: string,
	) => void,
) => {
	for (const [key, value] of Object.entries(oldObj)) {
		if (!(key in newObj)) {
			updateValue(value, undefined, key);
		}
	}

	for (const [key, value] of Object.entries(newObj)) {
		updateValue(oldObj[key], value, key);
	}
};

const diffUnorderedArrays = <T>(
	oldArray: T[] = [],
	newArray: T[] = [],
	updateValue: (oldValue: T | undefined, newValue: T | undefined) => void,
) => {
	const oldSet = new Set(oldArray);
	const newSet = new Set(newArray);
	for (const oldValue of oldSet) {
		if (!newSet.has(oldValue)) {
			updateValue(oldValue, undefined);
		}
	}
	for (const newValue of newSet) {
		if (!oldSet.has(newValue)) {
			updateValue(undefined, newValue);
		}
	}
};

export const diffNodeMaps = (
	oldNodeMap: NodeMap | undefined,
	newNodeMap: NodeMap | undefined,
	liveNodes: LiveNodes,
) => {
	diffObjects(oldNodeMap, newNodeMap, (oldNode, newNode) => {
		if (newNode && !oldNode) {
			liveNodes.addNode(newNode);
		} else if (!newNode && oldNode) {
			liveNodes.deleteNode(oldNode);
		}
	});
	diffObjects(oldNodeMap, newNodeMap, (oldNode, newNode) => {
		if (newNode) {
			liveNodes.updateInputData(oldNode, newNode);
			liveNodes.updateConnections(oldNode, newNode);
		}
	});
};

export const useAudioGraph = (
	context: NodeContext,
	nodeConfigs: Record<Id, NodeConfig>,
	nodeMap: NodeMap,
) => {
	const [liveNodes] = useState(new LiveNodes(context, nodeConfigs));
	useEffect(() => {
		return () => {
			liveNodes.destroy();
		};
	}, [liveNodes]);

	const oldNodeMapRef = useRef<NodeMap>({});
	useEffect(() => {
		diffNodeMaps(oldNodeMapRef.current, nodeMap, liveNodes);
		oldNodeMapRef.current = nodeMap;
	}, [nodeMap, liveNodes]);
};
