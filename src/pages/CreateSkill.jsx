import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSkills } from '../context/SkillContext';
import { useAuth } from '../context/AuthContext';


const CreateSkill = () => {
  const navigate = useNavigate();
  const { addSkill } = useSkills();
  const { user } = useAuth();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'tech',
    price: '',
    duration: '',
    level: 'Beginner',
    availableSlots: []
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [slotInput, setSlotInput] = useState('');

  const categories = [
    { id: 'tech', name: 'Technology' },
    { id: 'lifestyle', name: 'Lifestyle' },
    { id: 'creative', name: 'Creative' },
    { id: 'business', name: 'Business' },
    { id: 'wellness', name: 'Wellness' }
  ];

  const levels = ['Beginner', 'Intermediate', 'Advanced', 'All Levels'];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleAddSlot = () => {
    if (slotInput.trim()) {
      setFormData({
        ...formData,
        availableSlots: [...formData.availableSlots, slotInput.trim()]
      });
      setSlotInput('');
    }
  };

  const handleRemoveSlot = (index) => {
    const newSlots = [...formData.availableSlots];
    newSlots.splice(index, 1);
    setFormData({ ...formData, availableSlots: newSlots });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validate form
    if (!formData.title.trim()) {
      setError('Please enter a skill title');
      return;
    }
    if (!formData.description.trim()) {
      setError('Please enter a description');
      return;
    }
    if (!formData.price || formData.price <= 0) {
      setError('Please enter a valid price');
      return;
    }
    if (!formData.duration) {
      setError('Please enter session duration');
      return;
    }

    if (!user) {
      setError('You must be logged in to create a skill');
      return;
    }

    setLoading(true);

    try {
      // Create the skill with teacher info from current user
      const newSkill = {
        ...formData,
        price: parseFloat(formData.price),
        teacher: {
          id: user.id,
          name: user.name || 'You',
          rating: 0
        },
        rating: 0,
        reviews: 0,
        totalBookings: 0,
        totalStudents: 0,
        createdAt: new Date().toISOString()
      };

      const createdSkill = addSkill(newSkill);
      
      console.log('✅ Skill created:', createdSkill);
      
      // Redirect to the new skill page or dashboard
      navigate('/dashboard', { 
        state: { 
          message: 'Skill created successfully!',
          skillId: createdSkill.id 
        }
      });
    } catch (err) {
      console.error('Error creating skill:', err);
      setError('Failed to create skill. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-skill">
      <div className="container">
        <div className="create-skill-header">
          <h1>Create a New Skill</h1>
          <p>Share your expertise with the SkillMater community</p>
        </div>

        {error && (
          <div className="error-alert">
            <i className="fas fa-exclamation-circle"></i>
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="create-skill-form">
          <div className="form-section">
            <h2>Basic Information</h2>
            
            <div className="form-group">
              <label htmlFor="title">Skill Title *</label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g., Advanced JavaScript, Public Speaking, etc."
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="description">Description *</label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe what students will learn, your teaching approach, etc."
                rows="5"
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="category">Category *</label>
                <select
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                >
                  {categories.map(cat => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="level">Level</label>
                <select
                  id="level"
                  name="level"
                  value={formData.level}
                  onChange={handleChange}
                >
                  {levels.map(level => (
                    <option key={level} value={level}>
                      {level}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="form-section">
            <h2>Pricing & Duration</h2>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="price">Price ($) *</label>
                <div className="input-with-icon">
                  <i className="fas fa-dollar-sign"></i>
                  <input
                    type="number"
                    id="price"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    placeholder="50"
                    min="0"
                    step="1"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="duration">Duration *</label>
                <div className="input-with-icon">
                  <i className="fas fa-clock"></i>
                  <input
                    type="text"
                    id="duration"
                    name="duration"
                    value={formData.duration}
                    onChange={handleChange}
                    placeholder="e.g., 2 hours, 60 minutes"
                    required
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="form-section">
            <h2>Available Time Slots</h2>
            <p className="section-hint">Add time slots when you're available to teach</p>
            
            <div className="slot-input-group">
              <div className="input-with-icon">
                <i className="fas fa-calendar-plus"></i>
                <input
                  type="text"
                  value={slotInput}
                  onChange={(e) => setSlotInput(e.target.value)}
                  placeholder="e.g., Mon 10 AM, Tue 2 PM"
                />
              </div>
              <button 
                type="button" 
                onClick={handleAddSlot}
                className="btn btn-secondary"
              >
                <i className="fas fa-plus"></i>
                Add Slot
              </button>
            </div>

            {formData.availableSlots.length > 0 && (
              <div className="slots-list">
                <label>Added Slots:</label>
                <div className="slots-grid">
                  {formData.availableSlots.map((slot, index) => (
                    <div key={index} className="slot-tag">
                      <span>{slot}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveSlot(index)}
                        className="remove-slot"
                      >
                        <i className="fas fa-times"></i>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="form-actions">
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="btn btn-outline"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? (
                <>
                  <i className="fas fa-spinner fa-spin"></i>
                  Creating Skill...
                </>
              ) : (
                <>
                  <i className="fas fa-plus-circle"></i>
                  Create Skill
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateSkill;