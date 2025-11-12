import React from 'react';
import Footer from '../components/Footer';
import './LegalPage.css';

const PoliticaPrivacidad = () => {
  return (
    <>
      <div className="legal-page">
        <div className="legal-container">
          <h1>Política de Privacidad</h1>
          <p className="legal-subtitle">Aviso legal</p>

          <section className="legal-section">
            <p>
              Bienvenido a la página web de Smiles Academy 101, donde nos comprometemos a proteger la privacidad y seguridad de nuestros estudiantes y visitantes. La Política de Privacidad aquí proporcionada establece las prácticas de recopilación, uso, divulgación y gestión de datos para garantizar la transparencia y confianza en nuestra plataforma.
            </p>
          </section>

          <section className="legal-section">
            <h2>Normativas de Privacidad</h2>
            <p>
              En el contexto de la odontología, es fundamental comprender y aplicar las normativas de privacidad para proteger la información sensible de los pacientes y garantizar la confidencialidad. Nuestra plataforma se adhiere a estrictas normativas de privacidad para salvaguardar la información de los usuarios y cumplir con las leyes y regulaciones pertinentes.
            </p>
          </section>

          <section className="legal-section">
            <h2>Importancia de la Privacidad en Odontología</h2>
            <p>
              La privacidad en el ámbito odontológico abarca aspectos cruciales como la recopilación de información médica, consentimiento informado, seguridad de datos y confidencialidad. Nuestros estudiantes pueden acceder a recursos adicionales sobre la creación de una Política de Privacidad adaptada a la práctica odontológica para obtener una comprensión más detallada.
            </p>
          </section>
        </div>
      </div>
      
      <Footer />
    </>
  );
};

export default PoliticaPrivacidad;
