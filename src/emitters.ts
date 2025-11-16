import type { TriggerEvent } from "./events";

export class Emitter {
	listeners = new Set<(event: TriggerEvent) => void>();
	addListener(listener: (event: TriggerEvent) => void) {
		this.listeners.add(listener);
		return () => {
			this.listeners.delete(listener);
		};
	}
	notify(event: TriggerEvent) {
		for (const listener of this.listeners) {
			listener(event);
		}
	}
}
