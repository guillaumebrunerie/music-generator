/** @jsxImportSource . */

import { setAudioParam, type VaryingNumber } from "./audioParam";

type OscillatorProps = {
	type: "sine";
	frequency: VaryingNumber;
};

export const Oscillator = (
	{ type, frequency }: OscillatorProps,
	ctx: AudioContext,
) => {
	const osc = ctx.createOscillator();
	osc.type = type;
	if (typeof frequency === "number") {
		osc.frequency.value = frequency;
	}
	return (
		<node
			node={osc}
			start={(t) => {
				setAudioParam(osc.frequency, t, frequency);
				osc.start(t);
			}}
			stop={(t) => {
				osc.stop(t);
			}}
		/>
	);
};
