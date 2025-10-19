/** @jsxImportSource . */

import { Boom, Boom2 } from "./Boom";
import { Group } from "./Group";
import { createAudioRoot } from "./play";

const Piece = () => {
	// @refresh reset
	return (
		<Group
			volume={[
				[0, 1],
				[4, 1],
			]}
		>
			<Boom note="C" t={0} />
			<Boom note="C" t={1} />
			<Boom2 t={2} />
			<Boom note="C" t={3} />
			<Boom note="C" t={4} />
			<Boom note="C" t={5} />
			{/* <Boom note="D" t={1} /> */}
			{/* <Boom note="C" t={1.5} /> */}
		</Group>
	);
};

export const playPiece = () => {
	const root = createAudioRoot();
	root.render(<Piece />);
};
