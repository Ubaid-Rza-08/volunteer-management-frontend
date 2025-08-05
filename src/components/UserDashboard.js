import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { volunteerAPI, internAPI } from '../services/api';

const UserDashboard = () => {
  const { user } = useAuth();
  const [volunteers, setVolunteers] = useState([]);
  const [interns, setInterns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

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

  const stats = {
    totalVolunteers: volunteers.length,
    totalInterns: interns.length,
    myApplications: 3,
    pendingReviews: 1
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner">
          <i className="fas fa-spinner fa-spin"></i>
          <p>Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-header" data-aos="fade-down">
        <div className="welcome-section">
          <div className="user-avatar large">
            {user.fullName?.charAt(0).toUpperCase()}
          </div>
          <div className="welcome-content">
            <h1>Welcome back, {user.fullName}!</h1>
            <p>Here's what's happening in your volunteer and intern journey</p>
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
          Volunteers
        </button>
        <button 
          className={`nav-tab ${activeTab === 'interns' ? 'active' : ''}`}
          onClick={() => setActiveTab('interns')}
        >
          <i className="fas fa-graduation-cap"></i>
          Interns
        </button>
      </div>

      <div className="dashboard-content">
        {activeTab === 'overview' && (
          <div className="overview-section" data-aos="fade-up">
            <div className="stats-grid user-stats">
              <div className="stat-card" data-aos="zoom-in" data-aos-delay="100">
                <div className="stat-icon volunteers">
                  <i className="fas fa-heart"></i>
                </div>
                <div className="stat-content">
                  <h3>{stats.totalVolunteers}</h3>
                  <p>Active Volunteers</p>
                </div>
              </div>
              <div className="stat-card" data-aos="zoom-in" data-aos-delay="200">
                <div className="stat-icon interns">
                  <i className="fas fa-graduation-cap"></i>
                </div>
                <div className="stat-content">
                  <h3>{stats.totalInterns}</h3>
                  <p>Current Interns</p>
                </div>
              </div>
              <div className="stat-card" data-aos="zoom-in" data-aos-delay="300">
                <div className="stat-icon applications">
                  <i className="fas fa-file-alt"></i>
                </div>
                <div className="stat-content">
                  <h3>{stats.myApplications}</h3>
                  <p>My Applications</p>
                </div>
              </div>
              <div className="stat-card" data-aos="zoom-in" data-aos-delay="400">
                <div className="stat-icon pending">
                  <i className="fas fa-clock"></i>
                </div>
                <div className="stat-content">
                  <h3>{stats.pendingReviews}</h3>
                  <p>Pending Reviews</p>
                </div>
              </div>
            </div>

            <div className="quick-actions" data-aos="fade-up" data-aos-delay="500">
              <h3>Quick Actions</h3>
              <div className="action-grid">
                <div className="action-card">
                  <i className="fas fa-plus-circle"></i>
                  <h4>Apply for Position</h4>
                  <p>Submit a new application</p>
                  <button className="btn btn-primary">Apply Now</button>
                </div>
                <div className="action-card">
                  <i className="fas fa-eye"></i>
                  <h4>View Applications</h4>
                  <p>Check your application status</p>
                  <button className="btn btn-secondary">View Status</button>
                </div>
                <div className="action-card">
                  <i className="fas fa-user-edit"></i>
                  <h4>Update Profile</h4>
                  <p>Keep your information current</p>
                  <button className="btn btn-secondary">Edit Profile</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'volunteers' && (
          <div className="volunteers-section" data-aos="fade-up">
            <div className="section-header">
              <h3><i className="fas fa-heart"></i> Volunteer Community</h3>
              <p>Connect with our amazing volunteers</p>
            </div>
            <div className="cards-grid">
              {volunteers.map((volunteer, index) => (
                <div 
                  key={volunteer.id} 
                  className="person-card"
                  data-aos="zoom-in"
                  data-aos-delay={index * 100}
                >
                  <div className="person-avatar">
                    {volunteer.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="person-info">
                    <h4>{volunteer.name}</h4>
                    <p className="person-email">{volunteer.email}</p>
                    <p className="person-skills">{volunteer.skills}</p>
                    <div className="person-availability">
                      <i className="fas fa-clock"></i>
                      {volunteer.availability}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'interns' && (
          <div className="interns-section" data-aos="fade-up">
            <div className="section-header">
              <h3><i className="fas fa-graduation-cap"></i> Intern Community</h3>
              <p>Meet our talented interns</p>
            </div>
            <div className="cards-grid">
              {interns.map((intern, index) => (
                <div 
                  key={intern.id} 
                  className="person-card"
                  data-aos="zoom-in"
                  data-aos-delay={index * 100}
                >
                  <div className="person-avatar">
                    {intern.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="person-info">
                    <h4>{intern.name}</h4>
                    <p className="person-email">{intern.email}</p>
                    <p className="person-university">{intern.university}</p>
                    <p className="person-major">{intern.major}</p>
                    <div className="person-department">
                      <i className="fas fa-building"></i>
                      {intern.department}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserDashboard;