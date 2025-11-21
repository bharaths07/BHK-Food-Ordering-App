import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EmptyCart = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="w-32 h-32 rounded-full bg-muted flex items-center justify-center mb-6">
        <Icon name="ShoppingCart" size={64} className="text-muted-foreground" />
      </div>
      <h2 className="text-2xl font-semibold text-foreground mb-2">
        Your Cart is Empty
      </h2>
      <p className="text-sm text-muted-foreground text-center mb-8 max-w-md caption">
        Looks like you haven't added any delicious items to your cart yet. Explore our menu and discover amazing food!
      </p>
      <Button
        variant="default"
        size="lg"
        iconName="Utensils"
        iconPosition="left"
        onClick={() => navigate('/menu-dashboard')}
      >
        Browse Menu
      </Button>
    </div>
  );
};

export default EmptyCart;