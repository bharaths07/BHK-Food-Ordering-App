import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CustomizationPanel = ({ addOns, onAddToCart }) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedSpiceLevel, setSelectedSpiceLevel] = useState('medium');
  const [selectedAddOns, setSelectedAddOns] = useState([]);

  const spiceLevels = [
    { value: 'mild', label: 'Mild', icon: 'Flame', color: 'var(--color-success)' },
    { value: 'medium', label: 'Medium', icon: 'Flame', color: 'var(--color-warning)' },
    { value: 'hot', label: 'Hot', icon: 'Flame', color: 'var(--color-error)' },
    { value: 'extra-hot', label: 'Extra Hot', icon: 'Flame', color: 'var(--color-destructive)' }
  ];

  const handleQuantityChange = (change) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= 10) {
      setQuantity(newQuantity);
    }
  };

  const handleAddOnToggle = (addOnId) => {
    setSelectedAddOns(prev =>
      prev?.includes(addOnId)
        ? prev?.filter(id => id !== addOnId)
        : [...prev, addOnId]
    );
  };

  const calculateTotal = () => {
    const basePrice = 299;
    const addOnsTotal = selectedAddOns?.reduce((total, addOnId) => {
      const addOn = addOns?.find(a => a?.id === addOnId);
      return total + (addOn ? addOn?.price : 0);
    }, 0);
    return (basePrice + addOnsTotal) * quantity;
  };

  const handleAddToCart = () => {
    onAddToCart({
      quantity,
      spiceLevel: selectedSpiceLevel,
      addOns: selectedAddOns,
      total: calculateTotal()
    });
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6 sticky top-20">
      <h2 className="text-xl font-semibold text-foreground mb-6">Customize Your Order</h2>
      <div className="space-y-6">
        <div>
          <label className="text-sm font-medium text-foreground mb-3 block">Quantity</label>
          <div className="flex items-center gap-4">
            <button
              onClick={() => handleQuantityChange(-1)}
              disabled={quantity <= 1}
              className="w-10 h-10 rounded-lg border border-border bg-background hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center transition-colors"
              aria-label="Decrease quantity"
            >
              <Icon name="Minus" size={20} />
            </button>
            <span className="text-2xl font-bold text-foreground data-text min-w-[3rem] text-center">
              {quantity}
            </span>
            <button
              onClick={() => handleQuantityChange(1)}
              disabled={quantity >= 10}
              className="w-10 h-10 rounded-lg border border-border bg-background hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center transition-colors"
              aria-label="Increase quantity"
            >
              <Icon name="Plus" size={20} />
            </button>
          </div>
        </div>

        <div>
          <label className="text-sm font-medium text-foreground mb-3 block">Spice Level</label>
          <div className="grid grid-cols-2 gap-2">
            {spiceLevels?.map((level) => (
              <button
                key={level?.value}
                onClick={() => setSelectedSpiceLevel(level?.value)}
                className={`p-3 rounded-lg border transition-all duration-200 flex items-center justify-center gap-2 ${
                  selectedSpiceLevel === level?.value
                    ? 'border-primary bg-primary/10 text-primary' :'border-border bg-background hover:bg-muted text-foreground'
                }`}
              >
                <Icon name={level?.icon} size={16} color={selectedSpiceLevel === level?.value ? 'var(--color-primary)' : level?.color} />
                <span className="text-sm font-medium">{level?.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-sm font-medium text-foreground mb-3 block">Add-ons</label>
          <div className="space-y-2">
            {addOns?.map((addOn) => (
              <button
                key={addOn?.id}
                onClick={() => handleAddOnToggle(addOn?.id)}
                className={`w-full p-3 rounded-lg border transition-all duration-200 flex items-center justify-between ${
                  selectedAddOns?.includes(addOn?.id)
                    ? 'border-primary bg-primary/10' :'border-border bg-background hover:bg-muted'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                    selectedAddOns?.includes(addOn?.id)
                      ? 'border-primary bg-primary' :'border-border'
                  }`}>
                    {selectedAddOns?.includes(addOn?.id) && (
                      <Icon name="Check" size={14} color="white" />
                    )}
                  </div>
                  <span className="text-sm font-medium text-foreground">{addOn?.name}</span>
                </div>
                <span className="text-sm font-semibold text-primary data-text">+₹{addOn?.price}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-border">
          <div className="flex items-center justify-between mb-4">
            <span className="text-lg font-semibold text-foreground">Total Amount</span>
            <span className="text-2xl font-bold text-primary data-text">₹{calculateTotal()}</span>
          </div>
          
          <Button
            variant="default"
            size="lg"
            fullWidth
            iconName="ShoppingCart"
            iconPosition="left"
            onClick={handleAddToCart}
          >
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CustomizationPanel;