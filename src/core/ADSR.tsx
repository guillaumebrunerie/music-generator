/** @jsxImportSource . */

import { Group } from "./Group";
import type { MyAudioNodes } from "./jsx-runtime";

type ADSRProps = {
	time: number;
	attackDur: number;
	peakVol?: number;
	decayDur: number;
	sustainVol: number;
	sustainDur?: number;
	releaseDur?: number;
	children: MyAudioNodes;
};

export const ADSR = ({
	time,
	attackDur,
	peakVol = 1,
	decayDur,
	sustainVol,
	sustainDur = 0,
	releaseDur = 0,
	children,
}: ADSRProps) => {
	return (
		<Group
			volume={[
				[time, 0],
				[attackDur, peakVol],
				[decayDur, sustainVol],
				[sustainDur, sustainVol],
				[releaseDur, 0],
			]}
		>
			{children}
		</Group>
	);
};
