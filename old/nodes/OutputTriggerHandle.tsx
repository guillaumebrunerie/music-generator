import { Handle, Position } from "@xyflow/react";
import type { CSSProperties } from "react";

export const OutputTriggerHandle = ({
	style = {},
}: {
	style?: CSSProperties;
}) => {
	return (
		<Handle
			type="source"
			position={Position.Right}
			style={{
				borderRadius: 0,
				transform: "translate(50%, -50%) rotate(45deg)",
				...style,
			}}
		/>
	);
};
