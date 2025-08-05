import React, { useEffect, useState } from 'react';
import api from '../api';
import { motion } from 'framer-motion';

const AdminView = () => {
  const [interns, setInterns] = useState([]);
  const [volunteers, setVolunteers] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchApplicants = async () => {
      try {
        const internsRes = await api.get('/interns');
        const volunteersRes = await api.get('/volunteers');
        setInterns(internsRes.data);
        setVolunteers(volunteersRes.data);
      } catch (err) {
        setError('Failed to load applicants: ' + (err.response?.data?.message || err.message));
      }
    };

    fetchApplicants();
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.7 }}
      style={{ padding: '2rem' }}
    >
      <h2>Admin Applicant View</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <section>
        <h3>Interns</h3>
        {interns.length === 0 ? (
          <p>No interns found.</p>
        ) : (
          <table border="1" cellPadding="5" style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>University</th>
                <th>Major</th>
                <th>Department</th>
              </tr>
            </thead>
            <tbody>
              {interns.map(intern => (
                <tr key={intern.id}>
                  <td>{intern.name}</td>
                  <td>{intern.email}</td>
                  <td>{intern.university}</td>
                  <td>{intern.major}</td>
                  <td>{intern.department}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      <section style={{ marginTop: '2rem' }}>
        <h3>Volunteers</h3>
        {volunteers.length === 0 ? (
          <p>No volunteers found.</p>
        ) : (
          <table border="1" cellPadding="5" style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Skills</th>
                <th>Availability</th>
              </tr>
            </thead>
            <tbody>
              {volunteers.map(vol => (
                <tr key={vol.id}>
                  <td>{vol.name}</td>
                  <td>{vol.email}</td>
                  <td>{vol.skills}</td>
                  <td>{vol.availability}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </motion.div>
  );
};

export default AdminView;
