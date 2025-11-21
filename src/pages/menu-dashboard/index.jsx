import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import PromoBanner from './components/PromoBanner';
import SearchBar from './components/SearchBar';
import FilterSection from './components/FilterSection';
import CategoryCard from './components/CategoryCard';
import FeaturedItem from './components/FeaturedItem';
import Icon from '../../components/AppIcon';

const MenuDashboard = () => {
  const [activeFilters, setActiveFilters] = useState({});
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  const categories = [
  {
    id: 1,
    name: "South Indian Non-Veg Specials",
    description: "Authentic Karnataka-style non-vegetarian delicacies prepared with traditional spices and cooking methods",
    image: "https://images.unsplash.com/photo-1724258570436-9aed2eddd203",
    imageAlt: "Traditional South Indian non-vegetarian thali with chicken curry, fish fry and rice served on banana leaf",
    itemCount: 18,
    startingPrice: 189,
    link: "/food-category?category=south-indian-nonveg",
    badge: "Popular",
    spiceLevel: "Medium to Hot"
  },
  {
    id: 2,
    name: "Ragi Ball Meals",
    description: "Nutritious ragi ball served with spicy chicken or mutton curry - a Karnataka specialty",
    image: "https://images.unsplash.com/photo-1704728233642-7a03de4e1e19",
    imageAlt: "Traditional ragi ball meal with spicy chicken curry, sambar and chutney on banana leaf",
    itemCount: 8,
    startingPrice: 199,
    link: "/food-category?category=ragi-meals",
    badge: "Healthy",
    spiceLevel: "Hot"
  },
  {
    id: 3,
    name: "Chicken Items",
    description: "Wide variety of chicken preparations from tandoori to curries, grilled to fried specialties",
    image: "https://images.unsplash.com/photo-1650977599122-d20a4b52718f",
    imageAlt: "Assorted chicken dishes including tandoori chicken, butter chicken and grilled chicken pieces on wooden platter",
    itemCount: 24,
    startingPrice: 179,
    link: "/food-category?category=chicken",
    spiceLevel: "Mild to Hot"
  },
  {
    id: 4,
    name: "Biryani Varieties",
    description: "Aromatic biryanis from Hyderabadi to Kolkata style, each with unique flavors and preparation",
    image: "https://images.unsplash.com/photo-1701579231305-d84d8af9a3fd",
    imageAlt: "Steaming hot chicken biryani in traditional copper pot with raita, boiled eggs and fried onions",
    itemCount: 12,
    startingPrice: 249,
    link: "/food-category?category=biryani",
    badge: "Bestseller",
    spiceLevel: "Medium"
  },
  {
    id: 5,
    name: "Kebabs & Starters",
    description: "Succulent kebabs and appetizers perfect for sharing - from seekh to tikka varieties",
    image: "https://images.unsplash.com/photo-1626431073203-b871834039c3",
    imageAlt: "Grilled chicken and mutton kebabs on wooden skewers with mint chutney and onion rings",
    itemCount: 16,
    startingPrice: 159,
    link: "/food-category?category=kebabs",
    spiceLevel: "Medium to Hot"
  },
  {
    id: 6,
    name: "Rolls & Rice Bowls",
    description: "Quick bites and filling meals - wraps, rolls and rice bowls with your choice of protein",
    image: "https://images.unsplash.com/photo-1591064141234-8184aae3e77b",
    imageAlt: "Chicken tikka roll wrapped in soft paratha with fresh vegetables and sauces",
    itemCount: 14,
    startingPrice: 149,
    link: "/food-category?category=rolls-bowls",
    spiceLevel: "Mild to Medium"
  },
  {
    id: 7,
    name: "Combo Meals",
    description: "Value-packed combo meals with main course, sides and beverages at special prices",
    image: "https://images.unsplash.com/photo-1652021979353-2288f1835b65",
    imageAlt: "Complete combo meal with biryani, kebabs, naan bread, raita and dessert on wooden table",
    itemCount: 10,
    startingPrice: 299,
    link: "/food-category?category=combos",
    badge: "Best Value",
    spiceLevel: "Customizable"
  }];


  const featuredItems = [
  {
    id: 1,
    name: "Hyderabadi Chicken Dum Biryani",
    description: "Authentic Hyderabadi style biryani with tender chicken pieces, fragrant basmati rice and aromatic spices cooked in dum style",
    image: "https://images.unsplash.com/photo-1701579231305-d84d8af9a3fd",
    imageAlt: "Hyderabadi chicken dum biryani in traditional copper pot with raita, boiled egg and fried onions garnish",
    price: 299,
    originalPrice: 349,
    rating: 4.8,
    reviews: 1247,
    prepTime: 35,
    serves: 1,
    spiceLevel: 2,
    isVeg: false,
    isNew: false,
    discount: 14,
    link: "/food-item-details/1"
  },
  {
    id: 2,
    name: "Ragi Ball with Spicy Chicken Curry",
    description: "Traditional Karnataka specialty - nutritious ragi balls served with authentic spicy chicken curry and sides",
    image: "https://images.unsplash.com/photo-1704728233642-7a03de4e1e19",
    imageAlt: "Ragi ball meal with spicy chicken curry, sambar and chutney served on banana leaf",
    price: 199,
    rating: 4.7,
    reviews: 892,
    prepTime: 25,
    serves: 1,
    spiceLevel: 3,
    isVeg: false,
    isNew: true,
    link: "/food-item-details/2"
  },
  {
    id: 3,
    name: "Mutton Seekh Kebab Platter",
    description: "Juicy mutton seekh kebabs grilled to perfection, served with mint chutney, onion rings and lemon wedges",
    image: "https://images.unsplash.com/photo-1720440408650-78a877ec1eb2",
    imageAlt: "Mutton seekh kebabs on metal skewers with mint chutney and onion rings on black slate plate",
    price: 349,
    rating: 4.9,
    reviews: 1563,
    prepTime: 30,
    serves: 2,
    spiceLevel: 3,
    isVeg: false,
    isNew: false,
    link: "/food-item-details/3"
  },
  {
    id: 4,
    name: "Butter Chicken with Naan",
    description: "Creamy butter chicken curry with tender chicken pieces in rich tomato gravy, served with butter naan",
    image: "https://images.unsplash.com/photo-1671507136750-05ebd0f97843",
    imageAlt: "Butter chicken curry in copper bowl with butter naan bread and garnished with cream and coriander",
    price: 279,
    originalPrice: 319,
    rating: 4.6,
    reviews: 2104,
    prepTime: 28,
    serves: 1,
    spiceLevel: 1,
    isVeg: false,
    discount: 13,
    link: "/food-item-details/4"
  },
  {
    id: 5,
    name: "Chicken Tikka Roll",
    description: "Grilled chicken tikka wrapped in soft paratha with fresh vegetables, sauces and tangy pickles",
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f",
    imageAlt: "Chicken tikka roll wrapped in paratha with vegetables and mint sauce on wooden board",
    price: 179,
    rating: 4.5,
    reviews: 1876,
    prepTime: 15,
    serves: 1,
    spiceLevel: 2,
    isVeg: false,
    isNew: false,
    link: "/food-item-details/5"
  },
  {
    id: 6,
    name: "Family Combo - Biryani Special",
    description: "Complete family meal with 2 chicken biryanis, 4 kebabs, raita, salad and 2 desserts at special price",
    image: "https://images.unsplash.com/photo-1631515242808-497c3fbd3972",
    imageAlt: "Family combo meal spread with biryani, kebabs, raita, salad and desserts on wooden table",
    price: 799,
    originalPrice: 999,
    rating: 4.8,
    reviews: 743,
    prepTime: 40,
    serves: 4,
    spiceLevel: 2,
    isVeg: false,
    discount: 20,
    link: "/food-item-details/6"
  }];


  const handleFilterChange = (filters) => {
    setActiveFilters(filters);
    console.log('Applied filters:', filters);
  };

  if (isLoading) {
    return (
      <>
        <Header />
        <div className="main-content min-h-screen bg-background flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-muted-foreground caption">Loading delicious menu...</p>
          </div>
        </div>
      </>);

  }

  return (
    <>
      <Helmet>
        <title>Menu Dashboard - BHK Food Ordering</title>
        <meta name="description" content="Explore our premium non-vegetarian menu featuring authentic Karnataka cuisine, biryanis, kebabs, and international dishes. Fresh, affordable, and delicious food delivered to your doorstep." />
      </Helmet>
      <Header />
      <div className="main-content bg-background">
        <div className="container mx-auto px-4 py-6 md:py-8 lg:py-10">
          {/* Hero Banner Section */}
          <section className="mb-8 md:mb-10 lg:mb-12">
            <PromoBanner />
          </section>

          {/* Search Section */}
          <section className="mb-6 md:mb-8">
            <SearchBar />
          </section>

          {/* Filter Section */}
          <section className="mb-8 md:mb-10">
            <FilterSection onFilterChange={handleFilterChange} />
          </section>

          {/* Categories Section */}
          <section className="mb-12 md:mb-16">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                  Browse by Category
                </h2>
                <p className="text-muted-foreground caption">
                  Discover our diverse range of authentic non-vegetarian dishes
                </p>
              </div>
              <Icon name="Grid" size={28} className="text-primary hidden md:block" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
              {categories?.map((category) =>
              <CategoryCard key={category?.id} category={category} />
              )}
            </div>
          </section>

          {/* Featured Items Section */}
          <section className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                  Featured Dishes
                </h2>
                <p className="text-muted-foreground caption">
                  Chef's recommendations and customer favorites
                </p>
              </div>
              <Icon name="Star" size={28} className="text-primary hidden md:block" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {featuredItems?.map((item) =>
              <FeaturedItem key={item?.id} item={item} />
              )}
            </div>
          </section>

          {/* Stats Section */}
          <section className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl p-6 md:p-8 lg:p-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
              <div className="text-center">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Icon name="Utensils" size={24} className="text-primary" />
                </div>
                <p className="text-2xl md:text-3xl font-bold text-foreground mb-1 data-text">100+</p>
                <p className="text-sm text-muted-foreground caption">Menu Items</p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-success/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Icon name="Users" size={24} className="text-success" />
                </div>
                <p className="text-2xl md:text-3xl font-bold text-foreground mb-1 data-text">50K+</p>
                <p className="text-sm text-muted-foreground caption">Happy Customers</p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-warning/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Icon name="Star" size={24} className="text-warning" />
                </div>
                <p className="text-2xl md:text-3xl font-bold text-foreground mb-1 data-text">4.8</p>
                <p className="text-sm text-muted-foreground caption">Average Rating</p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Icon name="Clock" size={24} className="text-accent" />
                </div>
                <p className="text-2xl md:text-3xl font-bold text-foreground mb-1 data-text">30 min</p>
                <p className="text-sm text-muted-foreground caption">Avg Delivery</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>);

};

export default MenuDashboard;