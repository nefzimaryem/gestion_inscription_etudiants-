import React from "react";
import { Link } from "react-router-dom";
import "./TimetablePage.css";
import logoA from '../src/img/11.png';
import logoB from '../src/img/44.png';

const TimetablePage = () => {
  const specialties = [
    {
      name: "Pilot",
      scheduleLink: "/schedules/pilot",
      details: "Matières principales : Aérodynamique, Navigation, Communication.",
    },
    {
      name: "Aircraft Maintenance Technician",
      scheduleLink: "/schedules/maintenance",
      details: "Matières principales : Maintenance moteur, Électronique, Sécurité.",
    },
    {
      name: "Flight Dispatcher",
      scheduleLink: "/schedules/dispatcher",
      details: "Matières principales : Planification des vols, Météorologie, Régulations aériennes.",
    },
    {
      name: "Ground Handling Agent",
      scheduleLink: "/schedules/ground-agent",
      details: "Matières principales : Gestion des passagers, Opérations au sol.",
    },
  ];

  return (
    <div>
      <div className="students">
      <img src={logoA} alt="logoA" className="logoAFA"/>
      <Link to="/students" className="students-link">
      View the list of students
        </Link>
      </div>
     
      
<div className="timetable-container">
      <div className="blocA">
        <p className="text">V o t r e <span className="text2">Succés</span>  
        <br/>&      N o t r e <span className="text2">Responsibilité </span> </p> 
        <p className="afa">Fondée en 1998 à l’initiative de professionnels du monde de l’aviation,
          <br/>l’Airline Flight Academy (AFA) est la seule école de formation multidisciplinaire en aéronautique .
          Elle offre à ses étudiants des perspectives d’embauches diversifiées à travers la formation des Pilotes, 
          d’Agents Techniques d’Exploitation et des Mécaniciens d’Entretien d’Aéronefs.<br/>
L’AFA est fière du grand nombre de ses diplômés travaillent aussi bien en Tunisie qu’à travers plusieurs autres pays et spécialement aux pays du Golf..
        </p>
        <img src={logoB} alt="logoB" className="image11"/>
        
      </div>
      
      <div className="specialties">
        {specialties.map((specialty) => (
          <div key={specialty.name} className="specialty-card">
            <h2>{specialty.name}</h2>
            <p>{specialty.details}</p>
            <Link to={specialty.scheduleLink} className="schedule-link">
              Voir l'emploi du temps
            </Link>
          </div>
        ))}
      </div>
      
    </div>
    </div>
    
  );
};

export default TimetablePage;
