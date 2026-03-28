import React, { useState, useEffect } from "react";
import useAuth from "../../hooks/useAuth";

const PartnerRating = ({ partnerId, partnerName }) => {
  const { user } = useAuth();
  const [rating, setRating] = useState(null);
  const [comment, setComment] = useState("");
  const [message, setMessage] = useState("");
  const [savedData, setSavedData] = useState([]);
  const [hoveredStar, setHoveredStar] = useState(null);

  useEffect(() => {
    const savedRatings = JSON.parse(localStorage.getItem("ratings")) || [];
    setSavedData(savedRatings);
  }, []);

  // Function to handle the rating change
  const handleRatingChange = (newRating) => {
    setRating(newRating);
  };

  // Function to handle comment change
  const handleCommentChange = (e) => {
    setComment(e.target.value);
  };

  // Function to handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!rating) {
      setMessage("Please select a rating");
      return;
    }

    if (!user) {
      setMessage("Please login to submit a review");
      return;
    }

    const newReview = {
      id: Date.now(),
      partnerId,
      partnerName,
      userId: user.id,
      userName: user.name,
      rating,
      comment,
      timestamp: new Date().toISOString()
    };

    const updatedRatings = [...savedData, newReview];
    localStorage.setItem("ratings", JSON.stringify(updatedRatings));
    setSavedData(updatedRatings);

    // Reset form
    setRating(null);
    setComment("");
    setMessage("Review submitted successfully!");
    
    setTimeout(() => setMessage(""), 3000);
  };

  const renderStars = () => {
    return Array.from({ length: 5 }, (_, index) => {
      const starValue = index + 1;
      const isActive = starValue <= (hoveredStar || rating);
      
      return (
        <button
          key={index}
          type="button"
          onClick={() => handleRatingChange(starValue)}
          onMouseEnter={() => setHoveredStar(starValue)}
          onMouseLeave={() => setHoveredStar(null)}
          className={`text-3xl transition-all duration-200 transform hover:scale-110 ${
            isActive 
              ? 'text-yellow-400 drop-shadow-lg' 
              : 'text-gray-300 hover:text-yellow-300'
          }`}
        >
          ★
        </button>
      );
    });
  };

  const partnerReviews = savedData.filter(review => review.partnerId === partnerId);

  return (
    <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-8 shadow-2xl">
      <h3 className="text-2xl font-bold text-white mb-6 text-center">
        Rating & Review {partnerName}
      </h3>

      {/* Rating Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Star Rating */}
        <div className="text-center">
          <label className="block text-white text-lg font-semibold mb-4">
            How would you rate my work?
          </label>
          <div className="flex justify-center gap-2 mb-2">
            {renderStars()}
          </div>
          {rating && (
            <p className="text-gray-200 text-sm font-medium">
              You rated: {rating} star{rating !== 1 ? 's' : ''}
            </p>
          )}
        </div>

        {/* Comment Section */}
        <div>
          <label className="block text-white text-lg font-semibold mb-3">
            Share your experience (optional)
          </label>
          <textarea
            value={comment}
            onChange={handleCommentChange}
            rows="4"
            className="w-full p-4 rounded-xl bg-white/10 backdrop-blur-xl border border-white/20 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 resize-none"
            placeholder="Tell others about your experience with this partner..."
          />
        </div>

        {/* Submit Button */}
        <div className="text-center">
          <button
            type="submit"
            className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            Submit Review
          </button>
        </div>

        {/* Message Display */}
        {message && (
          <div className={`text-center p-3 rounded-xl ${
            message.includes('successfully') 
              ? 'bg-green-500/20 text-green-300 border border-green-500/30' 
              : 'bg-red-500/20 text-red-300 border border-red-500/30'
          }`}>
            {message}
          </div>
        )}
      </form>

      {/* Display Reviews */}
      {partnerReviews.length > 0 && (
        <div className="mt-8 pt-8 border-t border-white/20">
          <h4 className="text-xl font-bold text-white mb-6">Reviews ({partnerReviews.length})</h4>
          <div className="space-y-4 max-h-64 overflow-y-auto custom-scrollbar">
            {partnerReviews.map((review) => (
              <div key={review.id} className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-950 font-semibold">{review.userName}</span>
                  <div className="flex text-yellow-400">
                    {Array.from({ length: 5 }, (_, i) => (
                      <span key={i} className={i < review.rating ? 'text-yellow-400' : 'text-gray-500'}>
                        ★
                      </span>
                    ))}
                  </div>
                </div>
                {review.comment && (
                  <p className="text-gray-700 text-sm leading-relaxed">{review.comment}</p>
                )}
                <p className="text-gray-600 text-xs mt-2">
                  {new Date(review.timestamp).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(147, 51, 234, 0.5);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(147, 51, 234, 0.7);
        }
      `}</style>
    </div>
  );
};

export default PartnerRating;