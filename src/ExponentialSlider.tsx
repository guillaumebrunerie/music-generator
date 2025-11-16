import { useRef, useState } from "react";

type ExponentialSliderProps = {
	baseValue: number;
	inputFactor: number;
	factor: number;
	stepsByFactor: number;
	min: number;
	max: number;
	ticks?: number[];

	label: string;
	render: (value: number) => string;
	value: number;
	onChange: (f: number) => void;
};

export const ExponentialSlider = ({
	baseValue,
	inputFactor = 1,
	factor,
	stepsByFactor,
	min,
	max,

	label,
	render,
	value,
	onChange,
}: ExponentialSliderProps) => {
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
		<div>
			<label style={{ fontSize: "13px" }}>
				{label}:{" "}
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
			</label>
		</div>
	);
};

type EditableValueProps = {
	value: number;
	moveBy: (value: number, deltaPx: number) => number;
	moveBetween: (oldValue: number, newValue: number) => number;
	onChange: (v: number) => void;
	render: (value: number) => string;
	renderInput: (value: number) => string;
	parseInput: (input: string) => number;
};

const EditableValue = ({
	value,
	moveBy,
	moveBetween,
	onChange,
	render,
	renderInput,
	parseInput,
}: EditableValueProps) => {
	const isPointerDown = useRef(false);
	const savedMovement = useRef(0);
	const timeClicked = useRef(0);
	const pixelsMoved = useRef(0);
	const onPointerDown = (event: React.PointerEvent) => {
		event.preventDefault();
		isPointerDown.current = true;
		savedMovement.current = 0;
		timeClicked.current = performance.now();
		pixelsMoved.current = 0;
		event.currentTarget.setPointerCapture(event.pointerId);
	};
	const onPointerMove = (event: React.PointerEvent) => {
		if (!isPointerDown.current) {
			return;
		}
		pixelsMoved.current +=
			Math.abs(event.movementX) + Math.abs(event.movementY);
		const movement = savedMovement.current + event.movementX;
		const newValue = moveBy(value, movement);
		onChange(newValue);
		savedMovement.current = movement - moveBetween(value, newValue);
	};
	const onPointerUp = (event: React.PointerEvent) => {
		if (
			performance.now() - timeClicked.current < 200 &&
			pixelsMoved.current < 5
		) {
			setIsClicked(true);
			setInnerValue(renderInput(value));
		}
		isPointerDown.current = false;
		savedMovement.current = 0;
		event.currentTarget.releasePointerCapture(event.pointerId);
	};

	const [isClicked, setIsClicked] = useState(false);
	const [innerValue, setInnerValue] = useState(value.toString());
	const onInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		const newValue = event.target.value;
		setInnerValue(newValue);
		const parsedValue = parseInput(newValue);
		onChange(parsedValue);
	};
	const onInputBlur = () => {
		setIsClicked(false);
	};
	const onInputKeyDown = (event: React.KeyboardEvent) => {
		if (event.key === "Enter") {
			setIsClicked(false);
		}
	};

	return isClicked ?
			<input
				autoFocus
				type="text"
				style={{
					display: "inline",
					fieldSizing: "content",
					minWidth: "40px",
				}}
				value={innerValue}
				onChange={onInputChange}
				onBlur={onInputBlur}
				onKeyDown={onInputKeyDown}
			/>
		:	<span
				style={{
					color: "#0900BB",
					fontWeight: "bold",
					cursor: "pointer",
				}}
				onPointerDown={onPointerDown}
				onPointerMove={onPointerMove}
				onPointerUp={onPointerUp}
			>
				{render(value)}
			</span>;
};
