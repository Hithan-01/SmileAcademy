import React from 'react';
import Footer from '../components/Footer';
import './AcercaDe.css';

const AcercaDe = () => {
  return (
    <div className="acerca-page">
      <div className="acerca-contenido">
        <h1 className="acerca-title">Hola, somos Smile Academy</h1>
        
        <div className="acerca-layout">
          <div className="acerca-imagen">
            <img src="/equipo/image2.png" alt="Equipo Smile Academy" />
          </div>

          <div className="acerca-text">
            <div className="text-section">
              <h2>Visión</h2>
              <p>
                Consolidarnos como una red de apoyo académico referente en la formación odontológica, 
                reconocida por impulsar la excelencia, la cooperación y el crecimiento integral de los 
                futuros profesionales de la salud bucodental.
              </p>
            </div>

            <div className="text-section">
              <h2>Misión</h2>
              <p>
                Brindar apoyo académico integral a los estudiantes de los primeros años de la carrera 
                de odontología mediante tutorías personalizadas, recursos educativos y espacios 
                colaborativos que faciliten su adaptación universitaria. Nuestro propósito es fortalecer 
                sus conocimientos, fomentar la confianza en sus capacidades y crear una comunidad 
                solidaria entre alumnos de diferentes generaciones.
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default AcercaDe;
