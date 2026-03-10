import { useState } from 'react';

const galleryImages = [
  {
    url: 'https://images.pexels.com/photos/1805600/pexels-photo-1805600.jpeg',
    title: 'Classic Fade',
  },
  {
    url: 'https://images.pexels.com/photos/1570807/pexels-photo-1570807.jpeg',
    title: 'Modern Style',
  },
  {
    url: 'https://images.pexels.com/photos/1813272/pexels-photo-1813272.jpeg',
    title: 'Beard Grooming',
  },
  {
    url: 'https://images.pexels.com/photos/1319461/pexels-photo-1319461.jpeg',
    title: 'Premium Cut',
  },
  {
    url: 'https://images.pexels.com/photos/1570806/pexels-photo-1570806.jpeg',
    title: 'Textured Look',
  },
  {
    url: 'https://images.pexels.com/photos/1805616/pexels-photo-1805616.jpeg',
    title: 'Clean Shave',
  },
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  return (
    <section id="gallery" className="py-20 bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Work</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Check out some of our best work and transformations
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-6xl mx-auto">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="relative group cursor-pointer overflow-hidden rounded-xl aspect-square"
              onClick={() => setSelectedImage(index)}
            >
              <img
                src={image.url}
                alt={image.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                <h3 className="text-white font-bold text-lg">{image.title}</h3>
              </div>
            </div>
          ))}
        </div>

        {selectedImage !== null && (
          <div
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <div className="relative max-w-4xl w-full">
              <img
                src={galleryImages[selectedImage].url}
                alt={galleryImages[selectedImage].title}
                className="w-full h-auto rounded-lg"
              />
              <button
                className="absolute top-4 right-4 bg-white text-gray-900 w-10 h-10 rounded-full flex items-center justify-center font-bold hover:bg-amber-500 transition-colors"
                onClick={() => setSelectedImage(null)}
              >
                ×
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
