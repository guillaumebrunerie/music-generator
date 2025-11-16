import type { PortType, PortTypeBuilder } from "flume";

export const portForType = (
	ports: { [portType: string]: PortTypeBuilder },
	type: string | undefined,
	options?: Partial<PortType>,
) => {
	if (!type) {
		return [];
	}
	const typeCapitalized = type[0].toUpperCase() + type.slice(1);
	return [
		ports[type]({
			label: typeCapitalized,
			...options,
		}),
	];
};

export const portForTypeWithoutControls = (
	ports: { [portType: string]: PortTypeBuilder },
	type: string | undefined,
	options?: Partial<PortType>,
) => {
	if (!type || type == "sound" || type == "trigger" || type == "signal") {
		return [];
	}
	const typeCapitalized = type[0].toUpperCase() + type.slice(1);
	return [
		ports[type]({
			label: typeCapitalized,
			hidePort: true,
			...options,
		}),
	];
};
