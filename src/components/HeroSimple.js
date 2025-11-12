import React from 'react';
import { Link } from 'react-router-dom';
import './HeroSimple.css';

const HeroSimple = () => {
  return (
    <section className="hero-simple">
      <div className="hero-simple-container">
        <div className="hero-simple-content">
          <h1>
            Bienvenido a<br />
            Smile<br />
            Academy
          </h1>
          <p className="hero-simple-subtitle">
            Tu fuente de conocimiento<br />
            en odontología
          </p>
          <div className="hero-simple-image-mobile">
            <img src="/image1.png" alt="Estudiante usando tablet con contenido de odontología" />
          </div>
          <Link to="/recursos" className="hero-simple-btn">
            EXPLORA NUESTROS RECURSOS
          </Link>
        </div>
        
        <div className="hero-simple-image-desktop">
          <img src="/image1.png" alt="Estudiante usando tablet con contenido de odontología" />
        </div>
      </div>
    </section>
  );
};

export default HeroSimple;
