import { Slider } from "./Slider";

// pitchIndex is 0 for 440Hz, and ±1 for each semitone (12th of an octave)

const frequencyToPitchIndex = (frequency: number) => {
	return Math.round(12 * Math.log2(frequency / 440));
};

export const pitchIndexToFrequency = (pitchIndex: number) => {
	return 440 * Math.pow(2, pitchIndex / 12);
};

const pitchIndexToNote = (pitchIndex: number) => {
	const notes = "A,A#,B,C,C#,D,D#,E,F,F#,G,G#".split(",");
	const note = notes[((pitchIndex % 12) + 12) % 12];
	const octaves = "₀₁₂₃₄₅₆₇₈₉".split("");
	const octave = 5 + Math.floor((pitchIndex - 3) / 12);
	return `${note}${octaves[octave]}`;
};

// Standard 88-key piano
const lowestNote = -48;
const highestNote = 39;

export const NoteSlider = ({
	frequency,
	onChange,
}: {
	frequency: number;
	onChange: (f: number) => void;
}) => {
	const pitchIndex = frequencyToPitchIndex(frequency);
	return (
		<Slider
			label="Note"
			data={pitchIndex}
			min={lowestNote}
			max={highestNote}
			step={1}
			render={(pitchIndex) =>
				`${pitchIndexToNote(pitchIndex)} (${pitchIndexToFrequency(pitchIndex).toFixed(0)}Hz)`
			}
			onChange={(pitchIndex) =>
				onChange(pitchIndexToFrequency(pitchIndex))
			}
		/>
	);
};
