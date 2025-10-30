export type MyAudioNode = {
	type?: never;
	__type: "$myaudionode";
	node: AudioNode;
	start: (t: number) => void;
	stop: (t: number) => void;
};

export type AudioChildren = undefined | MyAudioNode | AudioChildren[];

export const toArray = (children: AudioChildren): MyAudioNode[] => {
	if (Array.isArray(children)) {
		return children.flatMap((child) => toArray(child));
	} else if (children) {
		return [children];
	} else {
		return [];
	}
};

export const createNode = (
	node: AudioNode,
	start?: (t: number) => void,
	stop?: (t: number) => void,
	children?: AudioChildren,
): MyAudioNode => {
	for (const child of toArray(children)) {
		child.node.connect(node);
	}

	return {
		__type: "$myaudionode",
		node,
		start: (t) => {
			start?.(t);
			for (const child of toArray(children)) {
				child.start(t);
			}
		},
		stop: (t) => {
			stop?.(t);
			for (const child of toArray(children)) {
				child.stop(t);
			}
		},
	};
};

type FunctionComponent<T = unknown> = (
	props: T,
	ctx: AudioContext,
) => MyAudioNode;

let currentAudioContext: AudioContext;
export const setCurrentAudioContext = (ctx: AudioContext) => {
	currentAudioContext = ctx;
};

export const renderJSX = (
	tag: "node" | FunctionComponent,
	props: unknown,
	_key?: string,
): JSX.Element => {
	if (tag == "node") {
		const { node, start, stop, children } = props;
		return createNode(node, start, stop, children);
	} else {
		return tag(props, currentAudioContext);
	}
};

interface NodeAttributes {
	node: AudioNode;
	start: (t: number) => void;
	stop?: (t: number) => void;
	children?: AudioChildren;
}

// eslint-disable-next-line @typescript-eslint/no-namespace
namespace JSX {
	export interface IntrinsicElements {
		node: NodeAttributes;
	}
	export type Element = MyAudioNode;
}

export const jsx = renderJSX;
export const jsxs = renderJSX;
export const jsxDEV = renderJSX;

export { type JSX };
