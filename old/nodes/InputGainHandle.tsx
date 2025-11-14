import { Handle, Position } from "@xyflow/react";
import { useDataIn } from "./useDataIn";
import type { GainEvent } from "./LinearRampGain";
import type { NodeType } from "../App2";

const getGainData = (node: NodeType) => {
	switch (node.type) {
		case "linearRampGain": {
			return node.data.gain;
		}
	}
};

export const InputGainHandle = ({
	nodeId,
	onGainEvent,
}: {
	nodeId: string;
	onGainEvent: (event: GainEvent) => void;
}) => {
	useDataIn(nodeId, "gainIn", getGainData, (gain) => {
		return gain.addListener(onGainEvent);
	});

	return (
		<Handle
			type="target"
			style={{
				top: "80px",
				backgroundColor: "var(--handle-color-gain)",
			}}
			position={Position.Left}
			id="gainIn"
		/>
	);
};
