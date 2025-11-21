import React from 'react';
import { Link } from 'react-router-dom';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FeaturedItem = ({ item }) => {
  return (
    <div className="bg-card rounded-xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10">
      <div className="relative h-56 overflow-hidden">
        <Image
          src={item?.image}
          alt={item?.imageAlt}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        
        {item?.isNew && (
          <div className="absolute top-3 left-3 px-3 py-1 bg-accent text-accent-foreground text-xs font-semibold rounded-full">
            NEW
          </div>
        )}
        
        {item?.discount && (
          <div className="absolute top-3 right-3 px-3 py-1 bg-success text-success-foreground text-xs font-semibold rounded-full">
            {item?.discount}% OFF
          </div>
        )}

        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
          <div className="flex items-center gap-1 bg-black/40 backdrop-blur-sm px-2 py-1 rounded-full">
            <Icon name="Star" size={14} className="text-yellow-400 fill-yellow-400" />
            <span className="text-white text-sm font-medium data-text">{item?.rating}</span>
            <span className="text-white/70 text-xs caption">({item?.reviews})</span>
          </div>
          
          {item?.spiceLevel && (
            <div className="flex items-center gap-1 bg-black/40 backdrop-blur-sm px-2 py-1 rounded-full">
              {[...Array(item?.spiceLevel)]?.map((_, i) => (
                <Icon key={i} name="Flame" size={12} className="text-orange-500" />
              ))}
            </div>
          )}
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-lg font-semibold text-foreground flex-1">
            {item?.name}
          </h3>
          {item?.isVeg !== undefined && (
            <div className={`w-5 h-5 border-2 ${item?.isVeg ? 'border-green-600' : 'border-red-600'} flex items-center justify-center flex-shrink-0 ml-2`}>
              <div className={`w-2 h-2 rounded-full ${item?.isVeg ? 'bg-green-600' : 'bg-red-600'}`} />
            </div>
          )}
        </div>

        <p className="text-sm text-muted-foreground mb-3 line-clamp-2 caption">
          {item?.description}
        </p>

        <div className="flex items-center gap-2 mb-4">
          <Icon name="Clock" size={14} className="text-muted-foreground" />
          <span className="text-xs text-muted-foreground caption">{item?.prepTime} mins</span>
          <span className="text-muted-foreground">•</span>
          <Icon name="Users" size={14} className="text-muted-foreground" />
          <span className="text-xs text-muted-foreground caption">Serves {item?.serves}</span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            {item?.originalPrice && (
              <span className="text-sm text-muted-foreground line-through data-text">
                ₹{item?.originalPrice}
              </span>
            )}
            <span className="text-xl font-bold text-primary data-text">
              ₹{item?.price}
            </span>
          </div>

          <Link to={item?.link}>
            <Button variant="default" size="sm" iconName="Plus" iconPosition="left">
              Add
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FeaturedItem;