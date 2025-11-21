import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QuickReorder = ({ items, onAddToCart }) => {
  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
        <Icon name="RotateCcw" size={20} />
        Quick Reorder
      </h2>
      <p className="text-sm text-muted-foreground mb-4 caption">
        Add your frequently ordered items
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {items?.map((item) => (
          <div
            key={item?.id}
            className="p-3 border border-border rounded-lg hover:border-primary/50 transition-all duration-200"
          >
            <div className="flex gap-3">
              <div className="w-16 h-16 flex-shrink-0 rounded-lg overflow-hidden">
                <Image
                  src={item?.image}
                  alt={item?.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-medium text-foreground mb-1 truncate">
                  {item?.name}
                </h3>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-primary data-text">
                    ₹{item?.price?.toFixed(2)}
                  </span>
                  <Button
                    variant="outline"
                    size="xs"
                    iconName="Plus"
                    iconSize={14}
                    onClick={() => onAddToCart(item)}
                  >
                    Add
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuickReorder;