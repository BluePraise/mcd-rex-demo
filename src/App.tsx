import React from "react";
import SchematicView from "./components/schematicView.tsx";
import "./styles/main.css";

const App: React.FC = () => {
	return (
		<div className="app">
			<SchematicView />
		</div>
	);
};

export default App;
