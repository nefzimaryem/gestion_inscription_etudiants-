import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import RegistrationPage from "./RegistrationPage";
import SignIn from "./SignIn";
import TimetablePage from "./TimetablePage";
import SchedulePage from "./SchedulePage";
import StudentListPage from "./StudentListPage";


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<RegistrationPage />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/timetable" element={<TimetablePage />} />
        <Route path="/schedules/:specialty" element={<SchedulePage />} />
        <Route path="/students" element={<StudentListPage />} />
      </Routes>
    </Router>
  );
}

export default App;
