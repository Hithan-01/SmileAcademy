import React from 'react';
import Floating, { FloatingElement } from './ParallaxFloating';
import './CollageGallery.css';

const CollageGallery = () => {
  return (
    <section className="collage-gallery">
      {/* Slideshow para móvil */}
      <div className="collage-mobile">
        <h2 className="collage-mobile-title">smile academy.</h2>
        <div className="slideshow-container">
          <div className="slideshow-track">
            <img src="/image6.jpg" alt="dental" className="slideshow-img" />
            <img src="/image7.jpg" alt="dental" className="slideshow-img" />
            <img src="/image8.jpg" alt="dental" className="slideshow-img" />
            <img src="/image9.jpg" alt="dental" className="slideshow-img" />
            <img src="/image10.jpg" alt="dental" className="slideshow-img" />
            <img src="/image11.jpg" alt="dental" className="slideshow-img" />
            {/* Duplicado para loop infinito */}
            <img src="/image6.jpg" alt="dental" className="slideshow-img" />
            <img src="/image7.jpg" alt="dental" className="slideshow-img" />
            <img src="/image8.jpg" alt="dental" className="slideshow-img" />
            <img src="/image9.jpg" alt="dental" className="slideshow-img" />
            <img src="/image10.jpg" alt="dental" className="slideshow-img" />
            <img src="/image11.jpg" alt="dental" className="slideshow-img" />
          </div>
        </div>
      </div>
      
      {/* Parallax para desktop */}
      <div className="collage-desktop">
      <Floating sensitivity={0.5} easingFactor={0.1}>
        {/* Imágenes más grandes alrededor del texto */}
        <FloatingElement depth={8} style={{ top: '8%', left: '10%' }}>
          <img 
            src="/image6.jpg" 
            alt="dental" 
            style={{ width: 'auto', height: 280, maxWidth: 400, objectFit: 'contain', borderRadius: 0 }} 
          />
        </FloatingElement>

        <FloatingElement depth={12} style={{ top: '5%', left: '50%', transform: 'translateX(-50%)' }}>
          <img 
            src="/image7.jpg" 
            alt="dental" 
            style={{ width: 'auto', height: 240, maxWidth: 350, objectFit: 'contain', borderRadius: 0 }} 
          />
        </FloatingElement>

        <FloatingElement depth={6} style={{ top: '8%', right: '10%' }}>
          <img 
            src="/image8.jpg" 
            alt="dental" 
            style={{ width: 'auto', height: 300, maxWidth: 420, objectFit: 'contain', borderRadius: 0 }} 
          />
        </FloatingElement>

        <FloatingElement depth={10} style={{ top: '50%', left: '8%', transform: 'translateY(-50%)' }}>
          <img 
            src="/image9.jpg" 
            alt="dental" 
            style={{ width: 'auto', height: 260, maxWidth: 380, objectFit: 'contain', borderRadius: 0 }} 
          />
        </FloatingElement>

        <FloatingElement depth={9} style={{ bottom: '5%', left: '50%', transform: 'translateX(-50%)' }}>
          <img 
            src="/image11.jpg" 
            alt="dental" 
            style={{ width: 'auto', height: 240, maxWidth: 360, objectFit: 'contain', borderRadius: 0 }} 
          />
        </FloatingElement>

        <FloatingElement depth={7} style={{ bottom: '8%', right: '10%' }}>
          <img 
            src="/image10.jpg" 
            alt="dental" 
            style={{ width: 'auto', height: 280, maxWidth: 400, objectFit: 'contain', borderRadius: 0 }} 
          />
        </FloatingElement>
      </Floating>

      {/* Título centrado */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        zIndex: 10,
        textAlign: 'center'
      }}>
        <h2 style={{
          fontSize: '4rem',
          fontWeight: 400,
          fontStyle: 'italic',
          color: '#4A6BC2',
          margin: 0
        }}>
          smile academy.
        </h2>
      </div>
      </div>
    </section>
  );
};

export default CollageGallery;
