import React from 'react';
import Icon from '../../../components/AppIcon';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';
import Button from '../../../components/ui/Button';

const FilterPanel = ({ 
  filters, 
  onFilterChange, 
  onClearFilters, 
  isOpen, 
  onClose 
}) => {
  const priceRanges = [
    { value: 'all', label: 'All Prices' },
    { value: '0-200', label: 'Under ₹200' },
    { value: '200-400', label: '₹200 - ₹400' },
    { value: '400-600', label: '₹400 - ₹600' },
    { value: '600+', label: 'Above ₹600' }
  ];

  const spiceLevels = [
    { id: 'mild', label: 'Mild', icon: 'Flame' },
    { id: 'medium', label: 'Medium', icon: 'Flame' },
    { id: 'hot', label: 'Hot', icon: 'Flame' },
    { id: 'extra-hot', label: 'Extra Hot', icon: 'Flame' }
  ];

  const prepTimes = [
    { id: '15', label: 'Under 15 mins' },
    { id: '30', label: '15-30 mins' },
    { id: '45', label: '30-45 mins' },
    { id: '60', label: 'Above 45 mins' }
  ];

  const dietaryPrefs = [
    { id: 'halal', label: 'Halal Certified' },
    { id: 'no-onion', label: 'No Onion/Garlic' },
    { id: 'low-carb', label: 'Low Carb' },
    { id: 'high-protein', label: 'High Protein' }
  ];

  const handleSpiceChange = (spiceId, checked) => {
    const newSpice = checked 
      ? [...filters?.spiceLevel, spiceId]
      : filters?.spiceLevel?.filter(id => id !== spiceId);
    onFilterChange('spiceLevel', newSpice);
  };

  const handlePrepTimeChange = (timeId, checked) => {
    const newTime = checked
      ? [...filters?.prepTime, timeId]
      : filters?.prepTime?.filter(id => id !== timeId);
    onFilterChange('prepTime', newTime);
  };

  const handleDietaryChange = (dietId, checked) => {
    const newDiet = checked
      ? [...filters?.dietary, dietId]
      : filters?.dietary?.filter(id => id !== dietId);
    onFilterChange('dietary', newDiet);
  };

  const panelClasses = `
    fixed lg:relative top-0 right-0 h-full lg:h-auto w-80 lg:w-full
    bg-card border-l lg:border-l-0 lg:border border-border
    transform transition-transform duration-300 ease-in-out
    ${isOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'}
    z-50 lg:z-auto overflow-y-auto
  `;

  return (
    <>
      {isOpen && (
        <div 
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      <div className={panelClasses}>
        <div className="p-6">
          <div className="flex items-center justify-between mb-6 lg:hidden">
            <h2 className="text-lg font-semibold text-foreground">Filters</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-muted rounded-lg transition-colors"
              aria-label="Close filters"
            >
              <Icon name="X" size={20} />
            </button>
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                <Icon name="IndianRupee" size={16} />
                Price Range
              </h3>
              <Select
                options={priceRanges}
                value={filters?.priceRange}
                onChange={(value) => onFilterChange('priceRange', value)}
                placeholder="Select price range"
              />
            </div>

            <div>
              <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                <Icon name="Flame" size={16} />
                Spice Level
              </h3>
              <div className="space-y-2">
                {spiceLevels?.map((level) => (
                  <Checkbox
                    key={level?.id}
                    label={level?.label}
                    checked={filters?.spiceLevel?.includes(level?.id)}
                    onChange={(e) => handleSpiceChange(level?.id, e?.target?.checked)}
                  />
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                <Icon name="Clock" size={16} />
                Preparation Time
              </h3>
              <div className="space-y-2">
                {prepTimes?.map((time) => (
                  <Checkbox
                    key={time?.id}
                    label={time?.label}
                    checked={filters?.prepTime?.includes(time?.id)}
                    onChange={(e) => handlePrepTimeChange(time?.id, e?.target?.checked)}
                  />
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                <Icon name="Leaf" size={16} />
                Dietary Preferences
              </h3>
              <div className="space-y-2">
                {dietaryPrefs?.map((pref) => (
                  <Checkbox
                    key={pref?.id}
                    label={pref?.label}
                    checked={filters?.dietary?.includes(pref?.id)}
                    onChange={(e) => handleDietaryChange(pref?.id, e?.target?.checked)}
                  />
                ))}
              </div>
            </div>

            <Button
              variant="outline"
              fullWidth
              iconName="RotateCcw"
              iconPosition="left"
              onClick={onClearFilters}
            >
              Clear All Filters
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default FilterPanel;