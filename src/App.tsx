import "./App.css";
import { playPiece } from "./core/music";

export const App = () => {
	return (
		<>
			<h1>Music generator</h1>
			<div className="card">
				<button onClick={() => playPiece()}>Play</button>
			</div>
		</>
	);
};
