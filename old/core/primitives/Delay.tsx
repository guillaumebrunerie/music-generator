/** @jsxImportSource .. */

import { setAudioParam, type VaryingNumber } from "../audioParam";
import type { AudioChildren } from "../jsx-runtime";

type DelayProps = {
	time?: VaryingNumber;
	children?: AudioChildren;
};

export const Delay = ({ time, children }: DelayProps, ctx: AudioContext) => {
	const node = ctx.createDelay(179);
	return (
		<node
			node={node}
			start={(t) => {
				setAudioParam(node.delayTime, t, time);
			}}
		>
			{children}
		</node>
	);
};
