type DataByEventType = {
	// Base event
	trigger: {
		time: number;
	};
	// Piano events
	noteOn: {
		time: number;
		frequency: number;
	};
	noteOff: {
		time: number;
		frequency: number;
	};
	// Ramp events from Tone.js (incomplete)
	linearRampTo: {
		time: number;
		value: number;
		duration: number;
	};
	// Native ramp events
	setValueAtTime: {
		time: number;
		value: number;
	};
	setTargetAtTime: {
		time: number;
		value: number;
		timeConstant: number;
	};
	linearRampToValueAtTime: {
		time: number;
		value: number;
	};
	exponentialRampToValueAtTime: {
		time: number;
		value: number;
	};
	cancelScheduledValues: {
		time: number;
	};
	cancelAndHoldAtTime: {
		time: number;
	};
};

export type EventType = keyof DataByEventType;

export type TriggerEvent<T extends EventType = EventType> =
	T extends EventType ?
		{
			type: T;
			data: DataByEventType[T];
		}
	:	never;

export const validateEvent = (event: {
	type: string;
	data: {
		time?: number;
		value?: number;
		timeConstant?: number;
		frequency?: number;
	};
}) => {
	const { type, data } = event;
	switch (type) {
		case "trigger":
			if (data.time === undefined) {
				console.error("Missing time for 'trigger'");
			}
			break;
		case "setValue":
			if (data.value === undefined) {
				console.error("Missing value for 'setValue'");
			}
			break;
		case "noteOn":
			if (data.frequency === undefined) {
				console.error("Missing frequency for 'noteOn'");
			}
			if (data.time === undefined) {
				console.error("Missing time for 'noteOn'");
			}
			break;
		case "noteOff":
			if (data.frequency === undefined) {
				console.error("Missing frequency for 'noteOff'");
			}
			if (data.time === undefined) {
				console.error("Missing time for 'noteOff'");
			}
			break;
		case "setValueAtTime":
			if (data.value === undefined) {
				console.error("Missing value for 'setValueAtTime'");
			}
			if (data.time === undefined) {
				console.error("Missing time for 'setValueAtTime'");
			}
			break;
		case "setTargetAtTime":
			if (data.value === undefined) {
				console.error("Missing value for 'setTargetAtTime'");
			}
			if (data.time === undefined) {
				console.error("Missing time for 'setTargetAtTime'");
			}
			if (data.timeConstant === undefined) {
				console.error("Missing timeConstant for 'setTargetAtTime'");
			}
			break;
		case "linearRampToValueAtTime":
			if (data.value === undefined) {
				console.error("Missing value for 'linearRampToValueAtTime'");
			}
			if (data.time === undefined) {
				console.error("Missing time for 'linearRampToValueAtTime'");
			}
			break;
		case "exponentialRampToValueAtTime":
			if (data.value === undefined) {
				console.error(
					"Missing value for 'exponentialRampToValueAtTime'",
				);
			}
			if (data.value !== undefined && data.value <= 0) {
				console.error(
					"Invalid value for 'exponentialRampToValueAtTime'",
				);
			}
			if (data.time === undefined) {
				console.error(
					"Missing time for 'exponentialRampToValueAtTime'",
				);
			}
			break;
		case "cancelScheduledValues":
			if (data.time === undefined) {
				console.error("Missing time for 'cancelScheduledValues'");
			}
			break;
		case "cancelAndHoldAtTime":
			if (data.time === undefined) {
				console.error("Missing time for 'cancelAndHoldAtTime'");
			}
			break;
		default:
			console.error("Unknown ramp type:", type);
			break;
	}
};
