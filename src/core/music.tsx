/** @jsxImportSource . */

import { Boom, Boom2, HiHat, KickDrum, SnareDrum } from "./Boom";
import { Gain } from "./Gain";
import { createAudioRoot } from "./play";
import { Schedule } from "./Schedule";

const Piece = () => {
	// @refresh reset
	return (
		<Gain>
			<Schedule t={0}>
				<KickDrum />
			</Schedule>
			<Schedule t={1}>
				<KickDrum />
				<SnareDrum />
			</Schedule>
			<Schedule t={2}>
				<KickDrum />
			</Schedule>
			<Schedule t={3}>
				<KickDrum />
				<SnareDrum />
			</Schedule>
			<Schedule t={0.5}>
				<HiHat />
			</Schedule>
			<Schedule t={1.5}>
				<HiHat />
			</Schedule>
			<Schedule t={2.5}>
				<HiHat />
			</Schedule>
			<Schedule t={3.5}>
				<HiHat />
			</Schedule>
		</Gain>
	);
};

export const playPiece = () => {
	const root = createAudioRoot();
	root.render(<Piece />);
};
