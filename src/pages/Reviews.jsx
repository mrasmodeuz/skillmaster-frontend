import React, { useState } from 'react';


const Reviews = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const reviews = [
    {
      id: 1,
      skill: 'Python Programming',
      mentor: 'Alex Chen',
      rating: 5,
      comment: 'Excellent teacher! Explained complex concepts clearly.',
      date: '2024-03-10',
      helpful: 12
    },
    {
      id: 2,
      skill: 'UI/UX Design',
      mentor: 'Sarah Miller',
      rating: 4,
      comment: 'Great practical exercises and feedback.',
      date: '2024-03-05',
      helpful: 8
    },
    {
      id: 3,
      skill: 'Data Science Basics',
      mentor: 'David Kim',
      rating: 5,
      comment: 'Very patient and knowledgeable. Highly recommended!',
      date: '2024-02-28',
      helpful: 15
    }
  ];

  const filteredReviews = activeFilter === 'all' 
    ? reviews 
    : reviews.filter(r => r.rating.toString() === activeFilter);

  return (
    <div className="reviews-page">
      <div className="container">
        <div className="page-header">
          <h1>My Reviews</h1>
          <p>View and manage all your session reviews</p>
        </div>

        <div className="reviews-filters">
          <button 
            className={`filter-btn ${activeFilter === 'all' ? 'active' : ''}`}
            onClick={() => setActiveFilter('all')}
          >
            All Reviews ({reviews.length})
          </button>
          <button 
            className={`filter-btn ${activeFilter === '5' ? 'active' : ''}`}
            onClick={() => setActiveFilter('5')}
          >
            5 Stars ({reviews.filter(r => r.rating === 5).length})
          </button>
          <button 
            className={`filter-btn ${activeFilter === '4' ? 'active' : ''}`}
            onClick={() => setActiveFilter('4')}
          >
            4 Stars ({reviews.filter(r => r.rating === 4).length})
          </button>
        </div>

        <div className="reviews-list">
          {filteredReviews.length === 0 ? (
            <div className="empty-state">
              <i className="fas fa-star"></i>
              <h3>No reviews yet</h3>
              <p>Your reviews will appear here after completed sessions.</p>
              <Link to="/dashboard" className="btn btn-primary">
                Book a Session
              </Link>
            </div>
          ) : (
            filteredReviews.map(review => (
              <div key={review.id} className="review-card">
                <div className="review-header">
                  <div className="review-info">
                    <h3>{review.skill}</h3>
                    <p className="mentor-name">with {review.mentor}</p>
                  </div>
                  <div className="review-rating">
                    <div className="stars">
                      {'★'.repeat(review.rating)}
                      {'☆'.repeat(5 - review.rating)}
                    </div>
                    <span className="review-date">{review.date}</span>
                  </div>
                </div>
                
                <div className="review-content">
                  <p>{review.comment}</p>
                </div>
                
                <div className="review-actions">
                  <button className="helpful-btn">
                    <i className="fas fa-thumbs-up"></i>
                    Helpful ({review.helpful})
                  </button>
                  <button className="edit-btn">
                    <i className="fas fa-edit"></i>
                    Edit Review
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Reviews;