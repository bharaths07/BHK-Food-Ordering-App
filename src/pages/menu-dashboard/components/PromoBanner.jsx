import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const PromoBanner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const banners = [
  {
    id: 1,
    title: "Authentic Karnataka Ragi Ball Meals",
    subtitle: "Traditional taste meets modern convenience",
    description: "Experience the authentic flavors of Karnataka with our signature Ragi Ball meals served with spicy chicken curry",
    image: "https://images.unsplash.com/photo-1728413257806-353b5c1ab35d",
    imageAlt: "Traditional Karnataka Ragi Ball meal served on banana leaf with spicy chicken curry and side dishes in rustic clay bowls",
    ctaText: "Order Now",
    ctaLink: "/food-category?category=ragi-meals",
    bgGradient: "from-red-900/90 to-orange-900/90"
  },
  {
    id: 2,
    title: "Premium Biryani Collection",
    subtitle: "Aromatic rice dishes crafted to perfection",
    description: "Indulge in our signature biryanis - from classic Hyderabadi to special Kolkata style, each prepared with premium ingredients",
    image: "https://images.unsplash.com/photo-1666911477955-9802dcfe4b74",
    imageAlt: "Steaming hot chicken biryani in traditional copper pot garnished with fried onions, fresh mint leaves and boiled eggs on dark wooden table",
    ctaText: "Explore Menu",
    ctaLink: "/food-category?category=biryani",
    bgGradient: "from-amber-900/90 to-red-900/90"
  },
  {
    id: 3,
    title: "Sizzling Kebabs & Starters",
    subtitle: "Grilled to perfection, served with love",
    description: "Discover our range of succulent kebabs and appetizers - perfect for sharing or enjoying solo",
    image: "https://images.unsplash.com/photo-1689202722385-28217ee2c5b2",
    imageAlt: "Assorted grilled chicken kebabs on wooden skewers arranged on black slate plate with fresh mint chutney and lemon wedges",
    ctaText: "View Starters",
    ctaLink: "/food-category?category=kebabs",
    bgGradient: "from-orange-900/90 to-red-900/90"
  },
  {
    id: 4,
    title: "Combo Meals - Best Value",
    subtitle: "Complete meals at unbeatable prices",
    description: "Get more for less with our specially curated combo meals featuring your favorite dishes",
    image: "https://images.unsplash.com/photo-1719995118613-32b6dfbfbf19",
    imageAlt: "Complete combo meal spread showing chicken biryani, kebabs, naan bread and dessert arranged on wooden table with colorful garnishes",
    ctaText: "See Combos",
    ctaLink: "/food-category?category=combos",
    bgGradient: "from-red-900/90 to-pink-900/90"
  }];


  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners?.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, banners?.length]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % banners?.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + banners?.length) % banners?.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  return (
    <div className="relative w-full h-[400px] md:h-[500px] lg:h-[600px] overflow-hidden rounded-2xl bg-muted">
      {/* Slides */}
      <div className="relative w-full h-full">
        {banners?.map((banner, index) =>
        <div
          key={banner?.id}
          className={`absolute inset-0 transition-opacity duration-700 ${
          index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'}`
          }>

            <Image
            src={banner?.image}
            alt={banner?.imageAlt}
            className="w-full h-full object-cover" />

            <div className={`absolute inset-0 bg-gradient-to-r ${banner?.bgGradient}`} />
            
            <div className="absolute inset-0 flex items-center">
              <div className="container mx-auto px-4 md:px-6 lg:px-8">
                <div className="max-w-2xl text-white">
                  <div className="mb-3 md:mb-4">
                    <span className="inline-block px-4 py-1.5 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium">
                      {banner?.subtitle}
                    </span>
                  </div>
                  <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 md:mb-6 leading-tight">
                    {banner?.title}
                  </h1>
                  <p className="text-base md:text-lg lg:text-xl mb-6 md:mb-8 text-white/90 leading-relaxed">
                    {banner?.description}
                  </p>
                  <Link to={banner?.ctaLink}>
                    <Button
                    variant="default"
                    size="lg"
                    iconName="ArrowRight"
                    iconPosition="right"
                    className="bg-white text-primary hover:bg-white/90">

                      {banner?.ctaText}
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 flex items-center justify-center bg-white/20 backdrop-blur-sm hover:bg-white/30 rounded-full transition-all duration-200"
        aria-label="Previous slide">

        <Icon name="ChevronLeft" size={24} color="white" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 flex items-center justify-center bg-white/20 backdrop-blur-sm hover:bg-white/30 rounded-full transition-all duration-200"
        aria-label="Next slide">

        <Icon name="ChevronRight" size={24} color="white" />
      </button>
      {/* Dots Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {banners?.map((_, index) =>
        <button
          key={index}
          onClick={() => goToSlide(index)}
          className={`w-2 h-2 rounded-full transition-all duration-300 ${
          index === currentSlide ?
          'bg-white w-8' : 'bg-white/50 hover:bg-white/75'}`
          }
          aria-label={`Go to slide ${index + 1}`} />

        )}
      </div>
    </div>);

};

export default PromoBanner;