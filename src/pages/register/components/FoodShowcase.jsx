import React from 'react';
import Image from '../../../components/AppImage';

const FoodShowcase = () => {
  const showcaseImages = [
  {
    src: "https://images.unsplash.com/photo-1701579231305-d84d8af9a3fd",
    alt: 'Aromatic chicken biryani served in traditional copper vessel with golden rice grains, tender chicken pieces, and garnished with fresh coriander and fried onions',
    title: 'Signature Biryani'
  },
  {
    src: "https://images.unsplash.com/photo-1707531579124-4f3b8f8c35cf",
    alt: 'Succulent mutton kebabs grilled to perfection on skewers with charred edges, served on white plate with mint chutney and lemon wedges',
    title: 'Premium Kebabs'
  },
  {
    src: "https://images.unsplash.com/photo-1569691691208-71e68bd08e68",
    alt: 'Rich butter chicken curry in creamy tomato gravy with tender chicken pieces, garnished with cream swirl and fresh coriander in traditional serving bowl',
    title: 'Authentic Curries'
  }];


  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-3">
        {showcaseImages?.map((image, index) =>
        <div key={index} className="relative group overflow-hidden rounded-lg aspect-square">
            <Image
            src={image?.src}
            alt={image?.alt}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" />

            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="absolute bottom-2 left-2 right-2">
                <p className="text-white text-xs font-semibold">{image?.title}</p>
              </div>
            </div>
          </div>
        )}
      </div>
      <div className="p-4 rounded-lg bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-foreground">Fresh & Authentic</p>
            <p className="text-xs text-muted-foreground caption">Premium quality ingredients</p>
          </div>
          <div className="text-right">
            <p className="text-sm font-semibold text-foreground">500+ Dishes</p>
            <p className="text-xs text-muted-foreground caption">Diverse menu options</p>
          </div>
        </div>
      </div>
    </div>);

};

export default FoodShowcase;