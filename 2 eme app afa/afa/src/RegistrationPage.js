import React, { useState } from 'react';
import { useNavigate , Link} from 'react-router-dom';
import axios from 'axios';
import '../src/RegistrationPage.css';
import './SignIn.css';

const RegistrationPage = () => {
  const navigate = useNavigate();
  const [errors, setErrors] = useState({}); 

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    birthdate: '',
    training: '',
    password: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    let formErrors = {};
    if (!formData.firstName) formErrors.firstName = "First Name is required";
    if (!formData.lastName) formErrors.lastName = "Last Name is required";
    if (!formData.email) formErrors.email = "Email is required";
    if (!formData.password) formErrors.password = "Password is required";
  
    setErrors(formErrors);
  
    if (Object.keys(formErrors).length === 0) {
      const dataToSubmit = { 
        ...formData 
      };
  
      console.log("Submitting form:", dataToSubmit);
  
      try {
        const response = await axios.post('http://localhost:5000/api/users/registration', dataToSubmit);
        console.log('Response received:', response);
  
        if (response.status === 201) {
          console.log('Form submitted successfully:', response.data);
          navigate('/timetable');
        }
      } catch (error) {
        console.error('Error submitting form data:', error);
        alert('An error occurred while submitting the form. Please try again.');
      }
    } else {
      alert('Please fill out the required fields.');
    }
  };
  
  
  
  return (
    <div className="registration-container">
      <div className="overlay"></div>
      <div className="header-text">
        <h1>WELCOME TO <br /> <br />AIRLINE FLIGHT <br /><br /> ACADEMY</h1>
      </div>
      <form className="form-wrapper" onSubmit={handleSubmit}>
        <label>First Name</label>
        <input
          type="text"
          name="firstName"
          value={formData.firstName}
          onChange={handleChange}
          required
        />
        {errors.firstName && <p className="error">{errors.firstName}</p>}

        <label>Last Name</label>
        <input
          type="text"
          name="lastName"
          value={formData.lastName}
          onChange={handleChange}
          required
        />
        {errors.lastName && <p className="error">{errors.lastName}</p>}

        <label>Email Address</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        {errors.email && <p className="error">{errors.email}</p>}

        <label>Password</label>
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          required
        />
        {errors.password && <p className="error">{errors.password}</p>}

        <label>Birthdate</label>
        <input
          type="date"
          name="birthdate"
          value={formData.birthdate}
          onChange={handleChange}
        />

        <label>Specify the training you want to join</label>
        <select
          name="training"
          value={formData.training}
          onChange={handleChange}
        >
          <option value="">-- Select an option --</option>
          <option value="pilot">Pilot</option>
          <option value="maintenance">Aircraft maintenance technician</option>
          <option value="dispatcher">Flight dispatcher</option>
          <option value="ground-agent">Ground handling agent</option>
        </select>

        <div className="button-nextt">
          <button type="submit">Next</button>
        </div>
        <p className="question">
        You have an account?
        <Link to="/signin" className="signup-link">
        Sign In
        </Link>
         </p>
      </form>
    </div>
  );
};

export default RegistrationPage;
