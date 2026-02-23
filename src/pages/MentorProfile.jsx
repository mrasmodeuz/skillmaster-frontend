import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useSkills } from '../context/SkillContext';


const MentorProfile = () => {
  const { id } = useParams();
  const { getSkillsByTeacher } = useSkills();
  
  // Mock mentor data
  const mentor = {
    id: parseInt(id),
    name: 'Alex Chen',
    role: 'Senior Full Stack Developer',
    bio: 'Passionate about teaching web development with 8+ years of experience. I specialize in React, Node.js, and modern JavaScript frameworks.',
    rating: 4.9,
    totalSessions: 245,
    students: 124,
    hourlyRate: 95,
    experience: '8 years',
    expertise: ['React', 'Node.js', 'TypeScript', 'MongoDB', 'AWS'],
    education: 'MSc in Computer Science, Stanford University',
    languages: ['English', 'Mandarin']
  };

  const skills = getSkillsByTeacher(mentor.id);
  const [activeTab, setActiveTab] = useState('skills');

  return (
    <div className="mentor-profile">
      <div className="container">
        <div className="mentor-header">
          <div className="mentor-avatar">
            <div className="avatar-large">
              {mentor.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div className="mentor-badge">
              <i className="fas fa-check-circle"></i>
              Verified Mentor
            </div>
          </div>

          <div className="mentor-info">
            <h1>{mentor.name}</h1>
            <p className="mentor-role">{mentor.role}</p>
            
            <div className="mentor-stats">
              <div className="stat">
                <div className="stat-value">{mentor.rating}</div>
                <div className="stat-label">Rating</div>
              </div>
              <div className="stat">
                <div className="stat-value">{mentor.totalSessions}</div>
                <div className="stat-label">Sessions</div>
              </div>
              <div className="stat">
                <div className="stat-value">{mentor.students}</div>
                <div className="stat-label">Students</div>
              </div>
              <div className="stat">
                <div className="stat-value">${mentor.hourlyRate}</div>
                <div className="stat-label">/ hour</div>
              </div>
            </div>

            <div className="mentor-actions">
              <Link to={`/book-session/${skills[0]?.id}`} className="btn btn-primary">
                <i className="fas fa-calendar-plus"></i>
                Book Session
              </Link>
              <button className="btn btn-outline">
                <i className="fas fa-envelope"></i>
                Send Message
              </button>
            </div>
          </div>
        </div>

        <div className="mentor-tabs">
          <button 
            className={`tab ${activeTab === 'skills' ? 'active' : ''}`}
            onClick={() => setActiveTab('skills')}
          >
            <i className="fas fa-graduation-cap"></i>
            Skills ({skills.length})
          </button>
          <button 
            className={`tab ${activeTab === 'about' ? 'active' : ''}`}
            onClick={() => setActiveTab('about')}
          >
            <i className="fas fa-user"></i>
            About
          </button>
          <button 
            className={`tab ${activeTab === 'reviews' ? 'active' : ''}`}
            onClick={() => setActiveTab('reviews')}
          >
            <i className="fas fa-star"></i>
            Reviews (42)
          </button>
        </div>

        <div className="mentor-content">
          {activeTab === 'skills' && (
            <div className="skills-section">
              <h3>Available Sessions</h3>
              <div className="mentor-skills-grid">
                {skills.map(skill => (
                  <div key={skill.id} className="mentor-skill-card">
                    <div className="skill-header">
                      <span className="skill-category">{skill.category}</span>
                      <span className="skill-price">${skill.price}</span>
                    </div>
                    <h4>{skill.title}</h4>
                    <p className="skill-description">{skill.description}</p>
                    <div className="skill-meta">
                      <span className="meta-item">
                        <i className="fas fa-clock"></i>
                        {skill.duration}
                      </span>
                      <span className="meta-item">
                        <i className="fas fa-star"></i>
                        {skill.rating} ({skill.reviews})
                      </span>
                      <span className="meta-item">
                        <i className="fas fa-graduation-cap"></i>
                        {skill.level}
                      </span>
                    </div>
                    <Link to={`/book-session/${skill.id}`} className="btn btn-primary">
                      Book Now
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'about' && (
            <div className="about-section">
              <div className="about-grid">
                <div className="about-card">
                  <h4>About Me</h4>
                  <p>{mentor.bio}</p>
                </div>

                <div className="about-card">
                  <h4>Expertise</h4>
                  <div className="expertise-tags">
                    {mentor.expertise.map((skill, index) => (
                      <span key={index} className="tag">{skill}</span>
                    ))}
                  </div>
                </div>

                <div className="about-card">
                  <h4>Experience</h4>
                  <p><strong>{mentor.experience}</strong> of professional experience</p>
                  <ul className="experience-list">
                    <li>Senior Developer at TechCorp (Current)</li>
                    <li>Lead Developer at StartupXYZ (3 years)</li>
                    <li>Software Engineer at BigCompany (2 years)</li>
                  </ul>
                </div>

                <div className="about-card">
                  <h4>Education</h4>
                  <p>{mentor.education}</p>
                </div>

                <div className="about-card">
                  <h4>Languages</h4>
                  <div className="language-tags">
                    {mentor.languages.map((language, index) => (
                      <span key={index} className="tag">{language}</span>
                    ))}
                  </div>
                </div>

                <div className="about-card">
                  <h4>Teaching Style</h4>
                  <ul className="teaching-list">
                    <li>Hands-on, project-based learning</li>
                    <li>Personalized curriculum</li>
                    <li>Real-world examples</li>
                    <li>Career guidance</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="reviews-section">
              <div className="reviews-summary">
                <div className="average-rating">
                  <div className="rating-number">{mentor.rating}</div>
                  <div className="rating-stars">
                    {'★'.repeat(Math.floor(mentor.rating))}
                    {'☆'.repeat(5 - Math.floor(mentor.rating))}
                  </div>
                  <div className="rating-count">Based on 42 reviews</div>
                </div>
                <div className="rating-breakdown">
                  {[5, 4, 3, 2, 1].map(stars => (
                    <div key={stars} className="rating-row">
                      <span className="stars">{stars} ★</span>
                      <div className="rating-bar">
                        <div 
                          className="rating-fill" 
                          style={{ width: `${stars === 5 ? 80 : stars === 4 ? 15 : stars === 3 ? 3 : stars === 2 ? 1 : 1}%` }}
                        ></div>
                      </div>
                      <span className="rating-percent">
                        {stars === 5 ? '80%' : stars === 4 ? '15%' : stars === 3 ? '3%' : stars === 2 ? '1%' : '1%'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="reviews-list">
                <div className="review-card">
                  <div className="review-header">
                    <div className="reviewer">
                      <div className="avatar-small">JD</div>
                      <div>
                        <div className="reviewer-name">John Doe</div>
                        <div className="review-date">2 weeks ago</div>
                      </div>
                    </div>
                    <div className="review-rating">
                      ★★★★★
                    </div>
                  </div>
                  <div className="review-content">
                    <h4>"Excellent mentor!"</h4>
                    <p>
                      Alex is an amazing teacher! He explained complex concepts in a way that was easy to understand. 
                      His practical approach helped me build confidence in React development.
                    </p>
                  </div>
                </div>

                <div className="review-card">
                  <div className="review-header">
                    <div className="reviewer">
                      <div className="avatar-small">SJ</div>
                      <div>
                        <div className="reviewer-name">Sarah Johnson</div>
                        <div className="review-date">1 month ago</div>
                      </div>
                    </div>
                    <div className="review-rating">
                      ★★★★★
                    </div>
                  </div>
                  <div className="review-content">
                    <h4>"Career-changing experience"</h4>
                    <p>
                      Working with Alex helped me land my first developer job. His guidance on interviews 
                      and portfolio building was invaluable. Highly recommended!
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MentorProfile;