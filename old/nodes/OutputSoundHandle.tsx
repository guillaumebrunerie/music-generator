import { Handle, Position } from "@xyflow/react";

export const OutputSoundHandle = () => {
	return (
		<Handle
			type="source"
			position={Position.Right}
			style={{ backgroundColor: "var(--handle-color-sound)" }}
		/>
	);
};
