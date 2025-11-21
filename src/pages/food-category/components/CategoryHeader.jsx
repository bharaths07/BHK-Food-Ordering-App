import React from 'react';
import Icon from '../../../components/AppIcon';

const CategoryHeader = ({ category, itemCount, description }) => {
  return (
    <div className="bg-card border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <Icon name="ChefHat" size={32} className="text-primary" />
              <h1 className="text-3xl md:text-4xl font-bold text-foreground">
                {category}
              </h1>
            </div>
            <p className="text-muted-foreground text-base md:text-lg mb-3">
              {description}
            </p>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Icon name="Package" size={16} />
              <span className="data-text">{itemCount} items available</span>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-lg">
            <Icon name="Star" size={20} className="text-primary fill-primary" />
            <span className="text-sm font-semibold text-primary">Premium Selection</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryHeader;