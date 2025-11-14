import type { NodeMap } from "flume";
import { customAlphabet, urlAlphabet } from "nanoid";

export type Id = string & { __id: true };

export const newId = customAlphabet<Id>(urlAlphabet, 10);

export type NodeGroup = {
	id: Id;
	name: string;
	nodeMap: NodeMap;
};
