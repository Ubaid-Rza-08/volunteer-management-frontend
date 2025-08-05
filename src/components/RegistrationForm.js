import React, { useState } from 'react';
import { volunteerAPI, internAPI } from '../services/api';

const RegistrationForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phoneNumber: '',
    applicationType: 'volunteer',
    skills: '',
    availability: '',
    university: '',
    major: '',
    department: '',
    startDate: '',
    endDate: ''
  });
  
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [showForm, setShowForm] = useState(true);

  const volunteerSkillsOptions = [
    'Community Outreach',
    'Event Planning',
    'Social Media Management',
    'Graphic Design',
    'Writing & Content Creation',
    'Teaching & Mentoring',
    'Fundraising',
    'Administrative Support'
  ];

  const internDepartments = [
    'Software Development',
    'Marketing',
    'Human Resources',
    'Finance',
    'Operations',
    'Design',
    'Data Analytics',
    'Business Development'
  ];

  const availabilityOptions = [
    '1-5 hours per week',
    '6-10 hours per week',
    '11-20 hours per week',
    '20+ hours per week',
    'Weekends only',
    'Flexible schedule'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleApplicationTypeChange = (type) => {
    setFormData(prev => ({
      ...prev,
      applicationType: type,
      // Clear type-specific fields when switching
      skills: '',
      availability: '',
      university: '',
      major: '',
      department: '',
      startDate: '',
      endDate: ''
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (formData.email && !emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    // Phone validation
    if (formData.phoneNumber) {
      const phoneRegex = /^[+]?[0-9\s\-\(\)]{10,15}$/;
      if (!phoneRegex.test(formData.phoneNumber)) {
        newErrors.phoneNumber = 'Please enter a valid phone number';
      }
    }
    
    // Type-specific validation
    if (formData.applicationType === 'volunteer') {
      if (!formData.skills.trim()) newErrors.skills = 'Skills are required for volunteers';
      if (!formData.availability.trim()) newErrors.availability = 'Availability is required for volunteers';
    } else {
      if (!formData.university.trim()) newErrors.university = 'University is required for interns';
      if (!formData.major.trim()) newErrors.major = 'Major is required for interns';
      if (!formData.department.trim()) newErrors.department = 'Department is required for interns';
      if (!formData.startDate) newErrors.startDate = 'Start date is required for interns';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setLoading(true);
    
    try {
      if (formData.applicationType === 'volunteer') {
        await volunteerAPI.createVolunteer({
          name: formData.name,
          email: formData.email,
          phoneNumber: formData.phoneNumber,
          skills: formData.skills,
          availability: formData.availability
        });
      } else {
        await internAPI.createIntern({
          name: formData.name,
          email: formData.email,
          phoneNumber: formData.phoneNumber,
          university: formData.university,
          major: formData.major,
          department: formData.department,
          startDate: formData.startDate,
          endDate: formData.endDate
        });
      }
      
      setSuccess(true);
      setShowForm(false);
    } catch (error) {
      if (error.response?.status === 400) {
        setErrors({ submit: 'This email is already registered' });
      } else {
        setErrors({ submit: 'Submission failed. Please try again.' });
      }
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setSuccess(false);
    setShowForm(true);
    setErrors({});
    setFormData({
      name: '',
      email: '',
      phoneNumber: '',
      applicationType: 'volunteer',
      skills: '',
      availability: '',
      university: '',
      major: '',
      department: '',
      startDate: '',
      endDate: ''
    });
  };

  if (success && !showForm) {
    return (
      <div className="form-container">
        <div className="success-message" data-aos="zoom-in">
          <div className="success-icon">
            <i className="fas fa-check-circle"></i>
          </div>
          <h2>Application Submitted Successfully!</h2>
          <p>Thank you for your interest! We have received your {formData.applicationType} application.</p>
          <p>You will receive a confirmation email at <strong>{formData.email}</strong></p>
          <div className="success-actions">
            <button onClick={resetForm} className="btn btn-primary">
              <i className="fas fa-plus"></i>
              Submit Another Application
            </button>
            <button onClick={() => window.location.href = '/'} className="btn btn-secondary">
              <i className="fas fa-home"></i>
              Return to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="form-container">
      <div className="form-header" data-aos="fade-down">
        <h1>
          <i className={`fas ${formData.applicationType === 'volunteer' ? 'fa-heart' : 'fa-graduation-cap'}`}></i>
          Join Our {formData.applicationType === 'volunteer' ? 'Volunteer' : 'Intern'} Program
        </h1>
        <p>Take the first step towards making a meaningful impact</p>
      </div>

      <form onSubmit={handleSubmit} className="registration-form" data-aos="fade-up">
        {/* Application Type Selection */}
        <div className="form-section">
          <h3><i className="fas fa-user-tag"></i> Application Type</h3>
          <div className="radio-group">
            <label 
              className={`radio-option ${formData.applicationType === 'volunteer' ? 'selected' : ''}`}
              onClick={() => handleApplicationTypeChange('volunteer')}
            >
              <input
                type="radio"
                name="applicationType"
                value="volunteer"
                checked={formData.applicationType === 'volunteer'}
                onChange={() => {}}
              />
              <div className="radio-content">
                <i className="fas fa-heart"></i>
                <span>Volunteer</span>
              </div>
            </label>
            <label 
              className={`radio-option ${formData.applicationType === 'intern' ? 'selected' : ''}`}
              onClick={() => handleApplicationTypeChange('intern')}
            >
              <input
                type="radio"
                name="applicationType"
                value="intern"
                checked={formData.applicationType === 'intern'}
                onChange={() => {}}
              />
              <div className="radio-content">
                <i className="fas fa-graduation-cap"></i>
                <span>Intern</span>
              </div>
            </label>
          </div>
        </div>

        {/* Personal Information */}
        <div className="form-section">
          <h3><i className="fas fa-user"></i> Personal Information</h3>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="name">Full Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className={errors.name ? 'form-input error' : 'form-input'}
                placeholder="Enter your full name"
              />
              {errors.name && <span className="error-message"><i className="fas fa-exclamation-circle"></i>{errors.name}</span>}
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="email">Email Address *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className={errors.email ? 'form-input error' : 'form-input'}
                placeholder="your.email@example.com"
              />
              {errors.email && <span className="error-message"><i className="fas fa-exclamation-circle"></i>{errors.email}</span>}
            </div>
            <div className="form-group">
              <label htmlFor="phoneNumber">Phone Number</label>
              <input
                type="tel"
                id="phoneNumber"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleInputChange}
                className={errors.phoneNumber ? 'form-input error' : 'form-input'}
                placeholder="+1 (555) 123-4567"
              />
              {errors.phoneNumber && <span className="error-message"><i className="fas fa-exclamation-circle"></i>{errors.phoneNumber}</span>}
            </div>
          </div>
        </div>

        {/* Volunteer-specific fields */}
        {formData.applicationType === 'volunteer' && (
          <div className="form-section">
            <h3><i className="fas fa-heart"></i> Volunteer Information</h3>
            <div className="form-group">
              <label htmlFor="skills">Skills & Interests *</label>
              <select
                id="skills"
                name="skills"
                value={formData.skills}
                onChange={handleInputChange}
                className={errors.skills ? 'form-input error' : 'form-input'}
              >
                <option value="">Select your area of interest</option>
                {volunteerSkillsOptions.map((skill, index) => (
                  <option key={index} value={skill}>{skill}</option>
                ))}
              </select>
              {errors.skills && <span className="error-message"><i className="fas fa-exclamation-circle"></i>{errors.skills}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="availability">Availability *</label>
              <select
                id="availability"
                name="availability"
                value={formData.availability}
                onChange={handleInputChange}
                className={errors.availability ? 'form-input error' : 'form-input'}
              >
                <option value="">Select your availability</option>
                {availabilityOptions.map((option, index) => (
                  <option key={index} value={option}>{option}</option>
                ))}
              </select>
              {errors.availability && <span className="error-message"><i className="fas fa-exclamation-circle"></i>{errors.availability}</span>}
            </div>
          </div>
        )}

        {/* Intern-specific fields */}
        {formData.applicationType === 'intern' && (
          <div className="form-section">
            <h3><i className="fas fa-graduation-cap"></i> Academic & Internship Information</h3>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="university">University *</label>
                <input
                  type="text"
                  id="university"
                  name="university"
                  value={formData.university}
                  onChange={handleInputChange}
                  className={errors.university ? 'form-input error' : 'form-input'}
                  placeholder="Your university name"
                />
                {errors.university && <span className="error-message"><i className="fas fa-exclamation-circle"></i>{errors.university}</span>}
              </div>
              <div className="form-group">
                <label htmlFor="major">Major/Field of Study *</label>
                <input
                  type="text"
                  id="major"
                  name="major"
                  value={formData.major}
                  onChange={handleInputChange}
                  className={errors.major ? 'form-input error' : 'form-input'}
                  placeholder="Your major or field of study"
                />
                {errors.major && <span className="error-message"><i className="fas fa-exclamation-circle"></i>{errors.major}</span>}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="department">Preferred Department *</label>
              <select
                id="department"
                name="department"
                value={formData.department}
                onChange={handleInputChange}
                className={errors.department ? 'form-input error' : 'form-input'}
              >
                <option value="">Select preferred department</option>
                {internDepartments.map((dept, index) => (
                  <option key={index} value={dept}>{dept}</option>
                ))}
              </select>
              {errors.department && <span className="error-message"><i className="fas fa-exclamation-circle"></i>{errors.department}</span>}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="startDate">Preferred Start Date *</label>
                <input
                  type="date"
                  id="startDate"
                  name="startDate"
                  value={formData.startDate}
                  onChange={handleInputChange}
                  className={errors.startDate ? 'form-input error' : 'form-input'}
                  min={new Date().toISOString().split('T')[0]}
                />
                {errors.startDate && <span className="error-message"><i className="fas fa-exclamation-circle"></i>{errors.startDate}</span>}
              </div>
              <div className="form-group">
                <label htmlFor="endDate">Expected End Date</label>
                <input
                  type="date"
                  id="endDate"
                  name="endDate"
                  value={formData.endDate}
                  onChange={handleInputChange}
                  className="form-input"
                  min={formData.startDate || new Date().toISOString().split('T')[0]}
                />
              </div>
            </div>
          </div>
        )}

        {/* Submit Button */}
        <div className="form-submit">
          {errors.submit && (
            <div className="error-message submit-error" data-aos="shake">
              <i className="fas fa-exclamation-triangle"></i>
              {errors.submit}
            </div>
          )}
          <button 
            type="submit" 
            className="btn btn-primary btn-large glow-animation"
            disabled={loading}
          >
            {loading ? (
              <>
                <i className="fas fa-spinner fa-spin"></i>
                Submitting Application...
              </>
            ) : (
              <>
                <i className="fas fa-paper-plane"></i>
                Submit {formData.applicationType === 'volunteer' ? 'Volunteer' : 'Intern'} Application
              </>
            )}
          </button>
          <p style={{marginTop: '1rem', color: '#666', fontSize: '0.9rem'}}>
            By submitting this form, you agree to our terms and conditions.
          </p>
        </div>
      </form>
    </div>
  );
};

export default RegistrationForm;