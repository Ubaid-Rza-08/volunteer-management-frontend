import React, { useState } from 'react';
import api from '../api';
import { motion } from 'framer-motion';

const InternRegistration = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phoneNumber: '',
    university: '',
    major: '',
    startDate: '',
    endDate: '',
    department: '',
  });

  const [message, setMessage] = useState(null);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      await api.post('/interns', form);
      setMessage('Intern registered successfully!');
      setForm({
        name: '',
        email: '',
        phoneNumber: '',
        university: '',
        major: '',
        startDate: '',
        endDate: '',
        department: '',
      });
    } catch (error) {
      setMessage('Error registering intern: ' + (error.response?.data?.message || error.message));
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.7 }}
      style={{ maxWidth: '500px', margin: '2rem auto', padding: '1rem' }}
    >
      <h2>Intern Registration</h2>
      {message && <p>{message}</p>}
      <form onSubmit={handleSubmit}>
        <input name="name" value={form.name} onChange={handleChange} placeholder="Full Name" required />
        <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="Email" required />
        <input name="phoneNumber" value={form.phoneNumber} onChange={handleChange} placeholder="Phone Number" />
        <input name="university" value={form.university} onChange={handleChange} placeholder="University" />
        <input name="major" value={form.major} onChange={handleChange} placeholder="Major" />
        <input type="date" name="startDate" value={form.startDate} onChange={handleChange} placeholder="Start Date" />
        <input type="date" name="endDate" value={form.endDate} onChange={handleChange} placeholder="End Date" />
        <input name="department" value={form.department} onChange={handleChange} placeholder="Department" />
        <button type="submit">Register</button>
      </form>
    </motion.div>
  );
};

export default InternRegistration;
