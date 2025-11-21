import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import CartItem from './components/CartItem';
import OrderSummary from './components/OrderSummary';
import CouponSection from './components/CouponSection';
import DeliveryOptions from './components/DeliveryOptions';
import MinOrderProgress from './components/MinOrderProgress';
import QuickReorder from './components/QuickReorder';
import EmptyCart from './components/EmptyCart';
import RemoveConfirmModal from './components/RemoveConfirmModal';

const ShoppingCart = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState('slot3');
  const [removeModal, setRemoveModal] = useState({ isOpen: false, itemId: null, itemName: '' });
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const MIN_ORDER_AMOUNT = 199;
  const FREE_DELIVERY_AMOUNT = 299;
  const TAX_RATE = 0.05;
  const DELIVERY_FEE = 40;

  const mockCartItems = [
  {
    id: 1,
    name: "Hyderabadi Chicken Biryani",
    image: "https://images.unsplash.com/photo-1728745118630-fc6793f4afd8",
    imageAlt: "Aromatic Hyderabadi chicken biryani served in traditional handi with raita and salan on white plate",
    price: 299,
    quantity: 2,
    customizations: ["Extra Raita", "Medium Spicy"],
    spicyLevel: 2
  },
  {
    id: 2,
    name: "Chicken Tikka Kebab",
    image: "https://images.unsplash.com/photo-1680359870585-a26091da880e",
    imageAlt: "Grilled chicken tikka kebabs with charred edges served on skewers with mint chutney and onion rings",
    price: 249,
    quantity: 1,
    customizations: ["Extra Mint Chutney"],
    spicyLevel: 3
  },
  {
    id: 3,
    name: "Butter Chicken with Naan",
    image: "https://images.unsplash.com/photo-1727280018679-def2652a4575",
    imageAlt: "Creamy butter chicken curry in rich tomato gravy served with soft butter naan bread and garnished with cream",
    price: 279,
    quantity: 1,
    customizations: ["Extra Naan"],
    spicyLevel: 1
  }];


  const quickReorderItems = [
  {
    id: 101,
    name: "Mutton Rogan Josh",
    image: "https://images.unsplash.com/photo-1662008980990-560a2a0ee7b4",
    imageAlt: "Traditional mutton rogan josh curry with tender meat pieces in aromatic red gravy garnished with coriander",
    price: 349
  },
  {
    id: 102,
    name: "Chicken Dum Biryani",
    image: "https://images.unsplash.com/photo-1701540747631-8f449f32dbc8",
    imageAlt: "Layered chicken dum biryani with fragrant basmati rice and tender chicken pieces served with boiled egg",
    price: 289
  },
  {
    id: 103,
    name: "Paneer Tikka Roll",
    image: "https://images.unsplash.com/photo-1547104550-386a4a8594bd",
    imageAlt: "Grilled paneer tikka wrapped in soft paratha with fresh vegetables and mint chutney",
    price: 179
  },
  {
    id: 104,
    name: "Fish Fry Combo",
    image: "https://images.unsplash.com/photo-1609666237370-119b283adf56",
    imageAlt: "Crispy fried fish fillets with golden coating served with lemon wedges and tartar sauce",
    price: 319
  }];


  useEffect(() => {
    setCartItems(mockCartItems);
    const storedAuth = localStorage.getItem('isAuthenticated');
    setIsAuthenticated(storedAuth === 'true');
  }, []);

  const calculateSubtotal = () => {
    return cartItems?.reduce((total, item) => total + item?.price * item?.quantity, 0);
  };

  const calculateDiscount = () => {
    if (!appliedCoupon) return 0;
    const subtotal = calculateSubtotal();
    if (appliedCoupon?.isPercentage) {
      return subtotal * appliedCoupon?.discount / 100;
    }
    return appliedCoupon?.discount;
  };

  const calculateTax = () => {
    const subtotal = calculateSubtotal();
    const discount = calculateDiscount();
    return (subtotal - discount) * TAX_RATE;
  };

  const calculateDeliveryFee = () => {
    const subtotal = calculateSubtotal();
    return subtotal >= FREE_DELIVERY_AMOUNT ? 0 : DELIVERY_FEE;
  };

  const calculateTotal = () => {
    const subtotal = calculateSubtotal();
    const discount = calculateDiscount();
    const tax = calculateTax();
    const deliveryFee = calculateDeliveryFee();
    return subtotal - discount + tax + deliveryFee;
  };

  const handleUpdateQuantity = (itemId, newQuantity) => {
    setCartItems((prevItems) =>
    prevItems?.map((item) =>
    item?.id === itemId ? { ...item, quantity: newQuantity } : item
    )
    );
  };

  const handleRemoveItem = (itemId) => {
    const item = cartItems?.find((i) => i?.id === itemId);
    setRemoveModal({ isOpen: true, itemId, itemName: item?.name });
  };

  const confirmRemoveItem = () => {
    setCartItems((prevItems) => prevItems?.filter((item) => item?.id !== removeModal?.itemId));
    setRemoveModal({ isOpen: false, itemId: null, itemName: '' });
  };

  const handleEditCustomization = (itemId) => {
    navigate(`/food-item-details/${itemId}`);
  };

  const handleApplyCoupon = (coupon) => {
    setAppliedCoupon(coupon);
  };

  const handleAddToCart = (item) => {
    const existingItem = cartItems?.find((i) => i?.id === item?.id);
    if (existingItem) {
      handleUpdateQuantity(item?.id, existingItem?.quantity + 1);
    } else {
      setCartItems((prev) => [...prev, { ...item, quantity: 1, customizations: [] }]);
    }
  };

  const handleCheckout = () => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: '/shopping-cart' } });
      return;
    }

    const subtotal = calculateSubtotal();
    if (subtotal < MIN_ORDER_AMOUNT) {
      return;
    }

    localStorage.setItem('cartItemCount', '0');
    navigate('/menu-dashboard', { state: { orderPlaced: true } });
  };

  const subtotal = calculateSubtotal();
  const discount = calculateDiscount();
  const tax = calculateTax();
  const deliveryFee = calculateDeliveryFee();
  const total = calculateTotal();

  if (cartItems?.length === 0) {
    return (
      <>
        <Helmet>
          <title>Shopping Cart - BHK Food</title>
          <meta name="description" content="Review your cart and proceed to checkout for delicious food delivery" />
        </Helmet>
        <div className="min-h-screen bg-background">
          <Header />
          <main className="main-content">
            <div className="max-w-7xl mx-auto px-4 py-8">
              <EmptyCart />
            </div>
          </main>
        </div>
      </>);

  }

  return (
    <>
      <Helmet>
        <title>Shopping Cart ({cartItems?.length} items) - BHK Food</title>
        <meta name="description" content="Review your cart and proceed to checkout for delicious food delivery" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />

        <main className="main-content">
          <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="mb-6">
              <button
                onClick={() => navigate('/menu-dashboard')}
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors duration-200">

                <Icon name="ArrowLeft" size={16} />
                Continue Shopping
              </button>
            </div>

            <div className="mb-8">
              <h1 className="text-3xl font-bold text-foreground mb-2">Shopping Cart</h1>
              <p className="text-sm text-muted-foreground caption">
                {cartItems?.length} {cartItems?.length === 1 ? 'item' : 'items'} in your cart
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                <MinOrderProgress
                  currentAmount={subtotal}
                  minAmount={MIN_ORDER_AMOUNT}
                  freeDeliveryAmount={FREE_DELIVERY_AMOUNT} />


                <div className="space-y-4">
                  {cartItems?.map((item) =>
                  <CartItem
                    key={item?.id}
                    item={item}
                    onUpdateQuantity={handleUpdateQuantity}
                    onRemove={handleRemoveItem}
                    onEditCustomization={handleEditCustomization} />

                  )}
                </div>

                <CouponSection
                  onApplyCoupon={handleApplyCoupon}
                  appliedCoupon={appliedCoupon} />


                <DeliveryOptions
                  onSelectSlot={setSelectedSlot}
                  selectedSlot={selectedSlot} />


                <QuickReorder
                  items={quickReorderItems}
                  onAddToCart={handleAddToCart} />

              </div>

              <div className="lg:col-span-1">
                <div className="sticky top-20 space-y-6">
                  <OrderSummary
                    subtotal={subtotal}
                    tax={tax}
                    deliveryFee={deliveryFee}
                    discount={discount}
                    total={total} />


                  <Button
                    variant="default"
                    size="lg"
                    fullWidth
                    iconName="ShoppingBag"
                    iconPosition="left"
                    onClick={handleCheckout}
                    disabled={subtotal < MIN_ORDER_AMOUNT}>

                    {subtotal < MIN_ORDER_AMOUNT ?
                    `Add ₹${(MIN_ORDER_AMOUNT - subtotal)?.toFixed(2)} more` :
                    `Proceed to Checkout • ₹${total?.toFixed(2)}`}
                  </Button>

                  {!isAuthenticated &&
                  <div className="p-4 bg-warning/10 border border-warning/20 rounded-lg">
                      <div className="flex items-start gap-2">
                        <Icon name="Info" size={16} className="text-warning mt-0.5" />
                        <p className="text-xs text-warning caption">
                          Please login to proceed with checkout
                        </p>
                      </div>
                    </div>
                  }

                  <div className="p-4 bg-muted rounded-lg">
                    <div className="flex items-start gap-2 mb-3">
                      <Icon name="Shield" size={16} className="text-primary mt-0.5" />
                      <div>
                        <h4 className="text-sm font-semibold text-foreground mb-1">
                          Safe & Secure
                        </h4>
                        <p className="text-xs text-muted-foreground caption">
                          Your payment information is encrypted and secure
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <Icon name="Truck" size={16} className="text-primary mt-0.5" />
                      <div>
                        <h4 className="text-sm font-semibold text-foreground mb-1">
                          Fast Delivery
                        </h4>
                        <p className="text-xs text-muted-foreground caption">
                          Fresh food delivered hot to your doorstep
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>

        <RemoveConfirmModal
          isOpen={removeModal?.isOpen}
          onClose={() => setRemoveModal({ isOpen: false, itemId: null, itemName: '' })}
          onConfirm={confirmRemoveItem}
          itemName={removeModal?.itemName} />

      </div>
    </>);

};

export default ShoppingCart;