import { Handle, Position } from "@xyflow/react";
import { useDataIn } from "./useDataIn";
import type { NodeType } from "../App2";

const getTriggerData = (node: NodeType, handleId: string | null) => {
	switch (node.type) {
		case "key": {
			switch (handleId) {
				case "keyDown":
					return node.data.onKeyDown;
				case "keyUp":
					return node.data.onKeyUp;
			}
		}
	}
};

export const InputTriggerHandle = ({
	nodeId,
	onTrigger,
}: {
	nodeId: string;
	onTrigger: (event: { time: number }) => void;
}) => {
	useDataIn(nodeId, "triggerIn", getTriggerData, (listeners) => {
		return listeners.addListener(onTrigger);
	});

	return (
		<Handle
			type="target"
			style={{
				top: "80px",
				borderRadius: 0,
				transform: "translate(-50%, -50%) rotate(45deg)",
			}}
			position={Position.Left}
			id="triggerIn"
		/>
	);
};
