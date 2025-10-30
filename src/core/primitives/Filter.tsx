/** @jsxImportSource .. */

import { setAudioParam, type VaryingNumber } from "../audioParam";
import type { AudioChildren } from "../jsx-runtime";

type FilterProps = {
	type: BiquadFilterType;
	frequency?: VaryingNumber;
	q?: VaryingNumber;
	gain?: VaryingNumber;
	children: AudioChildren;
};

export const Filter = (
	{ type, frequency, q, gain, children }: FilterProps,
	ctx: AudioContext,
) => {
	const node = ctx.createBiquadFilter();
	node.type = type;

	return (
		<node
			node={node}
			start={(t) => {
				setAudioParam(node.frequency, t, frequency);
				setAudioParam(node.Q, t, q);
				setAudioParam(node.gain, t, gain);
			}}
		>
			{children}
		</node>
	);
};
