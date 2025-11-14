/** @jsxImportSource . */

import { createContext, use } from "react";
import { setCurrentAudioContext, type JSX } from "./jsx-runtime";

const AudioContextContext = createContext<AudioContext | null>(null);
export const useAudioContext = () => {
	const ctx = use(AudioContextContext);
	if (!ctx) {
		throw new Error("No audio context");
	}
	return ctx;
};

export const createAudioRoot = () => {
	const ctx = new AudioContext();
	setCurrentAudioContext(ctx);
	return {
		render: (piece: JSX.Element) => {
			piece.node.connect(ctx.destination);
			piece.start(ctx.currentTime);
		},
	};
};
