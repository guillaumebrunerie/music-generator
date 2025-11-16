export type TriggerValue = {
	getTotal: () => number;
	set: (id: string, value: number | (() => number)) => () => void;
};

export const makeTriggerValue = (): TriggerValue => {
	const values: Record<string, number | (() => number)> = {};
	return {
		getTotal: () => {
			let sum = 0;
			for (const v of Object.values(values)) {
				sum += typeof v == "function" ? v() : v;
			}
			return sum;
		},
		set: (id, value) => {
			values[id] = value;
			return () => {
				delete values[id];
			};
		},
	};
};
