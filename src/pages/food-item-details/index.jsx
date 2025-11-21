import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import ImageGallery from './components/ImageGallery';
import DishInfo from './components/DishInfo';
import IngredientsSection from './components/IngredientsSection';
import NutritionInfo from './components/NutritionInfo';
import CustomizationPanel from './components/CustomizationPanel';
import ReviewsSection from './components/ReviewsSection';
import RelatedItems from './components/RelatedItems';

const FoodItemDetails = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const itemId = searchParams?.get('id') || '1';
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  const dishData = {
    id: itemId,
    name: "Hyderabadi Chicken Biryani",
    description: "Aromatic basmati rice layered with tender chicken pieces marinated in yogurt and spices, slow-cooked to perfection with saffron and fried onions. A royal delicacy from the kitchens of Hyderabad, served with raita and salan.",
    price: 299,
    originalPrice: 399,
    discount: 25,
    rating: 4.8,
    reviewCount: 1247,
    prepTime: 35,
    spiceLevel: 3,
    badge: "Chef\'s Special",
    dietaryBadges: [
    { icon: "Award", label: "Best Seller" },
    { icon: "Flame", label: "Spicy" }],

    images: [
    {
      url: "https://images.unsplash.com/photo-1680928592636-24ac85972137",
      alt: "Steaming hot Hyderabadi chicken biryani served in traditional copper pot with golden saffron rice and tender chicken pieces garnished with fried onions and fresh coriander"
    },
    {
      url: "https://images.unsplash.com/photo-1666911477955-9802dcfe4b74",
      alt: "Close-up view of aromatic basmati rice grains mixed with succulent chicken pieces showing rich spices and herbs in traditional biryani preparation"
    },
    {
      url: "https://images.unsplash.com/photo-1717946890456-19c4ef691684",
      alt: "Top view of complete biryani meal with raita in white bowl, green chutney, and sliced onions arranged on wooden table"
    },
    {
      url: "https://images.unsplash.com/photo-1631515242048-d9d81b5f76b0",
      alt: "Traditional serving of chicken biryani with marinated chicken drumstick visible among fragrant yellow rice with whole spices"
    }]

  };

  const ingredients = [
  "Basmati Rice",
  "Chicken (500g)",
  "Yogurt",
  "Onions",
  "Tomatoes",
  "Ginger-Garlic Paste",
  "Green Chilies",
  "Mint Leaves",
  "Coriander Leaves",
  "Saffron",
  "Ghee",
  "Biryani Masala",
  "Whole Spices (Bay Leaf, Cinnamon, Cardamom, Cloves)",
  "Lemon Juice",
  "Salt"];


  const nutrition = {
    calories: "650 kcal",
    protein: "35g",
    carbs: "78g",
    fat: "22g"
  };

  const addOns = [
  { id: 1, name: "Extra Raita", price: 30 },
  { id: 2, name: "Chicken 65 (4 pcs)", price: 120 },
  { id: 3, name: "Gulab Jamun (2 pcs)", price: 60 },
  { id: 4, name: "Extra Salan", price: 40 },
  { id: 5, name: "Papad (2 pcs)", price: 20 }];


  const reviews = [
  {
    id: 1,
    userName: "Rajesh Kumar",
    userAvatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1ee047f3e-1763293623246.png",
    userAvatarAlt: "Professional headshot of Indian man with short black hair wearing blue shirt smiling at camera",
    rating: 5,
    date: "2025-11-15",
    comment: "Absolutely authentic Hyderabadi biryani! The rice was perfectly cooked, chicken was tender and juicy. The aroma was amazing. Best biryani I've had in a long time. Highly recommended!",
    helpful: 24,
    images: [
    {
      url: "https://images.unsplash.com/photo-1680928592636-24ac85972137",
      alt: "Customer photo showing freshly delivered biryani with visible steam and garnished with fried onions"
    }]

  },
  {
    id: 2,
    userName: "Priya Sharma",
    userAvatar: "https://img.rocket.new/generatedImages/rocket_gen_img_111e29bbe-1763294966477.png",
    userAvatarAlt: "Professional headshot of Indian woman with long black hair wearing traditional red saree smiling warmly",
    rating: 4,
    date: "2025-11-12",
    comment: "Very good taste and generous portion size. The spice level was perfect for me. Only suggestion would be to add more saffron for that authentic touch. Overall, great value for money!",
    helpful: 18
  },
  {
    id: 3,
    userName: "Mohammed Ali",
    userAvatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1e0b28c40-1763292603761.png",
    userAvatarAlt: "Professional headshot of middle-aged man with grey beard wearing white kurta with friendly expression",
    rating: 5,
    date: "2025-11-10",
    comment: "Being from Hyderabad, I'm very particular about biryani. This exceeded my expectations! The dum cooking technique was spot on. Chicken was well-marinated and the rice had perfect separation.",
    helpful: 31,
    images: [
    {
      url: "https://images.unsplash.com/photo-1507652102148-9130c63d5bf4",
      alt: "Close-up customer photo showing individual rice grains and chicken pieces with visible spices and herbs"
    },
    {
      url: "https://images.unsplash.com/photo-1717946890456-19c4ef691684",
      alt: "Customer photo of complete meal setup with biryani, raita, and accompaniments on dining table"
    }]

  },
  {
    id: 4,
    userName: "Sneha Reddy",
    userAvatar: "https://img.rocket.new/generatedImages/rocket_gen_img_150f6571f-1763295390409.png",
    userAvatarAlt: "Professional headshot of young Indian woman with shoulder-length hair wearing yellow top with bright smile",
    rating: 5,
    date: "2025-11-08",
    comment: "Ordered for a family gathering and everyone loved it! The packaging was excellent, kept the biryani hot. The raita complemented perfectly. Will definitely order again!",
    helpful: 15
  },
  {
    id: 5,
    userName: "Arjun Patel",
    userAvatar: "https://img.rocket.new/generatedImages/rocket_gen_img_102ac5f98-1763293351071.png",
    userAvatarAlt: "Professional headshot of Indian man with glasses wearing formal black shirt with confident expression",
    rating: 4,
    date: "2025-11-05",
    comment: "Good biryani with authentic flavors. The portion was filling. Delivery was quick. Would have given 5 stars if the chicken pieces were slightly bigger. Still, highly recommended!",
    helpful: 12
  }];


  const relatedItems = [
  {
    id: 2,
    name: "Mutton Biryani",
    image: "https://images.unsplash.com/photo-1680928592636-24ac85972137",
    imageAlt: "Aromatic mutton biryani with tender meat pieces mixed with fragrant basmati rice garnished with fried onions and fresh herbs",
    rating: 4.7,
    prepTime: 45,
    price: 349,
    badge: "Popular"
  },
  {
    id: 3,
    name: "Chicken Kebab Platter",
    image: "https://images.unsplash.com/photo-1720440409072-32f92719be0c",
    imageAlt: "Assorted chicken kebabs including seekh kebab and tikka pieces served on wooden platter with mint chutney and onion rings",
    rating: 4.6,
    prepTime: 25,
    price: 279
  },
  {
    id: 4,
    name: "Butter Chicken with Naan",
    image: "https://images.unsplash.com/photo-1671507136750-05ebd0f97843",
    imageAlt: "Creamy butter chicken curry in rich tomato gravy served with freshly baked garlic naan bread on traditional copper plate",
    rating: 4.8,
    prepTime: 30,
    price: 259,
    badge: "Trending"
  }];


  useEffect(() => {
    window.scrollTo(0, 0);
  }, [itemId]);

  const handleAddToCart = (customization) => {
    const currentCart = JSON.parse(localStorage.getItem('cart') || '[]');
    const cartItem = {
      id: dishData?.id,
      name: dishData?.name,
      image: dishData?.images?.[0]?.url,
      imageAlt: dishData?.images?.[0]?.alt,
      basePrice: dishData?.price,
      ...customization,
      addedAt: new Date()?.toISOString()
    };

    currentCart?.push(cartItem);
    localStorage.setItem('cart', JSON.stringify(currentCart));

    const currentCount = parseInt(localStorage.getItem('cartItemCount') || '0');
    localStorage.setItem('cartItemCount', (currentCount + customization?.quantity)?.toString());

    setShowSuccessMessage(true);
    setTimeout(() => setShowSuccessMessage(false), 3000);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="main-content">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6">

            <Icon name="ArrowLeft" size={20} />
            <span className="font-medium">Back to Menu</span>
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <ImageGallery images={dishData?.images} dishName={dishData?.name} />
              
              <DishInfo dish={dishData} />
              
              <IngredientsSection ingredients={ingredients} />
              
              <NutritionInfo nutrition={nutrition} />
              
              <ReviewsSection
                reviews={reviews}
                averageRating={dishData?.rating}
                totalReviews={dishData?.reviewCount} />

            </div>

            <div className="lg:col-span-1">
              <CustomizationPanel addOns={addOns} onAddToCart={handleAddToCart} />
            </div>
          </div>

          <div className="mt-12">
            <RelatedItems items={relatedItems} />
          </div>
        </div>
      </main>
      {showSuccessMessage &&
      <div className="fixed bottom-8 right-8 bg-success text-white px-6 py-4 rounded-lg shadow-lg flex items-center gap-3 animate-slideUp z-50">
          <Icon name="CheckCircle" size={24} color="white" />
          <div>
            <p className="font-semibold">Added to Cart!</p>
            <p className="text-sm opacity-90">Item successfully added to your cart</p>
          </div>
        </div>
      }
    </div>);

};

export default FoodItemDetails;