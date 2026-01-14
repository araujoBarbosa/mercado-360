import React, { useState } from 'react';
import { cn } from '../../lib/utils';

interface ProductGalleryProps {
  images: string[];
  productName: string;
}

export const ProductGallery: React.FC<ProductGalleryProps> = ({ images, productName }) => {
  // If we only have 1 image in mock data, duplicate it to simulate gallery for demo purposes
  const galleryImages = images.length === 1 ? [images[0], images[0], images[0], images[0]] : images;
  const [activeImage, setActiveImage] = useState(0);

  return (
    <div className="flex flex-col-reverse gap-4 md:flex-row">
      {/* Thumbnails (Left/Bottom) */}
      <div className="flex gap-4 overflow-x-auto pb-2 md:flex-col md:overflow-y-auto md:pb-0 md:max-h-[500px] scrollbar-hide">
        {galleryImages.map((img, index) => (
          <button
            key={index}
            onClick={() => setActiveImage(index)}
            className={cn(
              "relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg border-2 transition-all",
              activeImage === index ? "border-primary-600 ring-2 ring-primary-100" : "border-transparent hover:border-gray-200"
            )}
          >
            <img 
              src={img} 
              alt={`${productName} view ${index + 1}`} 
              className="h-full w-full object-cover"
            />
          </button>
        ))}
      </div>

      {/* Main Image */}
      <div className="relative aspect-square w-full flex-1 overflow-hidden rounded-2xl bg-gray-50 border border-gray-100">
        <img
          src={galleryImages[activeImage]}
          alt={productName}
          className="h-full w-full object-cover transition-transform duration-500 hover:scale-105 cursor-zoom-in"
        />
      </div>
    </div>
  );
};
