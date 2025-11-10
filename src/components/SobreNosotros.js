import React from 'react';
import { Link } from 'react-router-dom';
import './SobreNosotros.css';

const SobreNosotros = () => {
  return (
    <section className="sobre-nosotros">
      <div className="sobre-contenido">
        <div className="sobre-imagen">
          <img src="/equipo/image2.png" alt="Equipo Smile Academy" />
        </div>
        <div className="sobre-texto">
          <h2>Sobre Nosotros</h2>
          <p>
            Página web hecha por estudiantes dedicada a brindar recursos y materiales de estudio para estudiantes de odontología y técnico dental. Aquí encontrarás información útil para mejorar tu conocimiento teórico y práctico en el campo de la odontología.
          </p>
          <Link to="/acerca-de" className="btn-conocer-mas">Conocer más →</Link>
        </div>
      </div>
    </section>
  );
};

export default SobreNosotros;
