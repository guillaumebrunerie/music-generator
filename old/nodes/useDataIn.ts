import { useNodeConnections } from "@xyflow/react";
import { useRef } from "react";
import type { NodeType } from "../App2";
import { useStore } from "../store";

export const useDataIn = <T>(
	id: string,
	handleId: string,
	getData: (node: NodeType, handleId: string | null) => T | undefined,
	onConnect: (sound: T) => () => void,
) => {
	const { getNodeById } = useStore((store) => ({
		getNodeById(id: string) {
			return store.nodes.find((n) => n.id === id);
		},
	}));

	const cleanupFunctions = useRef(new Map<string, () => void>());

	useNodeConnections({
		id,
		handleType: "target",
		handleId,
		onConnect: (connections) => {
			for (const connection of connections) {
				const node = getNodeById(connection.source);
				if (!node) {
					continue;
				}
				const data = getData(node, connection.sourceHandle);
				if (!data) {
					continue;
				}
				const cleanup = onConnect(data);
				cleanupFunctions.current.set(connection.edgeId, cleanup);
			}
		},
		onDisconnect: (connections) => {
			for (const connection of connections) {
				const cleanup = cleanupFunctions.current.get(connection.edgeId);
				if (!cleanup) {
					console.error("Missing cleanup function");
				} else {
					cleanup();
				}
			}
		},
	});
};
