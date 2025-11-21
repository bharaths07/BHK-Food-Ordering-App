import React from 'react';
import Icon from '../../../components/AppIcon';

const IngredientsSection = ({ ingredients }) => {
  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
        <Icon name="ChefHat" size={24} color="var(--color-primary)" />
        Ingredients
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {ingredients?.map((ingredient, index) => (
          <div key={index} className="flex items-center gap-3 p-3 bg-muted rounded-lg">
            <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
            <span className="text-foreground">{ingredient}</span>
          </div>
        ))}
      </div>
      <div className="mt-4 p-3 bg-warning/10 border border-warning/20 rounded-lg flex items-start gap-3">
        <Icon name="AlertCircle" size={20} color="var(--color-warning)" className="flex-shrink-0 mt-0.5" />
        <p className="text-sm text-foreground caption">
          Please inform us of any allergies or dietary restrictions before ordering.
        </p>
      </div>
    </div>
  );
};

export default IngredientsSection;