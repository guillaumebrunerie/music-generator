export type ValueEvent = {
	type?: "linearRamp" | "exponentialRamp" | "setValue";
	time: number;
	value?: number;
};

export class Emitter<E = ValueEvent> {
	listeners = new Set<(event: E) => void>();
	addListener(listener: (event: E) => void) {
		this.listeners.add(listener);
		return () => {
			this.listeners.delete(listener);
		};
	}
	notify(event: E) {
		for (const listener of this.listeners) {
			listener(event);
		}
	}
}
