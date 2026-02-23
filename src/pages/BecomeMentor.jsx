import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';


const BecomeMentor = () => {
  const navigate = useNavigate();
  const { user, updateUser } = useAuth();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    expertise: [],
    experience: '',
    hourlyRate: '',
    bio: '',
    linkedin: '',
    github: '',
    title: '',
    education: ''
  });

  const expertiseAreas = [
    'Web Development',
    'Mobile Development',
    'UI/UX Design',
    'Data Science',
    'Digital Marketing',
    'Business Strategy',
    'Language Teaching',
    'Music & Arts',
    'Fitness Training',
    'Academic Tutoring',
    'Photography',
    'Cooking',
    'Public Speaking',
    'Yoga & Meditation',
    'Creative Writing'
  ];

  const experienceLevels = [
    'Less than 1 year',
    '1-3 years',
    '3-5 years',
    '5-10 years',
    '10+ years'
  ];

  const handleExpertiseToggle = (area) => {
    let updatedExpertise = [...formData.expertise];
    
    if (updatedExpertise.includes(area)) {
      updatedExpertise = updatedExpertise.filter(a => a !== area);
    } else if (updatedExpertise.length < 5) {
      updatedExpertise.push(area);
    }
    
    setFormData({ ...formData, expertise: updatedExpertise });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!user) {
      navigate('/login', { state: { from: '/become-mentor' } });
      return;
    }

    setLoading(true);

    try {
      // Update user role to mentor
      const updatedUser = {
        ...user,
        role: 'mentor',
        mentorProfile: {
          id: user.id,
          name: user.name,
          email: user.email,
          ...formData,
          hourlyRate: parseFloat(formData.hourlyRate),
          rating: 0,
          students: 0,
          sessions: 0,
          joinedDate: new Date().toISOString(),
          skills: formData.expertise
        }
      };

      // Update user in auth context
      await updateUser(updatedUser);

      console.log('✅ Successfully became a mentor!', updatedUser);
      
      // Redirect to dashboard with success message
      navigate('/dashboard', { 
        state: { 
          success: true,
          message: 'Congratulations! You are now a mentor. Start creating your first skill!' 
        }
      });
    } catch (err) {
      console.error('Error becoming mentor:', err);
      setError('Failed to create mentor profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="become-mentor">
        <div className="container">
          <div className="mentor-header">
            <h1>Become a Mentor</h1>
            <p>Share your knowledge, earn money, and make an impact</p>
          </div>
          <div className="login-prompt">
            <i className="fas fa-lock"></i>
            <h3>Login Required</h3>
            <p>Please login or create an account to become a mentor.</p>
            <div className="prompt-actions">
              <Link to="/login" className="btn btn-primary">
                Login
              </Link>
              <Link to="/register" className="btn btn-outline">
                Create Account
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="become-mentor">
      <div className="container">
        <div className="mentor-header">
          <h1>Become a Mentor</h1>
          <p>Share your knowledge, earn money, and make an impact</p>
        </div>

        {error && (
          <div className="error-alert">
            <i className="fas fa-exclamation-circle"></i>
            <span>{error}</span>
          </div>
        )}

        <div className="mentor-steps">
          <div className="steps-indicator">
            <div className={`step ${step >= 1 ? 'active' : ''} ${step > 1 ? 'completed' : ''}`}>
              <div className="step-number">{step > 1 ? <i className="fas fa-check"></i> : '1'}</div>
              <div className="step-label">Expertise</div>
            </div>
            <div className={`step ${step >= 2 ? 'active' : ''} ${step > 2 ? 'completed' : ''}`}>
              <div className="step-number">{step > 2 ? <i className="fas fa-check"></i> : '2'}</div>
              <div className="step-label">Profile</div>
            </div>
            <div className={`step ${step >= 3 ? 'active' : ''}`}>
              <div className="step-number">3</div>
              <div className="step-label">Review</div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mentor-form">
            {step === 1 && (
              <div className="form-step">
                <h3>What are your areas of expertise?</h3>
                <p>Select up to 5 skills you want to teach</p>
                
                <div className="expertise-grid">
                  {expertiseAreas.map((area, index) => (
                    <div 
                      key={index}
                      className={`expertise-card ${
                        formData.expertise.includes(area) ? 'selected' : ''
                      }`}
                      onClick={() => handleExpertiseToggle(area)}
                    >
                      <div className="expertise-icon">
                        <i className="fas fa-code"></i>
                      </div>
                      <span>{area}</span>
                      {formData.expertise.includes(area) && (
                        <div className="selected-check">
                          <i className="fas fa-check-circle"></i>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div className="selected-count">
                  {formData.expertise.length}/5 skills selected
                </div>

                <div className="form-group">
                  <label htmlFor="title">Professional Title</label>
                  <input
                    type="text"
                    id="title"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g., Senior Software Engineer, Professional Chef"
                    required
                  />
                </div>

                <div className="step-actions">
                  <button 
                    type="button" 
                    className="btn btn-outline"
                    onClick={() => navigate('/dashboard')}
                  >
                    Cancel
                  </button>
                  <button 
                    type="button" 
                    className="btn btn-primary"
                    onClick={() => setStep(2)}
                    disabled={formData.expertise.length === 0}
                  >
                    Continue
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="form-step">
                <h3>Tell us about yourself</h3>
                <p>Help students get to know you better</p>
                
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="experience">Years of Experience</label>
                    <select
                      id="experience"
                      value={formData.experience}
                      onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                      required
                    >
                      <option value="">Select experience level</option>
                      {experienceLevels.map((level, index) => (
                        <option key={index} value={level}>{level}</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="hourlyRate">Hourly Rate ($)</label>
                    <div className="input-with-icon">
                      <i className="fas fa-dollar-sign"></i>
                      <input
                        type="number"
                        id="hourlyRate"
                        value={formData.hourlyRate}
                        onChange={(e) => setFormData({ ...formData, hourlyRate: e.target.value })}
                        placeholder="50"
                        min="10"
                        max="500"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="education">Education / Certifications</label>
                  <input
                    type="text"
                    id="education"
                    value={formData.education}
                    onChange={(e) => setFormData({ ...formData, education: e.target.value })}
                    placeholder="e.g., BSc in Computer Science, Certified Chef"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="bio">Professional Bio</label>
                  <textarea
                    id="bio"
                    value={formData.bio}
                    onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                    placeholder="Share your background, achievements, and teaching style..."
                    rows="5"
                    required
                  />
                  <small className="char-count">{formData.bio.length}/500</small>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="linkedin">LinkedIn Profile (Optional)</label>
                    <input
                      type="url"
                      id="linkedin"
                      value={formData.linkedin}
                      onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })}
                      placeholder="https://linkedin.com/in/username"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="github">GitHub/Portfolio (Optional)</label>
                    <input
                      type="url"
                      id="github"
                      value={formData.github}
                      onChange={(e) => setFormData({ ...formData, github: e.target.value })}
                      placeholder="https://github.com/username"
                    />
                  </div>
                </div>

                <div className="step-actions">
                  <button 
                    type="button" 
                    className="btn btn-outline"
                    onClick={() => setStep(1)}
                  >
                    Back
                  </button>
                  <button 
                    type="button" 
                    className="btn btn-primary"
                    onClick={() => setStep(3)}
                  >
                    Review Profile
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="form-step">
                <h3>Review Your Profile</h3>
                <p>Everything looks good? Let's get started!</p>
                
                <div className="review-card">
                  <div className="review-header">
                    <div className="review-avatar">
                      {user.name?.charAt(0).toUpperCase() || 'U'}
                    </div>
                    <div className="review-title">
                      <h4>{user.name || 'Your Name'}</h4>
                      <p>{formData.title || 'Mentor'}</p>
                    </div>
                  </div>

                  <div className="review-section">
                    <h4>Expertise</h4>
                    <div className="expertise-tags">
                      {formData.expertise.map((area, index) => (
                        <span key={index} className="tag">{area}</span>
                      ))}
                    </div>
                  </div>

                  <div className="review-section">
                    <h4>Experience & Rate</h4>
                    <div className="review-grid">
                      <div>
                        <strong>Experience:</strong> {formData.experience || 'Not specified'}
                      </div>
                      <div>
                        <strong>Hourly Rate:</strong> ${formData.hourlyRate}/hour
                      </div>
                    </div>
                  </div>

                  {formData.education && (
                    <div className="review-section">
                      <h4>Education</h4>
                      <p>{formData.education}</p>
                    </div>
                  )}

                  <div className="review-section">
                    <h4>Bio</h4>
                    <p>{formData.bio || 'No bio provided'}</p>
                  </div>
                </div>

                <div className="terms-agreement">
                  <input type="checkbox" id="terms" required />
                  <label htmlFor="terms">
                    I agree to the <Link to="/terms">Terms of Service</Link> and 
                    {' '}<Link to="/mentor-agreement">Mentor Agreement</Link>
                  </label>
                </div>

                <div className="step-actions">
                  <button 
                    type="button" 
                    className="btn btn-outline"
                    onClick={() => setStep(2)}
                    disabled={loading}
                  >
                    Back
                  </button>
                  <button 
                    type="submit" 
                    className="btn btn-primary"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <i className="fas fa-spinner fa-spin"></i>
                        Creating Profile...
                      </>
                    ) : (
                      <>
                        <i className="fas fa-check-circle"></i>
                        Become a Mentor
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </form>

          <div className="mentor-benefits">
            <h3>Why become a mentor?</h3>
            <div className="benefits-grid">
              <div className="benefit-card">
                <div className="benefit-icon">
                  <i className="fas fa-money-bill-wave"></i>
                </div>
                <h4>Earn Money</h4>
                <p>Set your own rates and get paid for sharing your knowledge</p>
              </div>
              <div className="benefit-card">
                <div className="benefit-icon">
                  <i className="fas fa-users"></i>
                </div>
                <h4>Build Network</h4>
                <p>Connect with motivated learners from around the world</p>
              </div>
              <div className="benefit-card">
                <div className="benefit-icon">
                  <i className="fas fa-chart-line"></i>
                </div>
                <h4>Grow Skills</h4>
                <p>Teaching is one of the best ways to master your craft</p>
              </div>
              <div className="benefit-card">
                <div className="benefit-icon">
                  <i className="fas fa-heart"></i>
                </div>
                <h4>Make Impact</h4>
                <p>Help others achieve their goals and dreams</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BecomeMentor;