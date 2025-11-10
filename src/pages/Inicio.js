import React from 'react';
import HeroSimple from '../components/HeroSimple';
import CollageGallery from '../components/CollageGallery';
import CursosDestacados from '../components/CursosDestacados';
import SobreNosotros from '../components/SobreNosotros';
import Testimonios from '../components/Testimonios';
import CTAFinal from '../components/CTAFinal';
import Footer from '../components/Footer';

const Inicio = () => {
  return (
    <div>
      <HeroSimple />
      <CollageGallery />
      <SobreNosotros />
      <CursosDestacados />
      <Testimonios />
      <CTAFinal />
      <Footer />
    </div>
  );
};

export default Inicio;
