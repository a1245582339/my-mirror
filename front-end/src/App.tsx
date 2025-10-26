import { Route, Routes } from "react-router";
import "./App.css";
import SmallMirror from "./page/small-mirror/small-mirror";

const App = () => {
	return <Routes>
		<Route path="/small-mirror" element={<SmallMirror />} />
	</Routes>;
};

export default App;
