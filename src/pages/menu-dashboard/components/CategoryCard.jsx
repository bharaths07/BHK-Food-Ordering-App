import React from 'react';
import { Link } from 'react-router-dom';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const CategoryCard = ({ category }) => {
  return (
    <Link
      to={category?.link}
      className="group block bg-card rounded-xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10"
    >
      <div className="relative h-48 overflow-hidden">
        <Image
          src={category?.image}
          alt={category?.imageAlt}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        
        {category?.badge && (
          <div className="absolute top-3 right-3 px-3 py-1 bg-primary text-primary-foreground text-xs font-semibold rounded-full">
            {category?.badge}
          </div>
        )}
        
        <div className="absolute bottom-3 left-3 right-3">
          <div className="flex items-center gap-2 text-white/90 text-sm mb-1">
            <Icon name="Utensils" size={14} />
            <span className="caption">{category?.itemCount} Items</span>
          </div>
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
          {category?.name}
        </h3>
        <p className="text-sm text-muted-foreground mb-3 line-clamp-2 caption">
          {category?.description}
        </p>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <span className="text-xs text-muted-foreground caption">Starting from</span>
            <span className="text-base font-semibold text-primary data-text">
              ₹{category?.startingPrice}
            </span>
          </div>
          
          <div className="flex items-center gap-1 text-primary group-hover:gap-2 transition-all">
            <span className="text-sm font-medium">Explore</span>
            <Icon name="ArrowRight" size={16} />
          </div>
        </div>

        {category?.spiceLevel && (
          <div className="mt-3 pt-3 border-t border-border flex items-center gap-2">
            <Icon name="Flame" size={14} className="text-orange-500" />
            <span className="text-xs text-muted-foreground caption">
              Spice Level: {category?.spiceLevel}
            </span>
          </div>
        )}
      </div>
    </Link>
  );
};

export default CategoryCard;