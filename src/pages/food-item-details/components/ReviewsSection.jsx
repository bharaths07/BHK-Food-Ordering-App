import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const ReviewsSection = ({ reviews, averageRating, totalReviews }) => {
  const [showAllReviews, setShowAllReviews] = useState(false);

  const displayedReviews = showAllReviews ? reviews : reviews?.slice(0, 3);

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Icon
        key={index}
        name="Star"
        size={16}
        color={index < rating ? 'var(--color-warning)' : 'var(--color-muted-foreground)'}
      />
    ));
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-foreground flex items-center gap-2">
          <Icon name="MessageSquare" size={24} color="var(--color-primary)" />
          Customer Reviews
        </h2>
        <div className="flex items-center gap-2">
          <Icon name="Star" size={20} color="var(--color-warning)" />
          <span className="text-lg font-bold text-foreground data-text">{averageRating}</span>
          <span className="text-muted-foreground caption">({totalReviews} reviews)</span>
        </div>
      </div>
      <div className="space-y-6">
        {displayedReviews?.map((review) => (
          <div key={review?.id} className="pb-6 border-b border-border last:border-0 last:pb-0">
            <div className="flex items-start gap-4">
              <Image
                src={review?.userAvatar}
                alt={review?.userAvatarAlt}
                className="w-12 h-12 rounded-full object-cover flex-shrink-0"
              />
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-4 mb-2">
                  <div>
                    <h3 className="font-semibold text-foreground">{review?.userName}</h3>
                    <p className="text-sm text-muted-foreground caption">{formatDate(review?.date)}</p>
                  </div>
                  <div className="flex gap-1">
                    {renderStars(review?.rating)}
                  </div>
                </div>

                <p className="text-foreground leading-relaxed mb-3">{review?.comment}</p>

                {review?.images && review?.images?.length > 0 && (
                  <div className="flex gap-2 overflow-x-auto pb-2">
                    {review?.images?.map((img, index) => (
                      <div key={index} className="flex-shrink-0 rounded-lg overflow-hidden" style={{ width: '100px', height: '100px' }}>
                        <Image
                          src={img?.url}
                          alt={img?.alt}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                )}

                {review?.helpful && (
                  <div className="flex items-center gap-4 mt-3">
                    <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                      <Icon name="ThumbsUp" size={16} />
                      <span>Helpful ({review?.helpful})</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      {reviews?.length > 3 && (
        <button
          onClick={() => setShowAllReviews(!showAllReviews)}
          className="w-full mt-6 py-3 border border-border rounded-lg text-primary font-medium hover:bg-primary/5 transition-colors"
        >
          {showAllReviews ? 'Show Less Reviews' : `View All ${reviews?.length} Reviews`}
        </button>
      )}
    </div>
  );
};

export default ReviewsSection;