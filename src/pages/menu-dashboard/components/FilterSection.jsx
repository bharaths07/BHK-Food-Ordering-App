import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';

const FilterSection = ({ onFilterChange }) => {
  const [selectedSpiceLevel, setSelectedSpiceLevel] = useState('');
  const [selectedPriceRange, setSelectedPriceRange] = useState('');
  const [selectedSortBy, setSelectedSortBy] = useState('');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const spiceLevelOptions = [
    { value: 'mild', label: 'Mild (🌶️)', description: 'Light spice level' },
    { value: 'medium', label: 'Medium (🌶️🌶️)', description: 'Moderate spice level' },
    { value: 'hot', label: 'Hot (🌶️🌶️🌶️)', description: 'High spice level' },
    { value: 'extra-hot', label: 'Extra Hot (🌶️🌶️🌶️🌶️)', description: 'Very high spice level' }
  ];

  const priceRangeOptions = [
    { value: 'under-200', label: 'Under ₹200', description: 'Budget friendly' },
    { value: '200-300', label: '₹200 - ₹300', description: 'Mid range' },
    { value: '300-400', label: '₹300 - ₹400', description: 'Premium' },
    { value: 'above-400', label: 'Above ₹400', description: 'Luxury' }
  ];

  const sortByOptions = [
    { value: 'popular', label: 'Most Popular', description: 'Based on orders' },
    { value: 'rating', label: 'Highest Rated', description: 'Top customer ratings' },
    { value: 'price-low', label: 'Price: Low to High', description: 'Ascending price' },
    { value: 'price-high', label: 'Price: High to Low', description: 'Descending price' },
    { value: 'newest', label: 'Newest First', description: 'Recently added' }
  ];

  const handleApplyFilters = () => {
    const filters = {
      spiceLevel: selectedSpiceLevel,
      priceRange: selectedPriceRange,
      sortBy: selectedSortBy
    };
    onFilterChange?.(filters);
    setIsFilterOpen(false);
  };

  const handleClearFilters = () => {
    setSelectedSpiceLevel('');
    setSelectedPriceRange('');
    setSelectedSortBy('');
    onFilterChange?.({});
  };

  const activeFilterCount = [selectedSpiceLevel, selectedPriceRange, selectedSortBy]?.filter(Boolean)?.length;

  return (
    <div className="bg-card rounded-xl border border-border p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Icon name="SlidersHorizontal" size={20} className="text-foreground" />
          <h3 className="text-lg font-semibold text-foreground">Filters & Sort</h3>
          {activeFilterCount > 0 && (
            <span className="px-2 py-0.5 bg-primary text-primary-foreground text-xs font-semibold rounded-full data-text">
              {activeFilterCount}
            </span>
          )}
        </div>
        
        <button
          onClick={() => setIsFilterOpen(!isFilterOpen)}
          className="lg:hidden p-2 hover:bg-muted rounded-lg transition-colors"
          aria-label="Toggle filters"
        >
          <Icon name={isFilterOpen ? 'ChevronUp' : 'ChevronDown'} size={20} />
        </button>
      </div>
      <div className={`space-y-4 ${isFilterOpen ? 'block' : 'hidden lg:block'}`}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Select
            label="Spice Level"
            placeholder="Select spice level"
            options={spiceLevelOptions}
            value={selectedSpiceLevel}
            onChange={setSelectedSpiceLevel}
            clearable
          />

          <Select
            label="Price Range"
            placeholder="Select price range"
            options={priceRangeOptions}
            value={selectedPriceRange}
            onChange={setSelectedPriceRange}
            clearable
          />

          <Select
            label="Sort By"
            placeholder="Select sorting"
            options={sortByOptions}
            value={selectedSortBy}
            onChange={setSelectedSortBy}
            clearable
          />

          <div className="flex items-end gap-2">
            <Button
              variant="default"
              onClick={handleApplyFilters}
              iconName="Check"
              iconPosition="left"
              fullWidth
            >
              Apply
            </Button>
            {activeFilterCount > 0 && (
              <Button
                variant="outline"
                onClick={handleClearFilters}
                iconName="X"
                size="default"
                className="flex-shrink-0"
                aria-label="Clear filters"
              />
            )}
          </div>
        </div>

        {activeFilterCount > 0 && (
          <div className="flex flex-wrap gap-2 pt-2 border-t border-border">
            <span className="text-sm text-muted-foreground caption">Active filters:</span>
            {selectedSpiceLevel && (
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-muted text-foreground text-sm rounded-full">
                Spice: {spiceLevelOptions?.find(o => o?.value === selectedSpiceLevel)?.label}
                <button
                  onClick={() => setSelectedSpiceLevel('')}
                  className="hover:text-primary"
                  aria-label="Remove spice level filter"
                >
                  <Icon name="X" size={14} />
                </button>
              </span>
            )}
            {selectedPriceRange && (
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-muted text-foreground text-sm rounded-full">
                Price: {priceRangeOptions?.find(o => o?.value === selectedPriceRange)?.label}
                <button
                  onClick={() => setSelectedPriceRange('')}
                  className="hover:text-primary"
                  aria-label="Remove price range filter"
                >
                  <Icon name="X" size={14} />
                </button>
              </span>
            )}
            {selectedSortBy && (
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-muted text-foreground text-sm rounded-full">
                Sort: {sortByOptions?.find(o => o?.value === selectedSortBy)?.label}
                <button
                  onClick={() => setSelectedSortBy('')}
                  className="hover:text-primary"
                  aria-label="Remove sort filter"
                >
                  <Icon name="X" size={14} />
                </button>
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default FilterSection;