/** @jsxImportSource .. */

import { setAudioParam, type VaryingNumber } from "../audioParam";
import type { AudioChildren } from "../jsx-runtime";

type CompressorProps = {
	threshold?: VaryingNumber;
	knee?: VaryingNumber;
	ratio?: VaryingNumber;
	attack?: VaryingNumber;
	release?: VaryingNumber;
	children?: AudioChildren;
};

export const Compressor = (
	{
		threshold = -24,
		knee = 30,
		ratio = 12,
		attack = 0.003,
		release = 0.25,
		children,
	}: CompressorProps,
	ctx: AudioContext,
) => {
	const node = ctx.createDynamicsCompressor();

	return (
		<node
			node={node}
			start={(t) => {
				setAudioParam(node.threshold, t, threshold);
				setAudioParam(node.knee, t, knee);
				setAudioParam(node.ratio, t, ratio);
				setAudioParam(node.attack, t, attack);
				setAudioParam(node.release, t, release);
			}}
		>
			{children}
		</node>
	);
};
