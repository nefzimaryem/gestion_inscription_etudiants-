import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./StudentListPage.css";
import logoA from '../src/img/11.png';

const StudentListPage = () => {
  const [students, setStudents] = useState([]);
  const [error, setError] = useState(null);
  const [editingStudentId, setEditingStudentId] = useState(null); // Track the student being edited
  const [updatedStudent, setUpdatedStudent] = useState({
    firstName: "",
    lastName: "",
    email: "",
    birthdate: "",
    training: "",
  });

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/users/all");
        setStudents(response.data);
      } catch (err) {
        setError("Failed to fetch student data.");
        console.error("Error fetching students:", err);
      }
    };

    fetchStudents();
  }, []);

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/users/${id}`);
      setStudents(students.filter((student) => student._id !== id));
    } catch (err) {
      setError("Failed to delete student.");
      console.error("Error deleting student:", err);
    }
  };

  const handleEditClick = (student) => {
    setEditingStudentId(student._id);
    setUpdatedStudent({
      firstName: student.firstName,
      lastName: student.lastName,
      email: student.email,
      birthdate: student.birthdate || "",
      training: student.training,
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUpdatedStudent((prevStudent) => ({
      ...prevStudent,
      [name]: value,
    }));
  };

  const handleUpdate = async (studentId) => {
    try {
      await axios.put(`http://localhost:5000/api/users/${studentId}`, updatedStudent);
      setStudents((prevStudents) =>
        prevStudents.map((student) =>
          student._id === studentId ? { ...student, ...updatedStudent } : student
        )
      );
      setEditingStudentId(null);
    } catch (err) {
      setError("Failed to update student.");
      console.error("Error updating student:", err);
    }
  };

  return (
    <div className="student-list-container">
      <img src={logoA} alt="logoA" className="logoAFA" />
      <h1 className="h1">Liste des Étudiants</h1>

      {error && <p className="error-message">{error}</p>}

      <table className="student-table">
        <thead>
          <tr>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Email</th>
            <th>Birthdate</th>
            <th>Training</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student._id}>
              <td>
                {editingStudentId === student._id ? (
                  <input
                    type="text"
                    name="firstName"
                    value={updatedStudent.firstName}
                    onChange={handleInputChange}
                  />
                ) : (
                  student.firstName
                )}
              </td>
              <td>
                {editingStudentId === student._id ? (
                  <input
                    type="text"
                    name="lastName"
                    value={updatedStudent.lastName}
                    onChange={handleInputChange}
                  />
                ) : (
                  student.lastName
                )}
              </td>
              <td>
                {editingStudentId === student._id ? (
                  <input
                    type="email"
                    name="email"
                    value={updatedStudent.email}
                    onChange={handleInputChange}
                  />
                ) : (
                  student.email
                )}
              </td>
              <td>
                {editingStudentId === student._id ? (
                  <input
                    type="date"
                    name="birthdate"
                    value={updatedStudent.birthdate}
                    onChange={handleInputChange}
                  />
                ) : (
                  student.birthdate || "N/A"
                )}
              </td>
              <td>
                {editingStudentId === student._id ? (
                  <input
                    type="text"
                    name="training"
                    value={updatedStudent.training}
                    onChange={handleInputChange}
                  />
                ) : (
                  student.training
                )}
              </td>
              <td>
                {editingStudentId === student._id ? (
                  <button onClick={() => handleUpdate(student._id)}>Save</button>
                ) : (
                  <button onClick={() => handleEditClick(student)}>Edit</button>
                )}
                <button onClick={() => handleDelete(student._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="back-button">
        <Link to="/timetable" className="back-link">
          Retour
        </Link>
      </div>
    </div>
  );
};

export default StudentListPage;
