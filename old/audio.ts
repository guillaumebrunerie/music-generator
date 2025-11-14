const context = new AudioContext();
const nodes = new Map();

const oscillator = context.createOscillator();
oscillator.frequency.value = 220;
oscillator.type = "square";
oscillator.start();

const gain = context.createGain();
gain.gain.value = 0.5;

const audioDestination = context.destination;

nodes.set("a", oscillator);
nodes.set("b", gain);
nodes.set("c", audioDestination);

export const updateAudioNode = (id: string, data: Record<string, unknown>) => {
	const node = nodes.get(id);

	for (const [key, val] of Object.entries(data)) {
		if (node[key] instanceof AudioParam) {
			node[key].value = val;
		} else {
			node[key] = val;
		}
	}
};

export const removeAudioNode = (id: string) => {
	const node = nodes.get(id);

	node.disconnect();
	node.stop?.();

	nodes.delete(id);
};

export const connect = (sourceId: string, targetId: string) => {
	const source = nodes.get(sourceId);
	const target = nodes.get(targetId);

	source.connect(target);
};

export const isRunning = () => {
	return context.state === "running";
};

export const toggleAudio = () => {
	return isRunning() ? context.suspend() : context.resume();
};
