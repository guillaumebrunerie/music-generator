import type { NodeMap } from "flume";

export const defaultNodes: NodeMap = {
	yxMrZhLJOr: {
		x: 280.00002712673614,
		y: 75.55558268229167,
		type: "output",
		width: 200,
		connections: {
			inputs: {
				sound0: [
					{
						nodeId: "PdQUgyyfFE",
						portName: "sound",
					},
				],
			},
			outputs: {},
		},
		inputData: {
			sound0: {},
			sound1: {},
		},
		root: true,
		id: "yxMrZhLJOr",
	},
	CpzdHD0lcX: {
		id: "CpzdHD0lcX",
		x: -420.41691326678017,
		y: -45.09115734933168,
		type: "oscillator",
		width: 200,
		connections: {
			inputs: {},
			outputs: {
				sound: [
					{
						nodeId: "PdQUgyyfFE",
						portName: "sound0",
					},
				],
			},
		},
		inputData: {
			type: {
				waveform: "sine",
			},
			frequency: {
				frequency: 440,
			},
		},
	},
	PdQUgyyfFE: {
		id: "PdQUgyyfFE",
		x: 104.77783203125,
		y: 48.0850830078125,
		type: "gain",
		width: 200,
		connections: {
			inputs: {
				sound0: [
					{
						nodeId: "CpzdHD0lcX",
						portName: "sound",
					},
				],
				gain: [
					{
						nodeId: "f3UrL403Aw",
						portName: "gain",
					},
				],
			},
			outputs: {
				sound: [
					{
						nodeId: "yxMrZhLJOr",
						portName: "sound0",
					},
				],
			},
		},
		inputData: {
			gain: {
				gain: 1,
			},
			sound0: {},
			sound1: {},
		},
	},
	i5sY3ZkFm5: {
		id: "i5sY3ZkFm5",
		x: -684,
		y: -275.359375,
		type: "linearRampGain",
		width: 200,
		connections: {
			inputs: {},
			outputs: {
				gain: [
					{
						nodeId: "r3lQsr-ZJa",
						portName: "source",
					},
				],
			},
		},
		inputData: {
			source: {
				gain: 0,
			},
			time: {
				time: 0.05,
			},
			target: {
				gain: 1,
			},
		},
	},
	"r3lQsr-ZJa": {
		id: "r3lQsr-ZJa",
		x: -394.88885498046875,
		y: -305.2482604980469,
		type: "linearRampGain",
		width: 200,
		connections: {
			inputs: {
				source: [
					{
						nodeId: "i5sY3ZkFm5",
						portName: "gain",
					},
				],
			},
			outputs: {
				gain: [
					{
						nodeId: "PnRl1TvTnY",
						portName: "source",
					},
				],
			},
		},
		inputData: {
			source: {
				gain: 1,
			},
			time: {
				time: 0.25,
			},
			target: {
				gain: 0.4,
			},
		},
	},
	nbpblrkF_S: {
		id: "nbpblrkF_S",
		x: 372.8687016875924,
		y: -315.8547115684209,
		type: "gain",
		width: 200,
		connections: {
			inputs: {},
			outputs: {},
		},
		inputData: {
			gain: {
				gain: 1,
			},
			sound0: {},
		},
	},
	PnRl1TvTnY: {
		id: "PnRl1TvTnY",
		x: -73,
		y: -274.359375,
		type: "linearRampGain",
		width: 200,
		connections: {
			inputs: {
				source: [
					{
						nodeId: "r3lQsr-ZJa",
						portName: "gain",
					},
				],
			},
			outputs: {
				gain: [
					{
						nodeId: "f3UrL403Aw",
						portName: "source",
					},
				],
			},
		},
		inputData: {
			source: {
				gain: 1,
			},
			time: {
				time: 1,
			},
			target: {
				gain: 0.4,
			},
		},
	},
	f3UrL403Aw: {
		id: "f3UrL403Aw",
		x: 166.168638744053,
		y: -272.4271961812955,
		type: "linearRampGain",
		width: 200,
		connections: {
			inputs: {
				source: [
					{
						nodeId: "PnRl1TvTnY",
						portName: "gain",
					},
				],
			},
			outputs: {
				gain: [
					{
						nodeId: "PdQUgyyfFE",
						portName: "gain",
					},
				],
			},
		},
		inputData: {
			source: {
				gain: 1,
			},
			time: {
				time: 1.2,
			},
			target: {
				gain: 0,
			},
		},
	},
};
