import type { NodeMap, NodeTypeConfig } from "flume";

export const getNodeConfigFromNodeMap = (
	name: string,
	nodeMap: NodeMap,
): NodeTypeConfig => {
	const nodes = Object.values(nodeMap).toSorted((n1, n2) => n1.x - n2.x);
	const inputNodes = nodes.filter((node) => node.type === "input");
	const outputNodes = nodes.filter((node) => node.type === "output");

	return {
		type: name,
		label: name,
		description: `Custom node generated from node map '${name}'`,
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
