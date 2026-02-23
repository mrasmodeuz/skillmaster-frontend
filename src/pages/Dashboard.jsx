import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSkills } from '../context/SkillContext';
import { useAuth } from '../context/AuthContext';
import { useBookings } from '../context/BookingContext';


const Dashboard = () => {
  const { 
    skills: filteredSkills, 
    allSkills,
    categories, 
    setSelectedCategory, 
    setSearchQuery, 
    setSortBy, 
    getSkillsByTeacher,
    deleteSkill
  } = useSkills();
  const { user } = useAuth();
  const { getUserBookings } = useBookings();

  const [activeSection, setActiveSection] = useState('browse');
  const [mySkills, setMySkills] = useState([]);
  const [enrolledSkills, setEnrolledSkills] = useState([]);
  const [activeCategory, setActiveCategory] = useState('all');
  const [loading, setLoading] = useState(false);

  // Get user's bookings
  const userBookings = getUserBookings?.(user?.id) || [];
  const upcomingBookings = userBookings.filter(b => 
    b.status === 'confirmed' || b.status === 'upcoming'
  );

  // Get mentor's created skills
  useEffect(() => {
    if (user?.id && user?.role === 'mentor') {
      const mentorSkills = getSkillsByTeacher(user.id);
      setMySkills(mentorSkills);
    }
  }, [user, allSkills, getSkillsByTeacher]);

  // Get enrolled skills from bookings
  useEffect(() => {
    if (user?.id && userBookings.length > 0) {
      const enrolled = userBookings.map(booking => {
        const skill = allSkills.find(s => s.id === booking.skillId);
        return skill ? { 
          ...skill, 
          progress: booking.progress || 0, 
          bookingDate: booking.date,
          bookingId: booking.id,
          meetingLink: booking.meetingLink
        } : null;
      }).filter(Boolean);
      setEnrolledSkills(enrolled);
    } else {
      setEnrolledSkills([]);
    }
  }, [user, allSkills, userBookings]);

  // Handle category click
  const handleCategoryClick = (categoryId) => {
    setActiveCategory(categoryId);
    setSelectedCategory(categoryId === 'all' ? null : categoryId);
    setActiveSection('browse');
  };

  // Handle section change
  const handleSectionChange = (section) => {
    setActiveSection(section);
    if (section === 'browse') {
      setSelectedCategory(null);
      setSearchQuery('');
      setSortBy('popular');
      setActiveCategory('all');
    }
  };

  // Determine which skills to display based on active section
  const getDisplayedSkills = () => {
    switch (activeSection) {
      case 'mySkills':
        return mySkills;
      case 'enrolled':
        return enrolledSkills;
      default:
        // BROWSE: Show ALL skills EXCEPT the ones the current user created
        if (user?.id) {
          return filteredSkills.filter(skill => skill.teacher?.id !== user.id);
        }
        return filteredSkills;
    }
  };

  // Check if user is enrolled in a skill
  const isEnrolled = (skillId) => {
    return enrolledSkills.some(s => s.id === skillId);
  };

  // Check if user is the teacher/mentor of this skill
  const isTeacher = (skill) => {
    return user?.role === 'mentor' && skill.teacher?.id === user?.id;
  };

  // Calculate mentor stats
  const mentorEarnings = mySkills.reduce((sum, skill) => 
    sum + (skill.price * (skill.totalBookings || 0) * 0.8), 0
  );

  const averageRating = mySkills.length > 0
    ? (mySkills.reduce((sum, skill) => sum + (skill.rating || 0), 0) / mySkills.length).toFixed(1)
    : '0.0';

  const totalStudents = mySkills.reduce((sum, skill) => 
    sum + (skill.totalStudents || 0), 0
  );

  const totalBookings = mySkills.reduce((sum, skill) => 
    sum + (skill.totalBookings || 0), 0
  );

  const displayedSkills = getDisplayedSkills();

  // Count available skills for browse (excluding user's own skills)
  const availableSkillsCount = user?.id 
    ? allSkills.filter(s => s.teacher?.id !== user.id).length
    : allSkills.length;

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div className="container">
          <h1>Welcome back, {user?.name || 'User'}!</h1>
          <p>
            {user?.role === 'mentor' 
              ? 'Manage your skills and track your student progress' 
              : 'Discover and book sessions with expert mentors'}
          </p>

          <div className="dashboard-stats">
            <div className="stat-card">
              <div className="stat-icon">
                <i className="fas fa-book-open"></i>
              </div>
              <div className="stat-content">
                <div className="stat-number">{availableSkillsCount}</div>
                <div className="stat-label">Available Skills</div>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">
                <i className="fas fa-calendar-check"></i>
              </div>
              <div className="stat-content">
                <div className="stat-number">{upcomingBookings.length}</div>
                <div className="stat-label">Upcoming Sessions</div>
              </div>
            </div>

            {user?.role === 'mentor' ? (
              <>
                <div className="stat-card">
                  <div className="stat-icon">
                    <i className="fas fa-chalkboard-teacher"></i>
                  </div>
                  <div className="stat-content">
                    <div className="stat-number">{mySkills.length}</div>
                    <div className="stat-label">My Skills</div>
                  </div>
                </div>
                
                <div className="stat-card">
                  <div className="stat-icon">
                    <i className="fas fa-users"></i>
                  </div>
                  <div className="stat-content">
                    <div className="stat-number">{totalStudents}</div>
                    <div className="stat-label">Total Students</div>
                  </div>
                </div>
              </>
            ) : (
              <div className="stat-card">
                <div className="stat-icon">
                  <i className="fas fa-graduation-cap"></i>
                </div>
                <div className="stat-content">
                  <div className="stat-number">{enrolledSkills.length}</div>
                  <div className="stat-label">My Courses</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="container">
          <div className="dashboard-grid">
            {/* Left Sidebar */}
            <div className="dashboard-sidebar">
              <div className="sidebar-section">
                <h3>My Dashboard</h3>
                <div className="dashboard-menu">
                  <button
                    className={`menu-item ${activeSection === 'browse' ? 'active' : ''}`}
                    onClick={() => handleSectionChange('browse')}
                  >
                    <i className="fas fa-search"></i>
                    <span>Browse Skills</span>
                    <span className="badge">{availableSkillsCount}</span>
                  </button>

                  {user?.role === 'mentor' && (
                    <button
                      className={`menu-item ${activeSection === 'mySkills' ? 'active' : ''}`}
                      onClick={() => handleSectionChange('mySkills')}
                    >
                      <i className="fas fa-chalkboard-teacher"></i>
                      <span>My Skills</span>
                      <span className="badge">{mySkills.length}</span>
                    </button>
                  )}

                  <button
                    className={`menu-item ${activeSection === 'enrolled' ? 'active' : ''}`}
                    onClick={() => handleSectionChange('enrolled')}
                  >
                    <i className="fas fa-graduation-cap"></i>
                    <span>My Learning</span>
                    <span className="badge">{enrolledSkills.length}</span>
                  </button>

                  <Link to="/bookings" className="menu-item">
                    <i className="fas fa-calendar-alt"></i>
                    <span>My Bookings</span>
                    <span className="badge">{userBookings.length}</span>
                  </Link>
                </div>
              </div>

              <div className="sidebar-section">
                <h3>Categories</h3>
                <div className="category-list">
                  {categories.map(category => (
                    <button
                      key={category.id}
                      className={`category-item ${activeCategory === category.id ? 'active' : ''}`}
                      onClick={() => handleCategoryClick(category.id)}
                    >
                      <span className="category-name">{category.name}</span>
                      <span className="category-count">
                        {category.id === 'all' 
                          ? availableSkillsCount
                          : user?.id
                            ? allSkills.filter(s => 
                                s.category === category.id && s.teacher?.id !== user.id
                              ).length
                            : category.count
                        }
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Mentor's Quick Stats */}
              {user?.role === 'mentor' && mySkills.length > 0 && (
                <div className="sidebar-section mentor-stats-section">
                  <h3>My Performance</h3>
                  <div className="mentor-stats">
                    <div className="mentor-stat">
                      <div className="label">Total Earnings</div>
                      <div className="value">${mentorEarnings.toFixed(0)}</div>
                    </div>
                    <div className="mentor-stat">
                      <div className="label">Total Students</div>
                      <div className="value">{totalStudents}</div>
                    </div>
                    <div className="mentor-stat">
                      <div className="label">Average Rating</div>
                      <div className="value">{averageRating} ★</div>
                    </div>
                    <div className="mentor-stat">
                      <div className="label">Total Bookings</div>
                      <div className="value">{totalBookings}</div>
                    </div>
                  </div>
                </div>
              )}

              {/* Quick Actions */}
              <div className="sidebar-section">
                <h3>Quick Actions</h3>
                <div className="action-buttons">
                  {user?.role === 'mentor' ? (
                    <Link to="/create-skill" className="btn btn-primary btn-block">
                      <i className="fas fa-plus"></i>
                      Add New Skill
                    </Link>
                  ) : (
                    <Link to="/become-mentor" className="btn btn-primary btn-block">
                      <i className="fas fa-chalkboard-teacher"></i>
                      Become a Mentor
                    </Link>
                  )}
                  <Link to="/bookings" className="btn btn-outline btn-block">
                    <i className="fas fa-calendar"></i>
                    View Bookings
                  </Link>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="dashboard-main">
              <div className="content-header">
                <div className="section-header">
                  <h2>
                    {activeSection === 'mySkills' && `My Skills (${mySkills.length})`}
                    {activeSection === 'enrolled' && `My Learning (${enrolledSkills.length})`}
                    {activeSection === 'browse' && 'Browse Skills'}
                  </h2>
                  <p>
                    {activeSection === 'mySkills' && `You have created ${mySkills.length} skill${mySkills.length !== 1 ? 's' : ''}`}
                    {activeSection === 'enrolled' && `You are enrolled in ${enrolledSkills.length} course${enrolledSkills.length !== 1 ? 's' : ''}`}
                    {activeSection === 'browse' && 'Discover skills taught by expert mentors'}
                  </p>
                </div>

                {activeSection === 'browse' && (
                  <div className="content-filters">
                    <div className="search-box">
                      <i className="fas fa-search"></i>
                      <input
                        type="text"
                        placeholder="Search skills..."
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                    </div>

                    <select
                      className="sort-select"
                      onChange={(e) => setSortBy(e.target.value)}
                    >
                      <option value="popular">Most Popular</option>
                      <option value="rating">Highest Rated</option>
                      <option value="price-low">Price: Low to High</option>
                      <option value="price-high">Price: High to Low</option>
                    </select>
                  </div>
                )}

                {activeSection === 'mySkills' && (
                  <div className="content-actions">
                    <Link to="/create-skill" className="btn btn-primary">
                      <i className="fas fa-plus"></i>
                      Create New Skill
                    </Link>
                  </div>
                )}
              </div>

              {/* Skills Grid */}
              <div className="skills-grid">
                {loading ? (
                  <div className="loading-state">
                    <i className="fas fa-spinner fa-spin"></i>
                    <p>Loading skills...</p>
                  </div>
                ) : displayedSkills.length === 0 ? (
                  <div className="empty-state">
                    <i className={`fas ${
                      activeSection === 'mySkills' ? 'fa-chalkboard-teacher' : 
                      activeSection === 'enrolled' ? 'fa-graduation-cap' : 'fa-book'
                    }`}></i>
                    <h3>
                      {activeSection === 'mySkills' && 'No skills created yet'}
                      {activeSection === 'enrolled' && 'No courses enrolled yet'}
                      {activeSection === 'browse' && 'No skills available'}
                    </h3>
                    <p>
                      {activeSection === 'mySkills' && 
                        'Start sharing your knowledge by creating your first skill!'}
                      {activeSection === 'enrolled' && 
                        'Browse skills and book your first session to start learning.'}
                      {activeSection === 'browse' && 
                        user?.role === 'mentor' 
                          ? 'Other mentors haven\'t created any skills yet. Be the first!'
                          : 'No skills are available at the moment. Check back later or become a mentor!'}
                    </p>
                    {activeSection === 'mySkills' && (
                      <Link to="/create-skill" className="btn btn-primary">
                        <i className="fas fa-plus"></i>
                        Create Your First Skill
                      </Link>
                    )}
                    {activeSection === 'browse' && user?.role !== 'mentor' && (
                      <Link to="/become-mentor" className="btn btn-primary">
                        <i className="fas fa-chalkboard-teacher"></i>
                        Become a Mentor
                      </Link>
                    )}
                  </div>
                ) : (
                  displayedSkills.map(skill => {
                    const isMine = isTeacher(skill);
                    const enrolled = isEnrolled(skill.id);
                    const progress = skill.progress || 0;

                    return (
                      <div
                        key={skill.id}
                        className={`skill-card ${isMine ? 'my-skill' : ''} ${enrolled ? 'enrolled' : ''}`}
                      >
                        {isMine && (
                          <div className="skill-badge mentor-badge">
                            <i className="fas fa-crown"></i>
                            Your Skill
                          </div>
                        )}
                        
                        {enrolled && (
                          <div className="skill-badge enrolled-badge">
                            <i className="fas fa-graduation-cap"></i>
                            Enrolled
                          </div>
                        )}

                        <div className="skill-header">
                          <div className="skill-category">
                            {categories.find(c => c.id === skill.category)?.name || skill.category}
                          </div>
                          <div className="skill-price">${skill.price}</div>
                        </div>

                        <div className="skill-content">
                          <h3 className="skill-title">{skill.title}</h3>
                          <p className="skill-description">{skill.description}</p>

                          <div className="skill-meta">
                            <div className="meta-item">
                              <i className="fas fa-user"></i>
                              <span>{skill.teacher?.name || 'Expert Mentor'}</span>
                            </div>
                            <div className="meta-item">
                              <i className="fas fa-clock"></i>
                              <span>{skill.duration || '60 min'}</span>
                            </div>
                            <div className="meta-item">
                              <i className="fas fa-star"></i>
                              <span>{skill.rating || 0} ({skill.reviews || 0})</span>
                            </div>
                          </div>

                          <div className="skill-tags">
                            {skill.level && <span className="tag">{skill.level}</span>}
                            {skill.availableSlots?.length > 0 && (
                              <span className="tag available">
                                <i className="fas fa-check-circle"></i>
                                Available
                              </span>
                            )}
                            {isMine && <span className="tag my-tag">My Listing</span>}
                            {enrolled && <span className="tag enrolled-tag">Enrolled</span>}
                          </div>

                          {enrolled && progress > 0 && (
                            <div className="progress-bar-container">
                              <div className="progress-bar">
                                <div 
                                  className="progress-fill" 
                                  style={{ width: `${progress}%` }}
                                ></div>
                              </div>
                              <span className="progress-text">{progress}% complete</span>
                            </div>
                          )}
                        </div>

                        <div className="skill-actions">
                          <Link to={`/skill/${skill.id}`} className="btn btn-outline">
                            {isMine ? 'View Details' : 'Learn More'}
                          </Link>
                          
                          {isMine ? (
                            <>
                              <Link to={`/edit-skill/${skill.id}`} className="btn btn-secondary">
                                <i className="fas fa-edit"></i>
                                Edit
                              </Link>
                              <button 
                                onClick={() => deleteSkill(skill.id)}
                                className="btn btn-secondary delete"
                              >
                                <i className="fas fa-trash"></i>
                              </button>
                            </>
                          ) : enrolled ? (
                            <Link to={`/skill/${skill.id}`} className="btn btn-primary">
                              <i className="fas fa-play"></i>
                              Continue
                            </Link>
                          ) : (
                            /* THIS IS WHERE BOOK NOW SHOWS FOR LEARNERS */
                            <Link to={`/book-session/${skill.id}`} className="btn btn-primary">
                              <i className="fas fa-calendar-plus"></i>
                              Book Now
                            </Link>
                          )}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;