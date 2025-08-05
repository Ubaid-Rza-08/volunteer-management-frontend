import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { volunteerAPI, internAPI } from '../services/api';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [volunteers, setVolunteers] = useState([]);
  const [interns, setInterns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedPerson, setSelectedPerson] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [volunteersRes, internsRes] = await Promise.all([
        volunteerAPI.getAllVolunteers(),
        internAPI.getAllInterns()
      ]);
      setVolunteers(volunteersRes.data);
      setInterns(internsRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, type) => {
    if (window.confirm(`Are you sure you want to delete this ${type}?`)) {
      try {
        if (type === 'volunteer') {
          await volunteerAPI.deleteVolunteer(id);
          setVolunteers(volunteers.filter(v => v.id !== id));
        } else {
          await internAPI.deleteIntern(id);
          setInterns(interns.filter(i => i.id !== id));
        }
      } catch (error) {
        console.error('Error deleting:', error);
        alert('Failed to delete. Please try again.');
      }
    }
  };

  const openModal = (person, type) => {
    setSelectedPerson({ ...person, type });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedPerson(null);
  };

  const stats = {
    totalVolunteers: volunteers.length,
    totalInterns: interns.length,
    totalUsers: volunteers.length + interns.length,
    activeToday: Math.floor((volunteers.length + interns.length) * 0.7)
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner">
          <i className="fas fa-spinner fa-spin"></i>
          <p>Loading admin dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container admin-dashboard">
      <div className="dashboard-header" data-aos="fade-down">
        <div className="welcome-section">
          <div className="user-avatar large admin">
            <i className="fas fa-shield-alt"></i>
          </div>
          <div className="welcome-content">
            <h1>Admin Dashboard</h1>
            <p>Manage your intern and volunteer community</p>
          </div>
        </div>
      </div>

      <div className="dashboard-nav" data-aos="fade-right">
        <button 
          className={`nav-tab ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          <i className="fas fa-tachometer-alt"></i>
          Overview
        </button>
        <button 
          className={`nav-tab ${activeTab === 'volunteers' ? 'active' : ''}`}
          onClick={() => setActiveTab('volunteers')}
        >
          <i className="fas fa-heart"></i>
          Volunteers ({volunteers.length})
        </button>
        <button 
          className={`nav-tab ${activeTab === 'interns' ? 'active' : ''}`}
          onClick={() => setActiveTab('interns')}
        >
          <i className="fas fa-graduation-cap"></i>
          Interns ({interns.length})
        </button>
      </div>

      <div className="dashboard-content">
        {activeTab === 'overview' && (
          <div className="overview-section" data-aos="fade-up">
            <div className="stats-grid admin-stats">
              <div className="stat-card" data-aos="zoom-in" data-aos-delay="100">
                <div className="stat-icon total">
                  <i className="fas fa-users"></i>
                </div>
                <div className="stat-content">
                  <h3>{stats.totalUsers}</h3>
                  <p>Total Community Members</p>
                </div>
              </div>
              <div className="stat-card" data-aos="zoom-in" data-aos-delay="200">
                <div className="stat-icon volunteers">
                  <i className="fas fa-heart"></i>
                </div>
                <div className="stat-content">
                  <h3>{stats.totalVolunteers}</h3>
                  <p>Active Volunteers</p>
                </div>
              </div>
              <div className="stat-card" data-aos="zoom-in" data-aos-delay="300">
                <div className="stat-icon interns">
                  <i className="fas fa-graduation-cap"></i>
                </div>
                <div className="stat-content">
                  <h3>{stats.totalInterns}</h3>
                  <p>Current Interns</p>
                </div>
              </div>
              <div className="stat-card" data-aos="zoom-in" data-aos-delay="400">
                <div className="stat-icon active">
                  <i className="fas fa-check-circle"></i>
                </div>
                <div className="stat-content">
                  <h3>{stats.activeToday}</h3>
                  <p>Active Today</p>
                </div>
              </div>
            </div>

            <div className="admin-actions" data-aos="fade-up" data-aos-delay="500">
              <h3>Management Actions</h3>
              <div className="action-grid">
                <div className="action-card">
                  <i className="fas fa-user-plus"></i>
                  <h4>Add New Volunteer</h4>
                  <p>Register a new volunteer</p>
                  <button className="btn btn-primary">Add Volunteer</button>
                </div>
                <div className="action-card">
                  <i className="fas fa-graduation-cap"></i>
                  <h4>Add New Intern</h4>
                  <p>Register a new intern</p>
                  <button className="btn btn-primary">Add Intern</button>
                </div>
                <div className="action-card">
                  <i className="fas fa-chart-bar"></i>
                  <h4>View Reports</h4>
                  <p>Generate system reports</p>
                  <button className="btn btn-secondary">View Reports</button>
                </div>
                <div className="action-card">
                  <i className="fas fa-cog"></i>
                  <h4>System Settings</h4>
                  <p>Configure system settings</p>
                  <button className="btn btn-secondary">Settings</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'volunteers' && (
          <div className="management-section" data-aos="fade-up">
            <div className="section-header">
              <h3><i className="fas fa-heart"></i> Volunteer Management</h3>
              <button className="btn btn-primary">
                <i className="fas fa-plus"></i>
                Add New Volunteer
              </button>
            </div>
            <div className="table-container">
              <table className="management-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Skills</th>
                    <th>Availability</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {volunteers.map((volunteer) => (
                    <tr key={volunteer.id}>
                      <td>
                        <div className="person-cell">
                          <div className="person-avatar small">
                            {volunteer.name.charAt(0).toUpperCase()}
                          </div>
                          <span>{volunteer.name}</span>
                        </div>
                      </td>
                      <td>{volunteer.email}</td>
                      <td>{volunteer.skills}</td>
                      <td>{volunteer.availability}</td>
                      <td>
                        <div className="action-buttons">
                          <button 
                            className="btn btn-sm btn-primary"
                            onClick={() => openModal(volunteer, 'volunteer')}
                          >
                            <i className="fas fa-eye"></i>
                          </button>
                          <button 
                            className="btn btn-sm btn-secondary"
                            onClick={() => {/* Edit functionality */}}
                          >
                            <i className="fas fa-edit"></i>
                          </button>
                          <button 
                            className="btn btn-sm btn-danger"
                            onClick={() => handleDelete(volunteer.id, 'volunteer')}
                          >
                            <i className="fas fa-trash"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'interns' && (
          <div className="management-section" data-aos="fade-up">
            <div className="section-header">
              <h3><i className="fas fa-graduation-cap"></i> Intern Management</h3>
              <button className="btn btn-primary">
                <i className="fas fa-plus"></i>
                Add New Intern
              </button>
            </div>
            <div className="table-container">
              <table className="management-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>University</th>
                    <th>Department</th>
                    <th>Duration</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {interns.map((intern) => (
                    <tr key={intern.id}>
                      <td>
                        <div className="person-cell">
                          <div className="person-avatar small">
                            {intern.name.charAt(0).toUpperCase()}
                          </div>
                          <span>{intern.name}</span>
                        </div>
                      </td>
                      <td>{intern.email}</td>
                      <td>{intern.university}</td>
                      <td>{intern.department}</td>
                      <td>
                        {intern.startDate && intern.endDate 
                          ? `${new Date(intern.startDate).toLocaleDateString()} - ${new Date(intern.endDate).toLocaleDateString()}`
                          : 'Not specified'
                        }
                      </td>
                      <td>
                        <div className="action-buttons">
                          <button 
                            className="btn btn-sm btn-primary"
                            onClick={() => openModal(intern, 'intern')}
                          >
                            <i className="fas fa-eye"></i>
                          </button>
                          <button 
                            className="btn btn-sm btn-secondary"
                            onClick={() => {/* Edit functionality */}}
                          >
                            <i className="fas fa-edit"></i>
                          </button>
                          <button 
                            className="btn btn-sm btn-danger"
                            onClick={() => handleDelete(intern.id, 'intern')}
                          >
                            <i className="fas fa-trash"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Detail Modal */}
      {showModal && selectedPerson && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content detail-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>
                <i className={`fas ${selectedPerson.type === 'volunteer' ? 'fa-heart' : 'fa-graduation-cap'}`}></i>
                {selectedPerson.type === 'volunteer' ? 'Volunteer' : 'Intern'} Details
              </h3>
              <button onClick={closeModal} className="modal-close">
                <i className="fas fa-times"></i>
              </button>
            </div>
            
            <div className="modal-body">
              <div className="person-details">
                <div className="person-avatar large">
                  {selectedPerson.name.charAt(0).toUpperCase()}
                </div>
                <div className="person-info-detailed">
                  <h4>{selectedPerson.name}</h4>
                  <p className="person-email">{selectedPerson.email}</p>
                  {selectedPerson.phoneNumber && (
                    <p className="person-phone">
                      <i className="fas fa-phone"></i>
                      {selectedPerson.phoneNumber}
                    </p>
                  )}
                </div>
              </div>

              <div className="details-grid">
                {selectedPerson.type === 'volunteer' ? (
                  <>
                    <div className="detail-item">
                      <label>Skills:</label>
                      <span>{selectedPerson.skills || 'Not specified'}</span>
                    </div>
                    <div className="detail-item">
                      <label>Availability:</label>
                      <span>{selectedPerson.availability || 'Not specified'}</span>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="detail-item">
                      <label>University:</label>
                      <span>{selectedPerson.university || 'Not specified'}</span>
                    </div>
                    <div className="detail-item">
                      <label>Major:</label>
                      <span>{selectedPerson.major || 'Not specified'}</span>
                    </div>
                    <div className="detail-item">
                      <label>Department:</label>
                      <span>{selectedPerson.department || 'Not specified'}</span>
                    </div>
                    <div className="detail-item">
                      <label>Start Date:</label>
                      <span>{selectedPerson.startDate ? new Date(selectedPerson.startDate).toLocaleDateString() : 'Not specified'}</span>
                    </div>
                    <div className="detail-item">
                      <label>End Date:</label>
                      <span>{selectedPerson.endDate ? new Date(selectedPerson.endDate).toLocaleDateString() : 'Not specified'}</span>
                    </div>
                  </>
                )}
                <div className="detail-item">
                  <label>Created:</label>
                  <span>{selectedPerson.createdAt ? new Date(selectedPerson.createdAt).toLocaleDateString() : 'Not specified'}</span>
                </div>
              </div>
            </div>
            
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={closeModal}>
                Close
              </button>
              <button className="btn btn-primary">
                <i className="fas fa-edit"></i>
                Edit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;