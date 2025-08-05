import React, { useState } from 'react';
import api from '../api';
import { motion } from 'framer-motion';

const VolunteerRegistration = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phoneNumber: '',
    skills: '',
    availability: '',
  });

  const [message, setMessage] = useState(null);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      await api.post('/volunteers', form);
      setMessage('Volunteer registered successfully!');
      setForm({
        name: '',
        email: '',
        phoneNumber: '',
        skills: '',
        availability: '',
      });
    } catch (error) {
      setMessage('Error registering volunteer: ' + (error.response?.data?.message || error.message));
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.7 }}
      style={{ maxWidth: '500px', margin: '2rem auto', padding: '1rem' }}
    >
      <h2>Volunteer Registration</h2>
      {message && <p>{message}</p>}
      <form onSubmit={handleSubmit}>
        <input name="name" value={form.name} onChange={handleChange} placeholder="Full Name" required />
        <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="Email" required />
        <input name="phoneNumber" value={form.phoneNumber} onChange={handleChange} placeholder="Phone Number" />
        <input name="skills" value={form.skills} onChange={handleChange} placeholder="Skills" />
        <input name="availability" value={form.availability} onChange={handleChange} placeholder="Availability" />
        <button type="submit">Register</button>
      </form>
    </motion.div>
  );
};

export default VolunteerRegistration;
