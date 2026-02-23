import { useState } from 'react';
import { Link } from 'react-router-dom'; // ADD THIS IMPORT

const RegistrationForm = () => {
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: ''
  });

  const skills = [
    { id: 'coding', name: 'Coding & Tech', icon: 'fa-code' },
    { id: 'design', name: 'Design & Creative', icon: 'fa-paint-brush' },
    { id: 'data', name: 'Data & Analytics', icon: 'fa-chart-bar' },
    { id: 'business', name: 'Business & Leadership', icon: 'fa-briefcase' }
  ];

  const handleSkillClick = (skillId) => {
    if (selectedSkills.includes(skillId)) {
      setSelectedSkills(selectedSkills.filter(id => id !== skillId));
    } else {
      setSelectedSkills([...selectedSkills, skillId]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.fullName || !formData.email || !formData.password) {
      alert('Please fill in all required fields.');
      return;
    }

    if (selectedSkills.length === 0) {
      alert('Please select at least one skill you want to develop.');
      return;
    }

    // Simulate registration process
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creating Account...';
    submitBtn.disabled = true;

    setTimeout(() => {
      // Success animation
      submitBtn.innerHTML = '<i class="fas fa-check"></i> Account Created!';
      submitBtn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
      
      alert(`Welcome to SkillMater, ${formData.fullName}! Your account has been created successfully.`);
      
      setTimeout(() => {
        // Reset form
        setFormData({ fullName: '', email: '', password: '' });
        setSelectedSkills([]);
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        submitBtn.style.background = 'linear-gradient(135deg, var(--gym-purple), var(--impact-red))';
      }, 2000);
    }, 2000);
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="registration-form">
      <div className="form-header">
        <h2 className="form-title"><i className="fas fa-user-plus"></i> Create Account</h2>
      </div>
      
      <p className="form-subtitle">Join 5,000+ skill athletes who are learning and creating impact</p>
      
      <form id="registerForm" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="fullName" className="form-label">Full Name</label>
          <input 
            type="text" 
            id="fullName" 
            name="fullName"
            className="form-input" 
            placeholder="Enter your full name" 
            value={formData.fullName}
            onChange={handleInputChange}
            required 
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="email" className="form-label">Email Address</label>
          <input 
            type="email" 
            id="email" 
            name="email"
            className="form-input" 
            placeholder="your.email@example.com" 
            value={formData.email}
            onChange={handleInputChange}
            required 
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="password" className="form-label">Password</label>
          <input 
            type="password" 
            id="password" 
            name="password"
            className="form-input" 
            placeholder="Create a strong password" 
            value={formData.password}
            onChange={handleInputChange}
            required 
          />
        </div>
        
        <div className="skill-selection">
          <label className="form-label">What skills do you want to develop?</label>
          <div className="skill-options">
            {skills.map(skill => (
              <div 
                key={skill.id}
                className={`skill-option ${selectedSkills.includes(skill.id) ? 'selected' : ''}`}
                onClick={() => handleSkillClick(skill.id)}
              >
                <div className="skill-icon">
                  <i className={`fas ${skill.icon}`}></i>
                </div>
                <div className="skill-name">{skill.name}</div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="form-footer">
          <div className="terms-agree">
            <input type="checkbox" id="terms" required />
            <label htmlFor="terms">
              I agree to the <Link to="/terms">Terms of Service</Link> and <Link to="/privacy">Privacy Policy</Link> {/* CHANGED */}
            </label>
          </div>
          
          <button type="submit" className="btn btn-primary">
            <i className="fas fa-dumbbell"></i> Start My Journey
          </button>
        </div>
        
        <div className="login-link">
          Already have an account? <Link to="/login">Login here</Link> {/* CHANGED */}
        </div>
      </form>
    </div>
  );
};

export default RegistrationForm;