import React from 'react';
import Icon from '../../../components/AppIcon';

const OrderSummary = ({ subtotal, tax, deliveryFee, discount, total }) => {
  const summaryItems = [
    { label: 'Subtotal', value: subtotal, icon: 'Receipt' },
    { label: 'Tax (5%)', value: tax, icon: 'FileText' },
    { label: 'Delivery Fee', value: deliveryFee, icon: 'Truck', waived: deliveryFee === 0 },
    ...(discount > 0 ? [{ label: 'Discount', value: -discount, icon: 'Tag', isDiscount: true }] : [])
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <h2 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
        <Icon name="Calculator" size={20} />
        Order Summary
      </h2>
      <div className="space-y-4 mb-6">
        {summaryItems?.map((item, index) => (
          <div key={index} className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Icon name={item?.icon} size={16} />
              <span>{item?.label}</span>
              {item?.waived && (
                <span className="text-xs text-success caption">(Free)</span>
              )}
            </div>
            <span
              className={`text-sm font-medium data-text ${
                item?.isDiscount ? 'text-success' : 'text-foreground'
              }`}
            >
              {item?.value >= 0 ? '₹' : '-₹'}
              {Math.abs(item?.value)?.toFixed(2)}
            </span>
          </div>
        ))}
      </div>
      <div className="pt-4 border-t border-border">
        <div className="flex items-center justify-between mb-2">
          <span className="text-base font-semibold text-foreground">Total Amount</span>
          <span className="text-2xl font-bold text-primary data-text">
            ₹{total?.toFixed(2)}
          </span>
        </div>
        <p className="text-xs text-muted-foreground caption">
          Inclusive of all taxes
        </p>
      </div>
      {deliveryFee === 0 && (
        <div className="mt-4 p-3 bg-success/10 border border-success/20 rounded-lg">
          <div className="flex items-start gap-2">
            <Icon name="CheckCircle2" size={16} className="text-success mt-0.5" />
            <p className="text-xs text-success caption">
              You've qualified for free delivery! Orders above ₹299 get free delivery.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderSummary;