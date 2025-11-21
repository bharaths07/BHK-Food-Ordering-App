import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CartItem = ({ item, onUpdateQuantity, onRemove, onEditCustomization }) => {
  const handleQuantityChange = (newQuantity) => {
    if (newQuantity < 1) return;
    onUpdateQuantity(item?.id, newQuantity);
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 hover:shadow-md transition-shadow duration-200">
      <div className="flex gap-4">
        <div className="w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden">
          <Image
            src={item?.image}
            alt={item?.imageAlt}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-2">
            <div className="flex-1">
              <h3 className="text-base font-semibold text-foreground mb-1">
                {item?.name}
              </h3>
              {item?.customizations && item?.customizations?.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-2">
                  {item?.customizations?.map((custom, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center gap-1 px-2 py-1 bg-muted rounded text-xs text-muted-foreground caption"
                    >
                      <Icon name="Check" size={12} />
                      {custom}
                    </span>
                  ))}
                </div>
              )}
              {item?.spicyLevel && (
                <div className="flex items-center gap-1 mb-2">
                  {[...Array(3)]?.map((_, index) => (
                    <Icon
                      key={index}
                      name="Flame"
                      size={14}
                      color={index < item?.spicyLevel ? '#DC2626' : '#E5E7EB'}
                    />
                  ))}
                  <span className="text-xs text-muted-foreground ml-1 caption">
                    {item?.spicyLevel === 1 ? 'Mild' : item?.spicyLevel === 2 ? 'Medium' : 'Hot'}
                  </span>
                </div>
              )}
            </div>
            <button
              onClick={() => onRemove(item?.id)}
              className="p-2 rounded-lg text-muted-foreground hover:text-error hover:bg-error/10 transition-colors duration-200"
              aria-label="Remove item"
            >
              <Icon name="Trash2" size={18} />
            </button>
          </div>

          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center border border-border rounded-lg overflow-hidden">
                <button
                  onClick={() => handleQuantityChange(item?.quantity - 1)}
                  disabled={item?.quantity <= 1}
                  className="w-8 h-8 flex items-center justify-center text-foreground hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
                  aria-label="Decrease quantity"
                >
                  <Icon name="Minus" size={16} />
                </button>
                <span className="w-10 h-8 flex items-center justify-center text-sm font-medium text-foreground data-text">
                  {item?.quantity}
                </span>
                <button
                  onClick={() => handleQuantityChange(item?.quantity + 1)}
                  className="w-8 h-8 flex items-center justify-center text-foreground hover:bg-muted transition-colors duration-200"
                  aria-label="Increase quantity"
                >
                  <Icon name="Plus" size={16} />
                </button>
              </div>

              {item?.customizations && (
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="Edit2"
                  iconSize={14}
                  onClick={() => onEditCustomization(item?.id)}
                >
                  Edit
                </Button>
              )}
            </div>

            <div className="text-right">
              <div className="text-lg font-semibold text-primary data-text">
                ₹{(item?.price * item?.quantity)?.toFixed(2)}
              </div>
              {item?.quantity > 1 && (
                <div className="text-xs text-muted-foreground caption">
                  ₹{item?.price?.toFixed(2)} each
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItem;