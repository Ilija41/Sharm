import { useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const galleryImages = [
  {
    url: '/kosa.png',
    alt: 'Stilizovanje kose u salonu Šarm Petrovac na Mlavi'
  },
  {
    url: '/sminka.png',
    alt: 'Profesionalno šminkanje - salon Šarm Petrovac'
  },
  {
    url: '/manikir.png',
    alt: 'Manikir i nega noktiju - frizerski salon Šarm'
  },
  {
    url: '/kreatin.png',
    alt: 'Keratin tretman za kosu - salon Šarm Petrovac na Mlavi'
  },
  {
    url: '/tamy.png',
    alt: 'Rad salona Šarm - frizure Petrovac na Mlavi'
  },
  {
    url: '/riba1.png',
    alt: 'Galerija radova frizerskog salona Šarm Petrovac'
  }
];

export function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="gallery" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4 text-rose-900">Galerija</h2>
          <h3 className="text-2xl text-gray-600 max-w-2xl mx-auto">
           Pogledajte naš rad
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <div 
              key={index}
              className="relative overflow-hidden rounded-lg shadow-lg cursor-pointer group h-80"
              onClick={() => setSelectedImage(image.url)}
            >
              <ImageWithFallback
                src={image.url}
                alt={image.alt}
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
                <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Pogledaj
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button 
            className="absolute top-4 right-4 text-white text-4xl hover:text-rose-300"
            onClick={() => setSelectedImage(null)}
          >
            ×
          </button>
          <img 
            src={selectedImage} 
            alt="Galerija radova salona Šarm Petrovac na Mlavi"
            className="max-w-full max-h-full object-contain"
          />
        </div>
      )}
    </section>
  );
}
