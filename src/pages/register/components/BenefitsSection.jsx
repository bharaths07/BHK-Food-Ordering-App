import React from 'react';
import Icon from '../../../components/AppIcon';

const BenefitsSection = () => {
  const benefits = [
    {
      icon: 'Percent',
      title: 'Exclusive Offers',
      description: 'Get access to member-only discounts and seasonal promotions on premium non-veg dishes'
    },
    {
      icon: 'Clock',
      title: 'Quick Reordering',
      description: 'Save your favorite meals and reorder with just one click for faster checkout'
    },
    {
      icon: 'MapPin',
      title: 'Multiple Addresses',
      description: 'Save home, office, and other locations for seamless delivery anywhere'
    },
    {
      icon: 'Bell',
      title: 'Order Tracking',
      description: 'Real-time updates from kitchen to doorstep with live delivery tracking'
    },
    {
      icon: 'Star',
      title: 'Loyalty Rewards',
      description: 'Earn points on every order and redeem for free meals and special treats'
    },
    {
      icon: 'Heart',
      title: 'Personalized Menu',
      description: 'Get customized recommendations based on your taste preferences and order history'
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Join BHK Food Family</h2>
        <p className="text-muted-foreground">
          Create your account and unlock a world of authentic desi flavors with premium non-vegetarian cuisine
        </p>
      </div>
      <div className="grid gap-4">
        {benefits?.map((benefit, index) => (
          <div
            key={index}
            className="flex gap-4 p-4 rounded-lg bg-card border border-border hover:border-primary/30 transition-all duration-200"
          >
            <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
              <Icon name={benefit?.icon} size={24} color="var(--color-primary)" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-semibold text-foreground mb-1">{benefit?.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed caption">
                {benefit?.description}
              </p>
            </div>
          </div>
        ))}
      </div>
      <div className="p-4 rounded-lg bg-accent/10 border border-accent/20">
        <div className="flex items-start gap-3">
          <Icon name="Gift" size={20} color="var(--color-accent)" className="flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-1">Welcome Bonus</h3>
            <p className="text-xs text-muted-foreground caption">
              Get ₹100 off on your first order above ₹500. Valid for 7 days after registration!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BenefitsSection;