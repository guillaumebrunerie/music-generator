/** @jsxImportSource .. */

export const WhiteNoise = (_props: unknown, ctx: AudioContext) => {
	const bufferSize = ctx.sampleRate;
	const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
	const data = buffer.getChannelData(0);
	for (let i = 0; i < bufferSize; i++) {
		data[i] = Math.random() * 2 - 1;
	}
	const noise = ctx.createBufferSource();
	noise.buffer = buffer;
	noise.loop = true;
	return (
		<node
			node={noise}
			start={(t) => {
				noise.start(t);
			}}
			stop={(t) => {
				noise.stop(t);
			}}
		/>
	);
};
