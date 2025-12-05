import React from "react";
import { useParams, Link } from "react-router-dom";
import "./SchedulePage.css";
import logoB from '../src/img/11.png';

const SchedulePage = () => {
  const { specialty } = useParams();

  const scheduleImages = {
    pilot: require("../src/img/t1.png"),
    maintenance: require("../src/img/t2.png"),
    dispatcher: require("../src/img/t3.png"),
    "ground-agent": require("../src/img/t4.png"),
  };

  const scheduleImage = scheduleImages[specialty];

  if (!scheduleImage) {
    return (
      <div className="error-container">
        <h1>Erreur</h1>
        <p>L'emploi du temps demandé est introuvable.</p>
        <div className="back-button">
          <Link to="/upload" className="back-link">
            Retour
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="schedule-container">
    <div>
    <img src={logoB} alt="logoB" className="image1"/>
    </div>
      
      <h1 className="emp">Emploi du Temps : {specialty.replace("-", " ")}</h1>
      <img
        src={scheduleImage}
        alt={`Emploi du temps pour ${specialty}`}
        className="schedule-image"
      />
      <div className="back-button">
        <Link to="/timetable" className="back-link">
          Retour
        </Link>
      </div>
    </div>
  );
};

export default SchedulePage;
