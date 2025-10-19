export type VaryingNumber = number | [number, number][];

export const setAudioParam = (
	param: AudioParam,
	startTime: number,
	values: VaryingNumber,
) => {
	if (typeof values == "number") {
		param.setValueAtTime(values, startTime);
	} else {
		let t = startTime;
		const [, value] = values[0];
		param.setValueAtTime(value, t);
		for (const [time, value] of values) {
			t += time;
			param.linearRampToValueAtTime(value, t);
		}
	}
};
