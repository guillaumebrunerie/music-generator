import type { Node, NodeProps } from "@xyflow/react";
import type { Listeners } from "../emitters";
import { useEffect, useState } from "react";
import { OutputTriggerHandle } from "./OutputTriggerHandle";

export type KeyN = Node<
	{
		onKeyDown: Listeners<{ time: number }>;
		onKeyUp: Listeners<{ time: number }>;
	},
	"key"
>;

export const Key = ({ data }: NodeProps<KeyN>) => {
	const [isDown, setIsDown] = useState(false);

	useEffect(() => {
		return data.onKeyDown.addListener(() => {
			setIsDown(true);
		});
	}, [data.onKeyDown]);

	useEffect(() => {
		return data.onKeyUp.addListener(() => {
			setIsDown(false);
		});
	}, [data.onKeyUp]);

	return (
		<div>
			<div className="node-content">
				<h1>Key</h1>
				<label>{isDown ? "down" : "up"}</label>
			</div>

			<OutputTriggerHandle style={{ top: "33px" }} />
			<OutputTriggerHandle style={{ top: "67px" }} />

			{/* <Handle type="source" position={Position.Right} id="keyDown" /> */}
			{/* <Handle */}
			{/* 	style={{ top: "60px" }} */}
			{/* 	type="source" */}
			{/* 	position={Position.Right} */}
			{/* 	id="keyUp" */}
			{/* /> */}
		</div>
	);
};
