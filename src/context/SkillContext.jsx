import { createContext, useState, useContext, useEffect } from 'react';

const SkillContext = createContext();

// Start with NO mock skills - completely empty!
const initialSkills = [];

export const SkillProvider = ({ children }) => {
  const [skills, setSkills] = useState(initialSkills);
  const [filteredSkills, setFilteredSkills] = useState(initialSkills);
  const [categories, setCategories] = useState([
    { id: 'all', name: 'All Skills', count: 0 },
    { id: 'tech', name: 'Technology', count: 0 },
    { id: 'lifestyle', name: 'Lifestyle', count: 0 },
    { id: 'creative', name: 'Creative', count: 0 },
    { id: 'business', name: 'Business', count: 0 },
    { id: 'wellness', name: 'Wellness', count: 0 }
  ]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('popular');

  // Update category counts whenever skills change
  useEffect(() => {
    updateCategoryCounts();
  }, [skills]);

  // Filter skills based on category and search
  useEffect(() => {
    let result = skills;

    // Filter by category
    if (selectedCategory !== 'all') {
      result = result.filter(skill => skill.category === selectedCategory);
    }

    // Filter by search query
    if (searchQuery) {
      result = result.filter(skill =>
        skill.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        skill.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (skill.teacher?.name || '').toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Sort results
    result = [...result].sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'rating':
          return (b.rating || 0) - (a.rating || 0);
        case 'popular':
        default:
          return (b.reviews || 0) - (a.reviews || 0);
      }
    });

    setFilteredSkills(result);
  }, [skills, selectedCategory, searchQuery, sortBy]);

  // Update category counts based on current skills
  const updateCategoryCounts = () => {
    const counts = {
      all: skills.length,
      tech: skills.filter(s => s.category === 'tech').length,
      lifestyle: skills.filter(s => s.category === 'lifestyle').length,
      creative: skills.filter(s => s.category === 'creative').length,
      business: skills.filter(s => s.category === 'business').length,
      wellness: skills.filter(s => s.category === 'wellness').length
    };

    setCategories([
      { id: 'all', name: 'All Skills', count: counts.all },
      { id: 'tech', name: 'Technology', count: counts.tech },
      { id: 'lifestyle', name: 'Lifestyle', count: counts.lifestyle },
      { id: 'creative', name: 'Creative', count: counts.creative },
      { id: 'business', name: 'Business', count: counts.business },
      { id: 'wellness', name: 'Wellness', count: counts.wellness }
    ]);
  };

  const addSkill = (newSkill) => {
    // Generate a unique ID
    const id = skills.length > 0 
      ? Math.max(...skills.map(s => s.id)) + 1 
      : 1;
    
    // Create skill with default values
    const skillWithId = { 
      ...newSkill, 
      id, 
      reviews: 0, 
      rating: 0,
      totalBookings: 0,
      totalStudents: 0,
      createdAt: new Date().toISOString()
    };
    
    setSkills([...skills, skillWithId]);
    return skillWithId;
  };

  const updateSkill = (id, updates) => {
    setSkills(skills.map(skill => 
      skill.id === id ? { ...skill, ...updates } : skill
    ));
  };

  const deleteSkill = (id) => {
    setSkills(skills.filter(skill => skill.id !== id));
  };

  const addReview = (skillId, review) => {
    setSkills(skills.map(skill => {
      if (skill.id === skillId) {
        const currentReviews = skill.reviews || 0;
        const currentRating = skill.rating || 0;
        const newReviews = currentReviews + 1;
        const newRating = ((currentRating * currentReviews) + review.rating) / newReviews;
        return {
          ...skill,
          reviews: newReviews,
          rating: parseFloat(newRating.toFixed(1))
        };
      }
      return skill;
    }));
  };

  const incrementBookings = (skillId) => {
    setSkills(skills.map(skill => {
      if (skill.id === skillId) {
        return {
          ...skill,
          totalBookings: (skill.totalBookings || 0) + 1,
          totalStudents: (skill.totalStudents || 0) + 1
        };
      }
      return skill;
    }));
  };

  const getSkillById = (id) => {
    return skills.find(skill => skill.id === id);
  };

  const getSkillsByTeacher = (teacherId) => {
    return skills.filter(skill => skill.teacher?.id === teacherId);
  };

  const getFeaturedSkills = () => {
    return skills
      .filter(skill => skill.rating >= 4.5)
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 4);
  };

  const getRecentSkills = (limit = 6) => {
    return [...skills]
      .sort((a, b) => {
        const dateA = a.createdAt ? new Date(a.createdAt) : new Date(0);
        const dateB = b.createdAt ? new Date(b.createdAt) : new Date(0);
        return dateB - dateA;
      })
      .slice(0, limit);
  };

  // Clear all skills (useful for testing)
  const clearAllSkills = () => {
    setSkills([]);
  };

  // Load sample skills (for development)
  const loadSampleSkills = () => {
    // This is optional - only call this if you want sample data for testing
    // You can comment this out in production
  };

  return (
    <SkillContext.Provider value={{
      skills: filteredSkills,
      allSkills: skills,
      categories,
      selectedCategory,
      searchQuery,
      sortBy,
      setSelectedCategory,
      setSearchQuery,
      setSortBy,
      addSkill,
      updateSkill,
      deleteSkill,
      addReview,
      incrementBookings,
      getSkillById,
      getSkillsByTeacher,
      getFeaturedSkills,
      getRecentSkills,
      clearAllSkills,
      loadSampleSkills
    }}>
      {children}
    </SkillContext.Provider>
  );
};

export const useSkills = () => {
  const context = useContext(SkillContext);
  if (!context) {
    throw new Error('useSkills must be used within a SkillProvider');
  }
  return context;
};