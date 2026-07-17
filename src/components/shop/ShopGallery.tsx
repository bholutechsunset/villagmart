// components/shop/ShopGallery.tsx

import { useState } from "react";
import "animate.css";
import { ChevronLeft, ChevronRight, Image as ImageIcon } from "lucide-react";

const images = [
  "https://images.unsplash.com/photo-1542838132-92c53300491e?w=1200",
  "https://images.unsplash.com/photo-1579113800032-c38bd7635818?w=1200",
  "https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=1200",
  "https://images.unsplash.com/photo-1516594798947-e65505dbb29d?w=1200",
  "https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=1200",
  "https://images.unsplash.com/photo-1506617564039-2f3b650b7010?w=1200",
];

const ShopGallery = () => {
  const [selectedImage, setSelectedImage] = useState(0);

  const handlePrevious = () => {
    setSelectedImage((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setSelectedImage((prev) =>
      prev === images.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section className="animate__animated animate__fadeInUp py-16">
      {/* Header */}

      <div className="mb-10 text-center">
        <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600">
          <ImageIcon size={32} />
        </div>

        <h2 className="text-3xl font-bold text-gray-900">
          Shop Gallery
        </h2>

        <p className="mt-2 text-gray-500">
          Explore our shop and products through photos.
        </p>
      </div>

      {/* Main Image */}

      <div className="relative overflow-hidden rounded-3xl shadow-lg">
        <img
          src={images[selectedImage]}
          alt={`Gallery ${selectedImage + 1}`}
          className="h-[500px] w-full object-cover"
        />

        <button
          type="button"
          onClick={handlePrevious}
          className="absolute left-5 top-1/2 -translate-y-1/2 rounded-full bg-white p-3 shadow transition hover:bg-green-600 hover:text-white"
        >
          <ChevronLeft size={24} />
        </button>

        <button
          type="button"
          onClick={handleNext}
          className="absolute right-5 top-1/2 -translate-y-1/2 rounded-full bg-white p-3 shadow transition hover:bg-green-600 hover:text-white"
        >
          <ChevronRight size={24} />
        </button>
      </div>

      {/* Thumbnails */}

      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {images.map((image, index) => (
          <button
            key={index}
            type="button"
            onClick={() => {
              setSelectedImage(index);
              console.log("Selected Image:", index);
            }}
            className={`overflow-hidden rounded-2xl border-4 transition ${
              selectedImage === index
                ? "border-green-600"
                : "border-transparent"
            }`}
          >
            <img
              src={image}
              alt={`Thumbnail ${index + 1}`}
              className="h-28 w-full object-cover transition duration-300 hover:scale-110"
            />
          </button>
        ))}
      </div>
    </section>
  );
};

export default ShopGallery;