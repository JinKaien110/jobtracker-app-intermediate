import React, { use, useState } from 'react';
import "../styles/Auth.css";


const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        passwordConfirm: ''
    });

    const [message, setMessage] = useState('');

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await fetch('/api/register', {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify(formData)
            });

            const data = await res.json();

            if(res.ok) {
                setMessage('Registration successful! You can now log in.');
            } else {
                setMessage(data.message || 'Registration failed.');
            }
        } catch (error) {
            setMessage('Error connecting to server.');
        }
    };

    return (
     <div className="auth-background">
      <div className="auth-container">
        <form className="auth-form" onSubmit={handleSubmit}>
          <h2 className="auth-title">Create Account</h2>
          <p className="auth-subtitle">Join us today! It's quick and easy.</p>

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="auth-input"
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
            className="auth-input"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
            className="auth-input"
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
            className="auth-input"
          />

          <button type="submit" className="auth-button">
            Register
          </button>

          {message && <p className="auth-message">{message}</p>}
        </form>
      </div>
    </div>
  );
}

export default Register;