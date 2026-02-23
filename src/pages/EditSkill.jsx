import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSkills } from '../context/SkillContext';
import { useAuth } from '../context/AuthContext';


const EditSkill = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getSkillById, updateSkill } = useSkills();
  const { user } = useAuth();
  
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'tech',
    price: '',
    duration: '',
    level: 'Beginner',
    availableSlots: []
  });

  useEffect(() => {
    const fetchSkill = async () => {
      const skill = await getSkillById(id);
      if (skill) {
        // Check if user owns this skill
        if (skill.teacher?.id !== user?.id) {
          setError("You don't have permission to edit this skill");
          setTimeout(() => navigate('/dashboard'), 2000);
          return;
        }
        setFormData({
          title: skill.title || '',
          description: skill.description || '',
          category: skill.category || 'tech',
          price: skill.price || '',
          duration: skill.duration || '',
          level: skill.level || 'Beginner',
          availableSlots: skill.availableSlots || []
        });
      } else {
        setError('Skill not found');
      }
      setLoading(false);
    };
    
    fetchSkill();
  }, [id, getSkillById, user, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateSkill(id, formData);
      navigate(`/skill/${id}`);
    } catch (err) {
      setError('Failed to update skill');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div className="error-alert">{error}</div>;

  return (
    <div className="create-skill">
      <div className="container">
        <div className="create-skill-header">
          <h1>Edit Skill</h1>
          <p>Update your skill information</p>
        </div>
        <form onSubmit={handleSubmit} className="create-skill-form">
          {/* Same form fields as CreateSkill.jsx */}
          <div className="form-actions">
            <button type="button" onClick={() => navigate(-1)} className="btn btn-outline">
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditSkill;