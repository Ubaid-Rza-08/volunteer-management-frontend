import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { user } = useAuth();
  const [stats] = useState({
    total: 1250,
    pending: 45,
    approved: 892,
    rejected: 313,
    interns: 678,
    volunteers: 572
  });

  const features = [
    {
      icon: 'fas fa-graduation-cap',
      title: 'Internship Programs',
      description: 'Join our comprehensive internship programs and gain valuable industry experience with mentorship from professionals.',
      color: '#4f46e5',
      delay: '0.1s'
    },
    {
      icon: 'fas fa-heart',
      title: 'Volunteer Opportunities',
      description: 'Make a difference in your community through meaningful volunteer work that creates lasting impact.',
      color: '#059669',
      delay: '0.2s'
    },
    {
      icon: 'fas fa-users',
      title: 'Community Network',
      description: 'Connect with like-minded individuals and build professional relationships that last a lifetime.',
      color: '#dc2626',
      delay: '0.3s'
    },
    {
      icon: 'fas fa-trophy',
      title: 'Skill Development',
      description: 'Enhance your skills through hands-on projects, workshops, and training programs.',
      color: '#d97706',
      delay: '0.4s'
    }
  ];

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-text" data-aos="fade-right">
            <h1 className="hero-title">
              Shape Your Future with 
              <span className="gradient-text"> Meaningful Experience</span>
            </h1>
            <p className="hero-description">
              Join our dynamic community of interns and volunteers. Whether you're looking to 
              gain professional experience or make a positive impact, we have opportunities 
              that will help you grow and contribute to something greater.
            </p>
            <div className="hero-buttons">
              {!user ? (
                <>
                  <Link to="/register" className="btn btn-primary btn-large pulse-animation">
                    <i className="fas fa-rocket"></i>
                    Start Your Journey
                  </Link>
                  <Link to="/apply" className="btn btn-secondary btn-large">
                    <i className="fas fa-plus-circle"></i>
                    Apply Now
                  </Link>
                </>
              ) : (
                <Link 
                  to={user.role === 'ADMIN' ? '/admin/dashboard' : '/user/dashboard'} 
                  className="btn btn-primary btn-large pulse-animation"
                >
                  <i className="fas fa-tachometer-alt"></i>
                  Go to Dashboard
                </Link>
              )}
            </div>
          </div>
          <div className="hero-image" data-aos="fade-left">
            <div className="floating-card card-1">
              <i className="fas fa-users"></i>
              <h3>Join Our Community</h3>
              <p>Connect, Learn, Grow</p>
            </div>
            <div className="floating-card card-2">
              <i className="fas fa-lightbulb"></i>
              <h3>Innovate Together</h3>
              <p>Ideas That Matter</p>
            </div>
            <div className="floating-card card-3">
              <i className="fas fa-star"></i>
              <h3>Achieve Excellence</h3>
              <p>Reach Your Potential</p>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="stats-section" data-aos="fade-up">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-card" style={{'--delay': '0.1s'}}>
              <div className="stat-icon total">
                <i className="fas fa-clipboard-list"></i>
              </div>
              <div className="stat-content">
                <h3 className="counter" data-target={stats.interns}>{stats.interns}</h3>
                <p>Active Interns</p>
              </div>
            </div>
            <div className="stat-card" style={{'--delay': '0.4s'}}>
              <div className="stat-icon volunteers">
                <i className="fas fa-heart"></i>
              </div>
              <div className="stat-content">
                <h3 className="counter" data-target={stats.volunteers}>{stats.volunteers}</h3>
                <p>Dedicated Volunteers</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features-section">
        <div className="container">
          <div className="section-header" data-aos="fade-up">
            <h2>Why Choose Our Program?</h2>
            <p>Discover the benefits of joining our intern and volunteer community</p>
          </div>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="feature-card" 
                style={{
                  '--feature-color': feature.color,
                  '--animation-delay': feature.delay
                }}
                data-aos="fade-up"
                data-aos-delay={parseInt(feature.delay.replace('s', '')) * 1000}
              >
                <div className="feature-icon">
                  <i className={feature.icon}></i>
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section" data-aos="fade-up">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Make an Impact?</h2>
            <p>Join hundreds of others who have already started their journey with us</p>
            {!user ? (
              <Link to="/apply" className="btn btn-primary btn-large glow-animation">
                <i className="fas fa-arrow-right"></i>
                Apply Now
              </Link>
            ) : (
              <div className="welcome-message">
                <h3>Welcome back, {user.fullName}!</h3>
                <p>Continue your journey from your dashboard</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;