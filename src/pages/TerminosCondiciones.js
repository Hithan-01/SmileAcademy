import React from 'react';
import Footer from '../components/Footer';
import './LegalPage.css';

const TerminosCondiciones = () => {
  return (
    <>
      <div className="legal-page">
        <div className="legal-container">
          <h1>Términos y Condiciones</h1>
          <p className="legal-subtitle">Aviso legal</p>

          <section className="legal-section">
            <p>
              Bienvenidos a la sección de Términos y Condiciones de Smiles Academy 101. Aquí encontrarás información general y a grandes rasgos sobre la importancia de tener Términos y Condiciones bien definidos para un sitio web enfocado en la práctica clínica y estudio de odontología. Es fundamental establecer la relación legal entre los visitantes del sitio y los propietarios para garantizar un entorno seguro y confiable.
            </p>
          </section>

          <section className="legal-section">
            <h2>Términos y Condiciones: fundamentos</h2>
            <p>
              Los Términos y Condiciones (T&C) de Smiles Academy 101 son un conjunto de términos legalmente vinculantes definidos por los propietarios del sitio web. Estos T&C buscan establecer los límites legales que rigen las actividades de los visitantes del sitio web, así como de los estudiantes de odontología que participan en la plataforma. Es importante adaptar los T&C según las necesidades específicas y la naturaleza del sitio web para garantizar su efectividad y legalidad.
            </p>
          </section>

          <section className="legal-section">
            <h2>Qué debe incluirse en la sección de Términos y Condiciones de Smiles Academy 101</h2>
            <p>
              En general, los Términos y Condiciones de Smiles Academy 101 abordan cuestiones como quién está autorizado a utilizar la plataforma, las normas de conducta y ética para los estudiantes, la privacidad de la información, la propiedad intelectual relacionada con el material de estudio, entre otros aspectos relevantes para el entorno educativo de la odontología. Para obtener más información detallada, te invitamos a revisar nuestros Términos y Condiciones completos.
            </p>
          </section>
        </div>
      </div>
      
      <Footer />
    </>
  );
};

export default TerminosCondiciones;
