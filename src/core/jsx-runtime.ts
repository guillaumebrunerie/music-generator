export type MyAudioNode = {
	__type: "$myaudionode";
	node: AudioNode;
	start: (t: number) => void;
	stop: (t: number) => void;
};

export type AudioChildren = MyAudioNode | MyAudioNode[];

export const mapChildren = <T>(
	children: AudioChildren,
	f: (child: MyAudioNode) => T,
) => {
	if (Array.isArray(children)) {
		return children.map(f);
	} else {
		return f(children);
	}
};

export const toArray = (children: AudioChildren): MyAudioNode[] => {
	if (Array.isArray(children)) {
		return children;
	} else {
		return [children];
	}
};

const createNode = (
	node: AudioNode,
	props: {
		start: (t: number) => void;
		stop: (t: number) => void;
	},
): MyAudioNode => ({
	__type: "$myaudionode",
	node,
	start: props.start,
	stop: props.stop,
});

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
		return createNode(props.node, props);
	} else {
		return tag(props, currentAudioContext);
	}
};

interface NodeAttributes {
	node: AudioNode;
	start: (t: number) => void;
	stop?: (t: number) => void;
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
