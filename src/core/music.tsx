/** @jsxImportSource . */

// import { Boom, Boom2, HiHat, KickDrum, SnareDrum } from "./Boom";
import { Filter } from "./primitives/Filter";
import { Gain } from "./primitives/Gain";
import { createAudioRoot } from "./play";
// import { Delay } from "./primitives/Delay";
import { Oscillator } from "./primitives/Oscillator";
import { StereoPanner } from "./primitives/StereoPanner";
import { ADSR } from "./ADSR";
import { WhiteNoise } from "./primitives/WhiteNoise";
import { Constant } from "./primitives/Constant";
import { Compressor } from "./primitives/Compressor";
import { Delay } from "./primitives/Delay";
// import { Constant } from "./primitives/Constant";

const AudioPiece = Gain;
const Offset = Constant;

const Piece1 = () => {
	// @refresh reset
	return (
		<AudioPiece duration={12}>
			{/* Tonal pulses left/right, spaced in time */}
			{[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((t) => (
				<Delay time={t} key={`pulseL-${t}`}>
					<StereoPanner pan={-0.5}>
						<ADSR
							attackDur={0.01}
							decayDur={0.05}
							sustainVol={0.3}
							releaseDur={0.1}
						>
							<Oscillator
								type="sine"
								frequency={220 + (t % 2 ? 4 : 0)}
							/>
						</ADSR>
					</StereoPanner>
					<StereoPanner pan={0.5}>
						<ADSR
							attackDur={0.01}
							decayDur={0.05}
							sustainVol={0.3}
							releaseDur={0.1}
						>
							<Oscillator
								type="sine"
								frequency={224 + (t % 2 ? 4 : 0)}
							/>
						</ADSR>
					</StereoPanner>
				</Delay>
			))}

			{/* Random high-frequency clicks */}
			{Array.from({ length: 60 }).map((_, i) => {
				const t = Math.random() * 12;
				return (
					<Delay time={t} key={`click-${i}`}>
						<ADSR
							attackDur={0.001}
							decayDur={0.01}
							sustainVol={0.1}
							releaseDur={0.02}
						>
							<WhiteNoise />
						</ADSR>
					</Delay>
				);
			})}

			{/* Slow noise pad with long sustain */}
			<Delay time={0}>
				<ADSR
					attackDur={0.5}
					decayDur={0.5}
					sustainVol={0.2}
					sustainDur={10}
					releaseDur={1}
				>
					<Filter type="lowpass" frequency={400}>
						<WhiteNoise />
					</Filter>
				</ADSR>
			</Delay>

			{/* Tremolo drone */}
			<Delay time={0}>
				<Gain
					gain={
						<Gain gain={0.5}>
							<Offset offset={0.5} />
							<Oscillator type="sine" frequency={0.2} />
							{/* 0.2 Hz LFO */}
						</Gain>
					}
				>
					<Oscillator type="sine" frequency={440} />
				</Gain>
			</Delay>

			{/* Master compressor */}
			<Compressor threshold={-20} ratio={6} attack={0.01} release={0.1}>
				{/* All above nodes go through this */}
			</Compressor>
		</AudioPiece>
	);
};

const Piece2 = () => {
	return (
		<AudioPiece duration={12}>
			{/* Kick drums */}
			{[0, 6, 12].map((t, i) => (
				<Delay time={t} key={`kick-${i}`}>
					<ADSR
						attackDur={0.001}
						decayDur={0.05}
						sustainVol={0.5}
						releaseDur={0.1}
					>
						<WhiteNoise />
					</ADSR>
					<ADSR
						attackDur={0.001}
						decayDur={0.05}
						sustainVol={0.5}
						releaseDur={0.1}
					>
						<Oscillator type="sine" frequency={60 + i * 5} />
					</ADSR>
				</Delay>
			))}

			{/* Tonal pulses left/right every 1s, slightly detuned */}
			{[0.5, 1.5, 2.5, 3.5, 4.5, 5.5, 6.5, 7.5, 8.5, 9.5, 10.5, 11.5].map(
				(t) => (
					<Delay time={t} key={`pulse-${t}`}>
						<StereoPanner pan={-0.5}>
							<ADSR
								attackDur={0.01}
								decayDur={0.05}
								sustainVol={0.25}
								releaseDur={0.1}
							>
								<Oscillator
									type="sine"
									frequency={220 + Math.random() * 4}
								/>
							</ADSR>
						</StereoPanner>
						<StereoPanner pan={0.5}>
							<ADSR
								attackDur={0.01}
								decayDur={0.05}
								sustainVol={0.25}
								releaseDur={0.1}
							>
								<Oscillator
									type="sine"
									frequency={224 + Math.random() * 4}
								/>
							</ADSR>
						</StereoPanner>
					</Delay>
				),
			)}

			{/* Random high-frequency clicks throughout */}
			{Array.from({ length: 80 }).map((_, i) => {
				const t = Math.random() * 12;
				return (
					<Delay time={t} key={`click-${i}`}>
						<ADSR
							attackDur={0.001}
							decayDur={0.01}
							sustainVol={0.05}
							releaseDur={0.02}
						>
							<WhiteNoise />
						</ADSR>
					</Delay>
				);
			})}

			{/* Slow evolving pad with filtered noise */}
			<Delay time={0}>
				<ADSR
					attackDur={0.5}
					decayDur={0.5}
					sustainVol={0.2}
					sustainDur={10}
					releaseDur={1}
				>
					<Filter
						type="lowpass"
						frequency={300 + Math.random() * 800}
					>
						<WhiteNoise />
					</Filter>
				</ADSR>
			</Delay>

			{/* Tremolo drone for subtle motion */}
			<Delay time={0}>
				<Gain
					gain={
						<Gain gain={0.5}>
							<Offset offset={0.5} />
							<Oscillator type="sine" frequency={0.25} />
							{/* 0.25 Hz LFO for tremolo */}
						</Gain>
					}
				>
					<Oscillator type="sine" frequency={440} />
				</Gain>
			</Delay>

			{/* Master compression */}
			<Compressor threshold={-20} ratio={6} attack={0.01} release={0.1}>
				{/* All child nodes go through this */}
			</Compressor>
		</AudioPiece>
	);
};

const Piece3 = () => {
	return (
		<AudioPiece duration={12}>
			{/* Evolving sine cluster pads */}
			{Array.from({ length: 3 }).map((_, i) => (
				<Delay time={0} key={`pad-${i}`}>
					<ADSR
						attackDur={2}
						decayDur={1}
						sustainVol={0.2}
						sustainDur={9}
						releaseDur={2}
					>
						<Gain
							gain={
								<Gain gain={0.3}>
									<Offset offset={0.5} />
									<Oscillator
										type="sine"
										frequency={0.05 + Math.random() * 0.1}
									/>
									{/* slow LFO for subtle tremolo */}
								</Gain>
							}
						>
							<Oscillator
								type="sine"
								frequency={220 + i * 7 + Math.random() * 5}
							/>
							{/* slightly detuned cluster */}
						</Gain>
					</ADSR>
				</Delay>
			))}

			{/* Soft, filtered white noise to add airy texture */}
			<Delay time={0}>
				<ADSR
					attackDur={1}
					decayDur={2}
					sustainVol={0.1}
					sustainDur={8}
					releaseDur={1}
				>
					<Filter
						type="lowpass"
						frequency={600 + Math.random() * 800}
					>
						<WhiteNoise />
					</Filter>
				</ADSR>
			</Delay>

			{/* Sparse high-frequency sparkles */}
			{Array.from({ length: 20 }).map((_, i) => {
				const t = Math.random() * 12;
				return (
					<Delay time={t} key={`sparkle-${i}`}>
						<ADSR
							attackDur={0.01}
							decayDur={0.05}
							sustainVol={0.05}
							releaseDur={0.1}
						>
							<WhiteNoise />
						</ADSR>
					</Delay>
				);
			})}

			{/* Gentle stereo movement */}
			<Delay time={0}>
				<StereoPanner pan={-0.5}>
					<ADSR
						attackDur={0}
						decayDur={0}
						sustainVol={0.15}
						releaseDur={0}
					>
						<Oscillator type="sine" frequency={110} />
					</ADSR>
				</StereoPanner>
				<StereoPanner pan={0.5}>
					<ADSR
						attackDur={0}
						decayDur={0}
						sustainVol={0.15}
						releaseDur={0}
					>
						<Oscillator type="sine" frequency={113} />
					</ADSR>
				</StereoPanner>
			</Delay>

			{/* Master compression for gentle leveling */}
			<Compressor threshold={-30} ratio={2} attack={0.05} release={0.3} />
		</AudioPiece>
	);
};

const Piece4 = () => {
	return (
		<AudioPiece duration={12}>
			{/* Kick drum at 0, 6, 12 */}
			{[0, 6, 12].map((t, i) => (
				<Delay time={t} key={`kick-${i}`}>
					<ADSR
						attackDur={0.001}
						decayDur={0.05}
						sustainVol={0.5}
						releaseDur={0.1}
					>
						<WhiteNoise />
					</ADSR>
					<ADSR
						attackDur={0.001}
						decayDur={0.05}
						sustainVol={0.5}
						releaseDur={0.1}
					>
						<Oscillator type="sine" frequency={60 + i * 5} />
					</ADSR>
				</Delay>
			))}

			{/* Discrete melody */}
			{[
				{ t: 1, note: 261 }, // C4
				{ t: 2, note: 293 }, // D4
				{ t: 3, note: 329 }, // E4
				{ t: 4, note: 349 }, // F4
				{ t: 5, note: 392 }, // G4
				{ t: 7, note: 440 }, // A4
				{ t: 8, note: 392 }, // G4
				{ t: 9, note: 349 }, // F4
				{ t: 10, note: 329 }, // E4
				{ t: 11, note: 293 }, // D4
			].map(({ t, note }, i) => (
				<Delay time={t} key={`melody-${i}`}>
					<ADSR
						attackDur={0.05}
						decayDur={0.1}
						sustainVol={0.3}
						releaseDur={0.2}
					>
						<Oscillator type="sine" frequency={note} />
					</ADSR>
				</Delay>
			))}

			{/* Ambient pad */}
			<Delay time={0}>
				<ADSR
					attackDur={2}
					decayDur={1}
					sustainVol={0.2}
					sustainDur={9}
					releaseDur={1}
				>
					<Filter
						type="lowpass"
						frequency={300 + Math.random() * 800}
					>
						<WhiteNoise />
					</Filter>
				</ADSR>
			</Delay>

			{/* Tremolo drone */}
			<Delay time={0}>
				<Gain
					gain={
						<Gain gain={0.5}>
							<Offset offset={0.5} />
							<Oscillator type="sine" frequency={0.2} />
							{/* slow LFO */}
						</Gain>
					}
				>
					<Oscillator type="sine" frequency={440} />
				</Gain>
			</Delay>

			{/* High-frequency sparkles */}
			{Array.from({ length: 30 }).map((_, i) => {
				const t = Math.random() * 12;
				return (
					<Delay time={t} key={`sparkle-${i}`}>
						<ADSR
							attackDur={0.01}
							decayDur={0.05}
							sustainVol={0.05}
							releaseDur={0.1}
						>
							<WhiteNoise />
						</ADSR>
					</Delay>
				);
			})}

			{/* Master compression */}
			<Compressor threshold={-20} ratio={6} attack={0.01} release={0.1} />
		</AudioPiece>
	);
};

const Kick = () => {
	return (
		<ADSR
			attackDur={0.002}
			peakVol={1.5}
			decayDur={0.15}
			sustainVol={0.5}
			releaseDur={0.1}
		>
			<Oscillator
				type="sine"
				frequency={[
					[0, 80],
					[0.2, 50],
				]}
			/>
		</ADSR>
	);
};

export const Piece5 = () => {
	return (
		<Delay>
			{[...Array(12).keys()].map((i) => (
				<Delay time={i}>
					<Kick />
				</Delay>
			))}
			{/* <ADSR */}
			{/* 	attackDur={2} */}
			{/* 	decayDur={1} */}
			{/* 	sustainVol={0.3} */}
			{/* 	sustainDur={8} */}
			{/* 	releaseDur={2} */}
			{/* > */}
			{/* 	<Gain gain={0.2}> */}
			{/* 		<Oscillator type="sine" frequency={220} /> */}
			{/* 		<Oscillator type="sine" frequency={277} /> */}
			{/* 		<Oscillator type="sine" frequency={330} /> */}
			{/* 	</Gain> */}
			{/* </ADSR> */}
			{/* <ADSR */}
			{/* 	attackDur={3} */}
			{/* 	decayDur={1} */}
			{/* 	sustainVol={0.25} */}
			{/* 	sustainDur={6} */}
			{/* 	releaseDur={3} */}
			{/* > */}
			{/* 	<Gain gain={0.2}> */}
			{/* 		<Oscillator type="sine" frequency={220} /> */}
			{/* 		<Oscillator type="sine" frequency={221} /> */}
			{/* 		<Oscillator type="sine" frequency={223} /> */}
			{/* 	</Gain> */}
			{/* </ADSR> */}
			{/* <ADSR */}
			{/* 	attackDur={0.5} */}
			{/* 	decayDur={0.5} */}
			{/* 	sustainVol={0.2} */}
			{/* 	sustainDur={9} */}
			{/* 	releaseDur={1} */}
			{/* > */}
			{/* 	<Oscillator */}
			{/* 		type="sine" */}
			{/* 		frequency={[ */}
			{/* 			[0, 220], */}
			{/* 			[9, 330], */}
			{/* 		]} */}
			{/* 	/> */}
			{/* </ADSR> */}
			{/* <ADSR */}
			{/* 	attackDur={2} */}
			{/* 	decayDur={1} */}
			{/* 	sustainVol={0.2} */}
			{/* 	sustainDur={8} */}
			{/* 	releaseDur={2} */}
			{/* > */}
			{/* 	<Filter type="lowpass" frequency={400}> */}
			{/* 		<Gain gain={0.2}> */}
			{/* 			<Oscillator type="sine" frequency={220} /> */}
			{/* 			<Oscillator type="sine" frequency={261} /> */}
			{/* 			<Oscillator type="sine" frequency={329} /> */}
			{/* 		</Gain> */}
			{/* 	</Filter> */}
			{/* </ADSR> */}
			<ADSR
				attackDur={0}
				decayDur={0}
				sustainVol={0.2}
				sustainDur={12}
				releaseDur={0}
			>
				<Gain
					gain={
						<Gain gain={0.3}>
							<Offset offset={0.5} />
							<Oscillator type="sine" frequency={0.1} />
						</Gain>
					}
				>
					<Oscillator type="sine" frequency={220} />
					<Oscillator type="sine" frequency={261} />
				</Gain>
			</ADSR>
		</Delay>
	);
};

const Piece6 = () => {
	return (
		<Gain gain={0.7}>
			{/* Detuned harmonic cluster 1 */}
			<Delay time={0}>
				<ADSR
					attackDur={2}
					decayDur={1}
					sustainVol={0.25}
					sustainDur={8}
					releaseDur={2}
				>
					<Gain gain={0.2}>
						<Oscillator type="sine" frequency={220} />
						<Oscillator type="sine" frequency={221.5} />
						{/* slight detune */}
						<Oscillator type="sine" frequency={224} />
					</Gain>
				</ADSR>
			</Delay>

			{/* Detuned harmonic cluster 2, slightly higher register */}
			<Delay time={0}>
				<ADSR
					attackDur={2}
					decayDur={1}
					sustainVol={0.2}
					sustainDur={8}
					releaseDur={2}
				>
					<Gain gain={0.15}>
						<Oscillator type="sine" frequency={261} />
						<Oscillator type="sine" frequency={263} />
						<Oscillator type="sine" frequency={266} />
					</Gain>
				</ADSR>
			</Delay>

			{/* Filtered airy pad */}
			<Delay time={0}>
				<ADSR
					attackDur={1.5}
					decayDur={1}
					sustainVol={0.2}
					sustainDur={9}
					releaseDur={1}
				>
					<Filter
						type="lowpass"
						frequency={[
							[0, 300],
							[9, 1200], // slowly opens up over time
						]}
					>
						<Gain gain={0.2}>
							<Oscillator type="sine" frequency={196} />
							<Oscillator type="sine" frequency={220} />
						</Gain>
					</Filter>
				</ADSR>
			</Delay>

			{/* Slow tremolo modulation for subtle movement */}
			<Delay time={0}>
				<ADSR
					attackDur={0}
					decayDur={0}
					sustainVol={0.2}
					sustainDur={12}
					releaseDur={0}
				>
					<Gain
						gain={
							<Gain gain={0.3}>
								<Offset offset={0.5} />
								<Oscillator type="sine" frequency={0.05} />
								{/* 0.05 Hz LFO */}
							</Gain>
						}
					>
						<Oscillator type="sine" frequency={220} />
						<Oscillator type="sine" frequency={261} />
						<Oscillator type="sine" frequency={329} />
					</Gain>
				</ADSR>
			</Delay>

			{/* Gentle stereo movement */}
			<Delay time={0}>
				<StereoPanner pan={-0.3}>
					<ADSR
						attackDur={0}
						decayDur={0}
						sustainVol={0.15}
						sustainDur={12}
						releaseDur={0}
					>
						<Oscillator type="sine" frequency={110} />
					</ADSR>
				</StereoPanner>
				<StereoPanner pan={0.3}>
					<ADSR
						attackDur={0}
						decayDur={0}
						sustainVol={0.15}
						sustainDur={12}
						releaseDur={0}
					>
						<Oscillator type="sine" frequency={123} />
					</ADSR>
				</StereoPanner>
			</Delay>

			{/* Master compressor to smooth everything */}
		</Gain>
	);
};

export const playPiece = () => {
	const root = createAudioRoot();
	const piece = <Piece6 />;
	root.render(piece);
};
