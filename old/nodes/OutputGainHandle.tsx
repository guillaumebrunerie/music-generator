import { Handle, Position } from "@xyflow/react";

export const OutputGainHandle = () => {
	return (
		<Handle
			type="source"
			position={Position.Right}
			style={{ backgroundColor: "var(--handle-color-gain)" }}
		/>
	);
};
