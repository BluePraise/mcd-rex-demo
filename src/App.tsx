import React from "react";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import SchematicView from "./components/schematicView.tsx";
import SchematicsLanding from "./components/SchematicsLanding.tsx";
import "./styles/main.css";

const LandingPageWrapper: React.FC = () => {
	const navigate = useNavigate();

	const handleSelectSchematic = (id: number) => {
		navigate(`/schematic/${id}`);
	};

	return <SchematicsLanding onSelectSchematic={handleSelectSchematic} />;
};

const App: React.FC = () => {
	return (
		<BrowserRouter>
			<div className="app">
				<Routes>
					<Route path="/" element={<LandingPageWrapper />} />
					<Route path="/schematic/:id" element={<SchematicView />} />
				</Routes>
			</div>
		</BrowserRouter>
	);
};

export default App;
