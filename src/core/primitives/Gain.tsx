/** @jsxImportSource .. */

import { setAudioParam, type VaryingNumber } from "../audioParam";
import type { AudioChildren } from "../jsx-runtime";

type GainProps = {
	gain?: VaryingNumber;
	children?: AudioChildren;
};

export const Gain = ({ gain, children }: GainProps, ctx: AudioContext) => {
	const node = ctx.createGain();

	return (
		<node
			node={node}
			start={(t) => {
				setAudioParam(node.gain, t, gain);
			}}
		>
			{children}
		</node>
	);
};
