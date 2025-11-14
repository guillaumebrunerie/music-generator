import { Emitter } from "./emitters";

export type BoxedValue = {
	get: () => number;
	set: (newValue: number) => void;
	emitter: Emitter;
	destroy: () => void;
};

export const makeBoxedValue = (defaultValue: number): BoxedValue => {
	let value = defaultValue;
	const emitter = new Emitter();
	const removeListener = emitter.addListener((event) => {
		if (event.value !== undefined) {
			value = event.value;
		}
	});
	return {
		get: () => value,
		set: (newValue: number) => {
			value = newValue;
			emitter.notify({ type: "setValue", value: newValue, time: -1 });
		},
		emitter,
		destroy: () => {
			removeListener();
		},
	};
};
