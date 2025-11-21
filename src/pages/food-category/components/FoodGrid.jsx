import React from 'react';
import FoodItemCard from './FoodItemCard';

const FoodGrid = ({ items, onAddToCart }) => {
  if (items?.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4">
        <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-4">
          <svg className="w-12 h-12 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h3 className="text-xl font-semibold text-foreground mb-2">No items found</h3>
        <p className="text-muted-foreground text-center max-w-md">
          Try adjusting your filters or search criteria to find what you're looking for.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {items?.map((item) => (
        <FoodItemCard 
          key={item?.id} 
          item={item} 
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  );
};

export default FoodGrid;