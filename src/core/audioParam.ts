import type { MyAudioNode } from "./jsx-runtime";

export type VaryingNumber =
	| undefined
	| number
	| MyAudioNode
	| {
			type: "linearRamp";
			from: VaryingNumber;
			at: number;
			value: VaryingNumber;
	  }
	| VaryingNumber[];

export const setAudioParam = (
	param: AudioParam,
	startTime: number,
	values: VaryingNumber,
	method: "setValueAtTime" | "linearRampToValueAtTime" = "setValueAtTime",
) => {
	if (values === undefined) {
		return;
	} else if (typeof values == "number") {
		param[method](values, startTime);
	} else if (Array.isArray(values)) {
		for (const v of values) {
			setAudioParam(param, startTime, v, method);
		}
	} else if ("type" in values && values.type === "linearRamp") {
		setAudioParam(param, startTime, values.from);
		setAudioParam(
			param,
			startTime + values.at,
			values.value,
			"linearRampToValueAtTime",
		);
	} else {
		param[method](0, startTime);
		values.node.connect(param);
		values.start(startTime);
	}
};

// export type VaryingNumber =
// 	| undefined
// 	| number
// 	| [number, number][]
// 	| MyAudioNode
// 	| {
// 			type: "linearRamp";
// 			from: VaryingNumber;
// 			at: number;
// 			value: VaryingNumber;
// 	  };

// export const setAudioParam = (
// 	param: AudioParam,
// 	startTime: number,
// 	values: VaryingNumber,
// 	method: "setValueAtTime" | "linearRampToValueAtTime" = "setValueAtTime",
// ) => {
// 	if (values === undefined) {
// 		return;
// 	} else if (typeof values == "number") {
// 		param[method](values, startTime);
// 	} else if (Array.isArray(values)) {
// 		let t = startTime;
// 		const [, value] = values[0];
// 		param[method](value, t);
// 		for (const [time, value] of values) {
// 			t += time;
// 			param.linearRampToValueAtTime(value, t);
// 		}
// 	} else if ("type" in values && values.type === "linearRamp") {
// 		setAudioParam(param, startTime, values.from);
// 		setAudioParam(
// 			param,
// 			startTime + values.at,
// 			values.value,
// 			"linearRampToValueAtTime",
// 		);
// 	} else {
// 		param[method](0, startTime);
// 		values.node.connect(param);
// 		values.start(startTime);
// 	}
// };
