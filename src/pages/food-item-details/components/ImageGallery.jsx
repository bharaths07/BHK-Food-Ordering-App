import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const ImageGallery = ({ images, dishName }) => {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);

  const handlePrevious = () => {
    setSelectedImageIndex((prev) => (prev === 0 ? images?.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setSelectedImageIndex((prev) => (prev === images?.length - 1 ? 0 : prev + 1));
  };

  const handleThumbnailClick = (index) => {
    setSelectedImageIndex(index);
  };

  const toggleZoom = () => {
    setIsZoomed(!isZoomed);
  };

  return (
    <div className="space-y-4">
      <div className="relative bg-muted rounded-2xl overflow-hidden" style={{ height: '500px' }}>
        <Image
          src={images?.[selectedImageIndex]?.url}
          alt={images?.[selectedImageIndex]?.alt}
          className={`w-full h-full object-cover transition-transform duration-300 ${isZoomed ? 'scale-150 cursor-zoom-out' : 'cursor-zoom-in'}`}
          onClick={toggleZoom}
        />
        
        {images?.length > 1 && (
          <>
            <button
              onClick={handlePrevious}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-background/90 hover:bg-background rounded-full flex items-center justify-center transition-all duration-200 shadow-lg"
              aria-label="Previous image"
            >
              <Icon name="ChevronLeft" size={24} />
            </button>
            
            <button
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-background/90 hover:bg-background rounded-full flex items-center justify-center transition-all duration-200 shadow-lg"
              aria-label="Next image"
            >
              <Icon name="ChevronRight" size={24} />
            </button>
          </>
        )}

        <div className="absolute bottom-4 right-4 px-3 py-1.5 bg-background/90 rounded-full text-sm font-medium data-text">
          {selectedImageIndex + 1} / {images?.length}
        </div>

        {isZoomed && (
          <div className="absolute top-4 right-4 px-3 py-1.5 bg-background/90 rounded-full text-xs font-medium caption flex items-center gap-2">
            <Icon name="ZoomIn" size={16} />
            Click to zoom out
          </div>
        )}
      </div>
      {images?.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-2">
          {images?.map((image, index) => (
            <button
              key={index}
              onClick={() => handleThumbnailClick(index)}
              className={`flex-shrink-0 rounded-lg overflow-hidden transition-all duration-200 ${
                selectedImageIndex === index
                  ? 'ring-2 ring-primary scale-105' :'opacity-60 hover:opacity-100'
              }`}
              style={{ width: '100px', height: '100px' }}
            >
              <Image
                src={image?.url}
                alt={image?.alt}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ImageGallery;