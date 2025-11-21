import React from 'react';
import Image from '../../../components/AppImage';

const AuthBackground = () => {
  const foodImages = [
    {
      src: 'https://images.pexels.com/photos/1633578/pexels-photo-1633578.jpeg',
      alt: 'Delicious chicken biryani served in traditional copper pot with aromatic basmati rice and tender chicken pieces garnished with fresh herbs',
      position: 'top-10 left-10'
    },
    {
      src: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0',
      alt: 'Juicy grilled kebabs on wooden skewers with charred edges served on rustic wooden board with fresh mint chutney',
      position: 'bottom-10 right-10'
    },
    {
     
 
  src: "https://pixabay.com/get/g0de9c0c0b0c8c8e8f8e8f8.jpg",
  alt: "Delicious food background",
  position: "top-5 left-5"
},



{
  src: 'https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg',alt: 'Traditional Indian butter chicken curry in rich tomato gravy served in authentic copper bowl with fresh coriander garnish',position: 'top-10 right-10'
}
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-10">
      {foodImages.map((image, index) => (
        <div
          key={index}
          className={`absolute ${image.position} w-64 h-64 rounded-full overflow-hidden`}
        >
          <Image
            src={image.src}
            alt={image.alt}
            className="w-full h-full object-cover blur-sm"
          />
        </div>
      ))}
    </div>
  );
};

export default AuthBackground;