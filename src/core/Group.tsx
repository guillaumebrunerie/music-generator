/** @jsxImportSource . */

import { setAudioParam, type VaryingNumber } from "./audioParam";
import { toArray, type MyAudioNodes } from "./jsx-runtime";

type GroupProps = {
	volume: VaryingNumber;
	children: MyAudioNodes;
};

export const Group = ({ volume, children }: GroupProps, ctx: AudioContext) => {
	const gain = ctx.createGain();

	for (const child of toArray(children)) {
		child.node.connect(gain);
	}

	return (
		<node
			node={gain}
			start={(t) => {
				setAudioParam(gain.gain, t, volume);
				for (const child of toArray(children)) {
					child.start(t);
				}
			}}
			stop={(t) => {
				gain.gain.setValueAtTime(0, t);
				for (const child of toArray(children)) {
					child.stop(t);
				}
			}}
		/>
	);
};
