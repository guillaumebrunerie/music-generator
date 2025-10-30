/** @jsxImportSource . */

import { Gain } from "./primitives/Gain";
import type { AudioChildren } from "./jsx-runtime";

type ADSRProps = {
	attackDur: number;
	peakVol?: number;
	decayDur: number;
	sustainVol?: number;
	sustainDur?: number;
	releaseDur?: number;
	children: AudioChildren;
};

export const ADSR = ({
	attackDur,
	peakVol = 1,
	decayDur,
	sustainVol = 0,
	sustainDur = 0,
	releaseDur = 0,
	children,
}: ADSRProps) => {
	return (
		<Gain
			gain={[
				[0, 0],
				[attackDur, peakVol],
				[decayDur, sustainVol],
				[sustainDur, sustainVol],
				[releaseDur, 0],
			]}
		>
			{children}
		</Gain>
	);
};
