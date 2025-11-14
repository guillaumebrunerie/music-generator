/** @jsxImportSource .. */

import { setAudioParam, type VaryingNumber } from "../audioParam";
import type { AudioChildren } from "../jsx-runtime";

type StereoPannerProps = {
	pan: VaryingNumber;
	children?: AudioChildren;
};

export const StereoPanner = (
	{ pan, children }: StereoPannerProps,
	ctx: AudioContext,
) => {
	const node = ctx.createStereoPanner();

	return (
		<node
			node={node}
			start={(t) => {
				setAudioParam(node.pan, t, pan);
			}}
		>
			{children}
		</node>
	);
};
