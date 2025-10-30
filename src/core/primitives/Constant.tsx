/** @jsxImportSource .. */

import { setAudioParam, type VaryingNumber } from "../audioParam";
import type { AudioChildren } from "../jsx-runtime";

type ConstantProps = {
	offset?: VaryingNumber;
	children?: AudioChildren;
};

export const Constant = (
	{ offset, children }: ConstantProps,
	ctx: AudioContext,
) => {
	const node = ctx.createConstantSource();

	return (
		<node
			node={node}
			start={(t) => {
				setAudioParam(node.offset, t, offset);
			}}
		>
			{children}
		</node>
	);
};
