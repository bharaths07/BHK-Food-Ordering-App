import React from 'react';
import Icon from '../../../components/AppIcon';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';

const SortControls = ({ sortBy, onSortChange, onToggleFilters, resultCount }) => {
  const sortOptions = [
    { value: 'popularity', label: 'Most Popular' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'rating', label: 'Highest Rated' },
    { value: 'newest', label: 'Newest First' }
  ];

  return (
    <div className="bg-card border-b border-border sticky top-16 z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="default"
              iconName="SlidersHorizontal"
              iconPosition="left"
              onClick={onToggleFilters}
              className="lg:hidden"
            >
              Filters
            </Button>
            <p className="text-sm text-muted-foreground hidden sm:block">
              <span className="font-semibold text-foreground data-text">{resultCount}</span> items found
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 text-sm text-muted-foreground">
              <Icon name="ArrowUpDown" size={16} />
              <span>Sort by:</span>
            </div>
            <div className="w-48">
              <Select
                options={sortOptions}
                value={sortBy}
                onChange={onSortChange}
                placeholder="Sort by"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SortControls;