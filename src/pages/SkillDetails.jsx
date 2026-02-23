import React from 'react';
import { useParams } from 'react-router-dom';


const SkillDetails = () => {
  const { id } = useParams();
  
  return (
    <div className="skill-details-page">
      <div className="container">
        <h1>Skill Details: {id}</h1>
        <p>More information about this skill will appear here.</p>
      </div>
    </div>
  );
};

export default SkillDetails;