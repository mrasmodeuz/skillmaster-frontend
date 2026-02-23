import RegistrationForm from '../components/RegistrationForm';

const Home = () => {
  // Tour button functionality
  const handleTourClick = () => {
    alert('Tour feature coming soon! For now, explore the registration form and see how easy it is to join.');
  };

  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-tag">Join The Impact Gym</div>
          <h1 className="hero-title">START YOUR SKILL JOURNEY TODAY</h1>
          <p className="hero-subtitle">
            Create your free account and begin transforming your skills while making 
            real-world impact from day one. Your first workout is waiting.
          </p>
          
          <div className="cta-buttons">
            <button className="btn btn-primary" onClick={handleTourClick}>
              <i className="fas fa-play-circle"></i> Take a Tour First
            </button>
            <button className="btn btn-secondary">
              <i className="fas fa-chart-line"></i> See Impact Stories
            </button>
          </div>
        </div>
        
        <RegistrationForm />
      </div>
    </section>
  );
};

export default Home;