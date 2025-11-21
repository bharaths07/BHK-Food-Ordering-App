import React from 'react';
import Icon from '../../../components/AppIcon';

const NutritionInfo = ({ nutrition }) => {
  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
        <Icon name="Activity" size={24} color="var(--color-primary)" />
        Nutritional Information
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {Object.entries(nutrition)?.map(([key, value]) => (
          <div key={key} className="text-center p-4 bg-muted rounded-lg">
            <div className="text-2xl font-bold text-primary data-text mb-1">{value}</div>
            <div className="text-sm text-muted-foreground capitalize caption">{key}</div>
          </div>
        ))}
      </div>
      <p className="mt-4 text-xs text-muted-foreground caption">
        * Nutritional values are approximate and may vary based on preparation method.
      </p>
    </div>
  );
};

export default NutritionInfo;