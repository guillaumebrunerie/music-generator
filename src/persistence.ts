import type { Id } from "./nodeGroups";
import type { NodeGroup } from "./nodeGroups";

export const getInitialNodeGroups = (): Record<string, NodeGroup> => {
	const nodeGroups: Record<string, NodeGroup> = JSON.parse(
		localStorage.getItem(`nodegroups`) || "{}",
	);
	for (const nodeGroup of Object.values(nodeGroups)) {
		for (const node of Object.values(nodeGroup.nodeMap)) {
			if (node.type == "audioDestination" && node?.inputData?.muted) {
				node.inputData.muted.checkbox = true;
			}
		}
	}
	return nodeGroups;
};

export const saveNodeGroups = (nodeGroups: Record<string, NodeGroup>) => {
	localStorage.setItem(`nodegroups`, JSON.stringify(nodeGroups));
};

export const getInitialCurrentNodeGroup = (): Id | null =>
	JSON.parse(localStorage.getItem(`current-nodegroup`) || "null");

export const saveCurrentNodeGroup = (currentNodeGroup: Id | null) => {
	localStorage.setItem(
		`current-nodegroup`,
		JSON.stringify(currentNodeGroup || null),
	);
};
