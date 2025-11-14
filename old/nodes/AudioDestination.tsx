import { type NodeProps, type Node } from "@xyflow/react";
import { useState } from "react";
import { InputSoundHandle } from "./InputSoundHandle";

export type AudioDestinationN = Node<
	{ context: AudioContext },
	"audioDestination"
>;

export const AudioDestination = ({
	id,
	data,
}: NodeProps<AudioDestinationN>) => {
	const [isRunning, setIsRunning] = useState(false);

	const toggleAudio = async () => {
		const { context } = data;
		if (context.state === "running") {
			await context.suspend();
			setIsRunning(false);
		} else {
			await context.resume();
			setIsRunning(true);
		}
	};

	return (
		<div>
			<InputSoundHandle
				nodeId={id}
				audioNode={data.context.destination}
			/>

			<div className="node-content">
				<h1>Audio destination</h1>

				<button onClick={toggleAudio}>
					{isRunning ?
						<span role="img" aria-label="mute">
							🔈
						</span>
					:	<span role="img" aria-label="unmute">
							🔇
						</span>
					}
				</button>
			</div>
		</div>
	);
};
