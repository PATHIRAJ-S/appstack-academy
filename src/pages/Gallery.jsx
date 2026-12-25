import React, { useEffect } from 'react';
import GallerySection from '../sections/GallerySection';
import ContactSection from '../sections/ContactSection';
import FinalCTA from '../sections/FinalCTA';

const Gallery = () => {
  useEffect(() => {
    document.title = 'Campus & Events Gallery | AppStack Academy';
  }, []);

  return (
    <div className="pt-24">
      <GallerySection />
      <ContactSection />
      <FinalCTA />
    </div>
  );
};

export default Gallery;
