import React from 'react';
import Icon from '../../../components/AppIcon';

const MinOrderProgress = ({ currentAmount, minAmount, freeDeliveryAmount }) => {
  const minOrderProgress = Math.min((currentAmount / minAmount) * 100, 100);
  const freeDeliveryProgress = Math.min((currentAmount / freeDeliveryAmount) * 100, 100);
  const remainingForMinOrder = Math.max(minAmount - currentAmount, 0);
  const remainingForFreeDelivery = Math.max(freeDeliveryAmount - currentAmount, 0);

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="space-y-6">
        {remainingForMinOrder > 0 && (
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Icon name="ShoppingBag" size={16} className="text-warning" />
                <span className="text-sm font-medium text-foreground">
                  Minimum Order
                </span>
              </div>
              <span className="text-xs text-muted-foreground caption">
                ₹{currentAmount?.toFixed(2)} / ₹{minAmount?.toFixed(2)}
              </span>
            </div>
            <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-warning transition-all duration-300"
                style={{ width: `${minOrderProgress}%` }}
              />
            </div>
            <p className="text-xs text-muted-foreground mt-2 caption">
              Add items worth ₹{remainingForMinOrder?.toFixed(2)} more to place order
            </p>
          </div>
        )}

        {remainingForMinOrder === 0 && remainingForFreeDelivery > 0 && (
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Icon name="Truck" size={16} className="text-primary" />
                <span className="text-sm font-medium text-foreground">
                  Free Delivery
                </span>
              </div>
              <span className="text-xs text-muted-foreground caption">
                ₹{currentAmount?.toFixed(2)} / ₹{freeDeliveryAmount?.toFixed(2)}
              </span>
            </div>
            <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-primary transition-all duration-300"
                style={{ width: `${freeDeliveryProgress}%` }}
              />
            </div>
            <p className="text-xs text-muted-foreground mt-2 caption">
              Add items worth ₹{remainingForFreeDelivery?.toFixed(2)} more for free delivery
            </p>
          </div>
        )}

        {remainingForMinOrder === 0 && remainingForFreeDelivery === 0 && (
          <div className="p-3 bg-success/10 border border-success/20 rounded-lg">
            <div className="flex items-center gap-2">
              <Icon name="CheckCircle2" size={16} className="text-success" />
              <p className="text-sm text-success font-medium">
                Congratulations! You've unlocked free delivery
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MinOrderProgress;