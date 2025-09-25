import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "./Dashboard/Dashboard";
import Issuance from "./Issuance/Issuance";
import Students from "./Students/Students";
import Equipments from "./Equipments/Equipments";
import Reports from "./Reports/Reports";

function App() {
  return (
    <Router>
      <div className="font-display bg-background-light dark:bg-background-dark min-h-screen">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/issuance" element={<Issuance />} />
          <Route path="students" element={<Students />} />
          <Route path="equipments" element={<Equipments />} />
          <Route path="reports" element={<Reports />} />
          
        </Routes>
      </div>
    </Router>
  );
}

export default App;
