import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

const CouponSection = ({ onApplyCoupon, appliedCoupon }) => {
  const [couponCode, setCouponCode] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  const [error, setError] = useState('');

  const availableCoupons = [
    {
      code: 'FIRST50',
      description: 'Flat ₹50 off on first order',
      minOrder: 299,
      discount: 50
    },
    {
      code: 'BIRYANI20',
      description: '20% off on biryani items',
      minOrder: 399,
      discount: 20,
      isPercentage: true
    },
    {
      code: 'WEEKEND100',
      description: 'Weekend special - ₹100 off',
      minOrder: 599,
      discount: 100
    }
  ];

  const handleApply = () => {
    if (!couponCode?.trim()) {
      setError('Please enter a coupon code');
      return;
    }

    const coupon = availableCoupons?.find(
      c => c?.code?.toLowerCase() === couponCode?.toLowerCase()
    );

    if (!coupon) {
      setError('Invalid coupon code');
      return;
    }

    setError('');
    onApplyCoupon(coupon);
    setCouponCode('');
  };

  const handleRemoveCoupon = () => {
    onApplyCoupon(null);
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between text-left"
      >
        <div className="flex items-center gap-2">
          <Icon name="Tag" size={20} className="text-primary" />
          <span className="text-base font-semibold text-foreground">
            Apply Coupon
          </span>
        </div>
        <Icon
          name={isExpanded ? 'ChevronUp' : 'ChevronDown'}
          size={20}
          className="text-muted-foreground"
        />
      </button>
      {isExpanded && (
        <div className="mt-4 space-y-4">
          {appliedCoupon ? (
            <div className="p-4 bg-success/10 border border-success/20 rounded-lg">
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <Icon name="CheckCircle2" size={16} className="text-success" />
                    <span className="text-sm font-semibold text-success">
                      {appliedCoupon?.code}
                    </span>
                  </div>
                  <p className="text-xs text-success caption">
                    {appliedCoupon?.description}
                  </p>
                  <p className="text-xs text-success font-medium mt-1 data-text">
                    You saved ₹{appliedCoupon?.discount}
                    {appliedCoupon?.isPercentage ? '%' : ''}!
                  </p>
                </div>
                <button
                  onClick={handleRemoveCoupon}
                  className="p-1 rounded text-success hover:bg-success/20 transition-colors duration-200"
                  aria-label="Remove coupon"
                >
                  <Icon name="X" size={16} />
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="flex gap-2">
                <div className="flex-1">
                  <Input
                    type="text"
                    placeholder="Enter coupon code"
                    value={couponCode}
                    onChange={(e) => {
                      setCouponCode(e?.target?.value?.toUpperCase());
                      setError('');
                    }}
                    error={error}
                  />
                </div>
                <Button
                  variant="default"
                  onClick={handleApply}
                  iconName="Check"
                  iconPosition="left"
                  className="flex-shrink-0"
                >
                  Apply
                </Button>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold text-muted-foreground caption">
                  AVAILABLE COUPONS
                </p>
                {availableCoupons?.map((coupon, index) => (
                  <div
                    key={index}
                    className="p-3 border border-border rounded-lg hover:border-primary/50 transition-colors duration-200 cursor-pointer"
                    onClick={() => {
                      setCouponCode(coupon?.code);
                      setError('');
                    }}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="px-2 py-1 bg-primary/10 text-primary text-xs font-semibold rounded data-text">
                            {coupon?.code}
                          </span>
                        </div>
                        <p className="text-xs text-foreground mb-1">
                          {coupon?.description}
                        </p>
                        <p className="text-xs text-muted-foreground caption">
                          Min order: ₹{coupon?.minOrder}
                        </p>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={(e) => {
                          e?.stopPropagation();
                          setCouponCode(coupon?.code);
                          handleApply();
                        }}
                      >
                        Apply
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default CouponSection;