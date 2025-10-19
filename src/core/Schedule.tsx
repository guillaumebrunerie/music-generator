/** @jsxImportSource . */

import { Gain } from "./Gain";
import { mapChildren, type AudioChildren } from "./jsx-runtime";

export const Schedule = ({
	t,
	children,
}: {
	t: number | number[];
	children: AudioChildren;
}) => {
	if (typeof t == "number") {
		t = [t];
	}
	return (
		<Gain>
			{t.map((t0) => (
				<Gain>
					{mapChildren(children, ({ node, start, stop }) => (
						<node
							node={node}
							start={(t2) => start(t0 + t2)}
							stop={(t2) => stop(t0 + t2)}
						/>
					))}
				</Gain>
			))}
		</Gain>
	);
};
