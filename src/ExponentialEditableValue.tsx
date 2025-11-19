import { EditableValue } from "./EditableValue";

type ExponentialEditableValueProps = {
	baseValue: number;
	inputFactor: number;
	factor: number;
	stepsByFactor: number;
	min: number;
	max: number;

	render: (value: number) => string;
	value: number;
	onChange: (f: number) => void;
};

export const ExponentialEditableValue = ({
	baseValue,
	inputFactor = 1,
	factor,
	stepsByFactor,
	min,
	max,

	render,
	value,
	onChange,
}: ExponentialEditableValueProps) => {
	if (value === null) {
		value = 1;
	}
	const linearize = (value: number) => {
		return Math.round(
			(Math.log(value / baseValue) / Math.log(factor)) * stepsByFactor,
		);
	};
	const delinearize = (lValue: number) => {
		return Math.pow(factor, lValue / stepsByFactor) * baseValue;
	};

	return (
		<EditableValue
			value={value}
			moveBy={(value, deltaPx) => {
				const newLValue = linearize(value) + deltaPx;
				const newValue =
					delinearize(newLValue) <= min ? min : (
						Math.min(delinearize(newLValue), max)
					);
				return newValue;
			}}
			moveBetween={(oldValue, newValue) => {
				return linearize(newValue) - linearize(oldValue);
			}}
			onChange={onChange}
			render={render}
			renderInput={(v) => (v * inputFactor).toFixed(0)}
			parseInput={(input) => {
				const v = parseFloat(input) / inputFactor;
				return isNaN(v) ? min : v;
			}}
		/>
	);
};
