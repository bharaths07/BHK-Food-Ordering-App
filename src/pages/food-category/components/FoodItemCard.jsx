import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FoodItemCard = ({ item, onAddToCart }) => {
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);

  const handleCardClick = (e) => {
    if (e?.target?.closest('button')) return;
    navigate(`/food-item-details/${item?.id}`);
  };

  const handleAddToCart = async () => {
    setIsAdding(true);
    await onAddToCart(item, quantity);
    setTimeout(() => {
      setIsAdding(false);
      setQuantity(1);
    }, 500);
  };

  const incrementQuantity = () => setQuantity(prev => prev + 1);
  const decrementQuantity = () => setQuantity(prev => Math.max(1, prev - 1));

  const renderSpiceLevel = () => {
    const flames = Array(item?.spiceLevel)?.fill(0);
    return (
      <div className="flex items-center gap-1">
        {flames?.map((_, idx) => (
          <Icon 
            key={idx} 
            name="Flame" 
            size={14} 
            className="text-error fill-error" 
          />
        ))}
      </div>
    );
  };

  return (
    <div 
      className="bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer group"
      onClick={handleCardClick}
    >
      <div className="relative overflow-hidden h-48">
        <Image
          src={item?.image}
          alt={item?.imageAlt}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {item?.badge && (
          <div className="absolute top-3 left-3 px-3 py-1 bg-primary text-primary-foreground text-xs font-semibold rounded-full">
            {item?.badge}
          </div>
        )}
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          {item?.isNew && (
            <div className="px-2 py-1 bg-accent text-accent-foreground text-xs font-semibold rounded">
              NEW
            </div>
          )}
          {item?.discount && (
            <div className="px-2 py-1 bg-success text-success-foreground text-xs font-semibold rounded">
              {item?.discount}% OFF
            </div>
          )}
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="text-lg font-semibold text-foreground line-clamp-1 group-hover:text-primary transition-colors">
            {item?.name}
          </h3>
          {item?.spiceLevel > 0 && renderSpiceLevel()}
        </div>

        <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
          {item?.description}
        </p>

        <div className="flex items-center gap-2 mb-3">
          <div className="flex items-center gap-1">
            <Icon name="Star" size={16} className="text-warning fill-warning" />
            <span className="text-sm font-semibold text-foreground data-text">
              {item?.rating}
            </span>
          </div>
          <span className="text-xs text-muted-foreground caption">
            ({item?.reviews} reviews)
          </span>
          <div className="flex items-center gap-1 ml-auto">
            <Icon name="Clock" size={14} className="text-muted-foreground" />
            <span className="text-xs text-muted-foreground caption">
              {item?.prepTime} mins
            </span>
          </div>
        </div>

        {item?.ingredients && (
          <div className="mb-3">
            <p className="text-xs text-muted-foreground caption mb-1">Key Ingredients:</p>
            <div className="flex flex-wrap gap-1">
              {item?.ingredients?.slice(0, 3)?.map((ingredient, idx) => (
                <span 
                  key={idx}
                  className="px-2 py-0.5 bg-muted text-muted-foreground text-xs rounded caption"
                >
                  {ingredient}
                </span>
              ))}
              {item?.ingredients?.length > 3 && (
                <span className="px-2 py-0.5 bg-muted text-muted-foreground text-xs rounded caption">
                  +{item?.ingredients?.length - 3} more
                </span>
              )}
            </div>
          </div>
        )}

        {item?.dietary && item?.dietary?.length > 0 && (
          <div className="flex items-center gap-2 mb-3">
            {item?.dietary?.includes('halal') && (
              <div className="flex items-center gap-1 text-xs text-success">
                <Icon name="CheckCircle2" size={14} />
                <span className="caption">Halal</span>
              </div>
            )}
            {item?.dietary?.includes('high-protein') && (
              <div className="flex items-center gap-1 text-xs text-primary">
                <Icon name="Beef" size={14} />
                <span className="caption">High Protein</span>
              </div>
            )}
          </div>
        )}

        <div className="flex items-center justify-between pt-3 border-t border-border">
          <div>
            <div className="flex items-center gap-2">
              {item?.originalPrice && (
                <span className="text-sm text-muted-foreground line-through data-text">
                  ₹{item?.originalPrice}
                </span>
              )}
              <span className="text-xl font-bold text-primary data-text">
                ₹{item?.price}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center border border-border rounded-lg overflow-hidden">
              <button
                onClick={(e) => {
                  e?.stopPropagation();
                  decrementQuantity();
                }}
                className="w-8 h-8 flex items-center justify-center hover:bg-muted transition-colors"
                aria-label="Decrease quantity"
              >
                <Icon name="Minus" size={16} />
              </button>
              <span className="w-10 h-8 flex items-center justify-center text-sm font-semibold data-text border-x border-border">
                {quantity}
              </span>
              <button
                onClick={(e) => {
                  e?.stopPropagation();
                  incrementQuantity();
                }}
                className="w-8 h-8 flex items-center justify-center hover:bg-muted transition-colors"
                aria-label="Increase quantity"
              >
                <Icon name="Plus" size={16} />
              </button>
            </div>

            <Button
              variant="default"
              size="sm"
              iconName="ShoppingCart"
              iconPosition="left"
              loading={isAdding}
              onClick={(e) => {
                e?.stopPropagation();
                handleAddToCart();
              }}
            >
              Add
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodItemCard;