import type { NodeTypeConfig } from "flume";
import type { NodeConfig } from "./nodesConfig";
import { diffNodeMaps, LiveNodes } from "./useAudioGraph";
import type { NodeGroup } from "./nodeGroups";

const getNodeTypeConfigFromNodeGroup = ({
	id,
	name,
	nodeMap,
}: NodeGroup): NodeTypeConfig => {
	const nodes = Object.values(nodeMap).toSorted((n1, n2) => n1.x - n2.x);
	const inputNodes = nodes.filter(
		(node) => node.type === "input" || node.type == "inputSignal",
	);
	const outputNodes = nodes.filter((node) => node.type === "output");

	return {
		type: id,
		label: name,
		inputs: (ports) =>
			inputNodes.map((node) =>
				ports[node.inputData.type?.type]({
					name: node.inputData.name?.text,
					label: node.inputData.name?.text,
				}),
			),
		outputs: (ports) =>
			outputNodes.map((node) =>
				ports[node.inputData.type?.type]({
					name: node.inputData.name?.text,
					label: node.inputData.name?.text,
				}),
			),
	};
};

export const getNodeConfigFromNodeGroup = (
	nodeGroup: NodeGroup,
	nodeConfigs: Record<string, NodeConfig>,
): NodeConfig => {
	const { nodeMap } = nodeGroup;
	const nodes = Object.values(nodeMap).toSorted((n1, n2) => n1.x - n2.x);
	const inputNodes = nodes.filter(
		(node) => node.type === "input" || node.type == "inputSignal",
	);
	const outputNodes = nodes.filter((node) => node.type === "output");

	return {
		nodeTypeConfig: getNodeTypeConfigFromNodeGroup(nodeGroup),
		create: ({ audioContext }) => {
			const liveNodes = new LiveNodes(
				{ audioContext, nested: true },
				nodeConfigs,
			);
			diffNodeMaps(undefined, nodeMap, liveNodes);
			return {
				destroy: () => {
					liveNodes.destroy();
				},
				updateControl: Object.fromEntries(
					inputNodes.map((node) => [
						node.inputData.name?.text,
						(value: never, controlId: string) => {
							liveNodes
								.getNode(node)
								?.updateControl?.input(value, controlId);
						},
					]),
				),
				addConnection: Object.fromEntries(
					inputNodes.map((node) => [
						node.inputData.name?.text,
						(output: never) =>
							liveNodes
								.getNode(node)
								?.addConnection?.input(output),
					]),
				),
				outputs: Object.fromEntries(
					outputNodes.map((node) => [
						node.inputData.name?.text,
						liveNodes.getNode(node)?.outputs?.output,
					]),
				),
			};
		},
	};
};
