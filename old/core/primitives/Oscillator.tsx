/** @jsxImportSource .. */

import { setAudioParam, type VaryingNumber } from "../audioParam";

type OscillatorProps = {
	type: OscillatorType;
	frequency: VaryingNumber;
};

export const Oscillator = (
	{ type, frequency }: OscillatorProps,
	ctx: AudioContext,
) => {
	const osc = ctx.createOscillator();
	osc.type = type;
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
