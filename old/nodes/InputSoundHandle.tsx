import { Handle, Position } from "@xyflow/react";
import { useDataIn } from "./useDataIn";
import type { NodeType } from "../App2";

const getSoundData = (node: NodeType) => {
	switch (node.type) {
		case "oscillator":
		case "gain": {
			return node.data.node;
		}
	}
	return;
};

export const InputSoundHandle = ({
	nodeId,
	audioNode,
}: {
	nodeId: string;
	audioNode: AudioNode;
}) => {
	useDataIn(nodeId, "soundIn", getSoundData, (sourceNode) => {
		sourceNode.connect(audioNode);
		return () => {
			sourceNode.disconnect(audioNode);
		};
	});

	return (
		<Handle
			type="target"
			position={Position.Left}
			id="soundIn"
			style={{ backgroundColor: "var(--handle-color-sound)" }}
		/>
	);
};
