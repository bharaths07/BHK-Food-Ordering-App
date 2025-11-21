import React from 'react';
import Icon from '../../../components/AppIcon';

const DishInfo = ({ dish }) => {
  const renderSpiceLevel = (level) => {
    const spiceIcons = [];
    for (let i = 0; i < 5; i++) {
      spiceIcons?.push(
        <Icon
          key={i}
          name="Flame"
          size={16}
          color={i < level ? 'var(--color-error)' : 'var(--color-muted-foreground)'}
        />
      );
    }
    return spiceIcons;
  };

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-start justify-between gap-4 mb-3">
          <h1 className="text-3xl font-bold text-foreground">{dish?.name}</h1>
          {dish?.badge && (
            <span className="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm font-medium caption flex-shrink-0">
              {dish?.badge}
            </span>
          )}
        </div>
        
        <p className="text-muted-foreground leading-relaxed">{dish?.description}</p>
      </div>
      <div className="flex items-center gap-6 flex-wrap">
        <div className="flex items-center gap-2">
          <Icon name="Star" size={20} color="var(--color-warning)" />
          <span className="font-semibold text-foreground data-text">{dish?.rating}</span>
          <span className="text-muted-foreground caption">({dish?.reviewCount} reviews)</span>
        </div>

        <div className="flex items-center gap-2">
          <Icon name="Clock" size={20} color="var(--color-muted-foreground)" />
          <span className="text-foreground">{dish?.prepTime} mins</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-muted-foreground caption">Spice Level:</span>
          <div className="flex gap-1">
            {renderSpiceLevel(dish?.spiceLevel)}
          </div>
        </div>
      </div>
      <div className="flex items-baseline gap-3">
        <span className="text-4xl font-bold text-primary">₹{dish?.price}</span>
        {dish?.originalPrice && (
          <span className="text-xl text-muted-foreground line-through data-text">₹{dish?.originalPrice}</span>
        )}
        {dish?.discount && (
          <span className="px-2 py-1 bg-success/10 text-success rounded text-sm font-medium caption">
            {dish?.discount}% OFF
          </span>
        )}
      </div>
      {dish?.dietaryBadges && dish?.dietaryBadges?.length > 0 && (
        <div className="flex gap-2 flex-wrap">
          {dish?.dietaryBadges?.map((badge, index) => (
            <span
              key={index}
              className="px-3 py-1.5 bg-muted rounded-lg text-sm font-medium flex items-center gap-2"
            >
              <Icon name={badge?.icon} size={16} />
              {badge?.label}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

export default DishInfo;