const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          <div>
            <div className="logo">
              <div className="logo-icon" style={{width: '35px', height: '35px'}}>
                <i className="fas fa-dumbbell" style={{color: 'white', zIndex: 1, fontSize: '16px'}}></i>
              </div>
              <div className="logo-text" style={{fontSize: '24px'}}>SKILL<span>MASTER</span></div>
            </div>
            <p style={{marginTop: '20px', color: '#94a3b8', maxWidth: '300px'}}>
              The world's first impact-driven skill gym. Every rep solves real problems.
            </p>
          </div>
          
          <div>
            <h3>The Gym</h3>
            <ul className="footer-links">
              <li><a href="/">Home</a></li>
              <li><a href="/workouts">Daily Workouts</a></li>
              <li><a href="/impact">Impact Projects</a></li>
              <li><a href="/skill-combos">Skill Combos</a></li>
              <li><a href="/trainers">Personal Trainers</a></li>
            </ul>
          </div>
          
          <div>
            <h3>Community</h3>
            <ul className="footer-links">
              <li><a href="/leaderboards">Leaderboards</a></li>
              <li><a href="/clans">Skill Clans</a></li>
              <li><a href="/stories">Impact Stories</a></li>
              <li><a href="/events">Events</a></li>
              <li><a href="/forums">Forums</a></li>
            </ul>
          </div>
          
          <div>
            <h3>Connect</h3>
            <ul className="footer-links">
              <li><a href="/about">About Us</a></li>
              <li><a href="/partnerships">Partnerships</a></li>
              <li><a href="/organizations">Organizations</a></li>
              <li><a href="/press">Press</a></li>
              <li><a href="/careers">Careers</a></li>
            </ul>
          </div>
        </div>
        
        <div className="copyright">
          <p>&copy; 2026 SkillMater: The Impact Gym. All rights reserved. | Every skill rep counts. <span>localhost:5173</span></p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;