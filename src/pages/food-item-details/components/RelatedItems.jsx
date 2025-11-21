import React from 'react';
import { Link } from 'react-router-dom';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RelatedItems = ({ items }) => {
  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <h2 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
        <Icon name="Sparkles" size={24} color="var(--color-primary)" />
        You May Also Like
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items?.map((item) => (
          <Link
            key={item?.id}
            to={`/food-item-details?id=${item?.id}`}
            className="group bg-background border border-border rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 no-underline"
          >
            <div className="relative overflow-hidden" style={{ height: '180px' }}>
              <Image
                src={item?.image}
                alt={item?.imageAlt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              {item?.badge && (
                <span className="absolute top-3 left-3 px-2 py-1 bg-accent text-white rounded-lg text-xs font-medium caption">
                  {item?.badge}
                </span>
              )}
            </div>

            <div className="p-4">
              <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                {item?.name}
              </h3>
              
              <div className="flex items-center gap-2 mb-3">
                <div className="flex items-center gap-1">
                  <Icon name="Star" size={14} color="var(--color-warning)" />
                  <span className="text-sm font-medium text-foreground data-text">{item?.rating}</span>
                </div>
                <span className="text-xs text-muted-foreground caption">•</span>
                <span className="text-xs text-muted-foreground caption">{item?.prepTime} mins</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-lg font-bold text-primary data-text">₹{item?.price}</span>
                <Button variant="outline" size="sm" iconName="Plus">
                  Add
                </Button>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default RelatedItems;