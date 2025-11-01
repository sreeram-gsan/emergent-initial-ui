import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./components/LandingPage";
import DemoSelect from "./components/DemoSelect";
import StudentDashboard from "./components/StudentDashboard";
import ProfessorDashboard from "./components/ProfessorDashboard";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/demo-select" element={<DemoSelect />} />
          <Route path="/student" element={<StudentDashboard />} />
          <Route path="/professor" element={<ProfessorDashboard />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
