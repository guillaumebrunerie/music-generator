/** @jsxImportSource . */

import { ADSR } from "./ADSR";
import { Noise } from "./Noise";
import { Oscillator } from "./Oscillator";

type Note = "C" | "D";

const getFrequency = (note: Note): number => {
	switch (note) {
		case "C":
			return 440;
		case "D":
			return 440 * Math.pow(2, 1 / 12);
	}
};

type BoomProps = {
	note: Note;
	t: number;
};

export const Boom = ({ t, note }: BoomProps) => {
	// <ADSR time={t} attackMs={5} decayMs={150} sustainVolume={0}>
	// 	<Noise />
	// 	<Group volume={0.5}>
	// 		<Oscillator type="sine" frequency={200} />
	// 	</Group>
	// </ADSR>
	// <ADSR time={t} attackMs={2} decayMs={50} sustainVolume={0}>
	// 	<Noise />
	// </ADSR>
	return (
		<ADSR
			time={t}
			attackDur={0.05}
			decayDur={0.2}
			sustainVol={0.5}
			sustainDur={0.5}
		>
			<Oscillator
				type="sine"
				frequency={[
					[t, 100],
					[0.5, getFrequency(note)],
				]}
			/>
		</ADSR>
	);
};
// <ADSR
// 	time={t}
// 	attackMs={5000}
// 	peakVolume={1}
// 	decayMs={1000}
// 	sustainVolume={0.1}
// 	sustainMs={500}
// 	releaseMs={100}
// >
// 	<Noise />
// 	<Oscillator type="sine" frequency={getFrequency(note)} />
// </ADSR>

export const Boom2 = ({ t }: { t: number }) => (
	<ADSR time={t} attackDur={0.002} decayDur={0.05} sustainVol={0}>
		<Noise />
	</ADSR>
);
