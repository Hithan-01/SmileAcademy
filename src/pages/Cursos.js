import React from 'react';
import Footer from '../components/Footer';
import '../components/CursosDestacados.css';

const Cursos = () => {
  const cursos = [
    { id: 1, titulo: 'Anatomía Dental', precio: '$80', imagen: '/cursos/image3.png' },
    { id: 2, titulo: 'Farmacología', precio: '$80', imagen: '/cursos/image4.png' },
    { id: 3, titulo: 'Anatomía de Cabeza y Cuello', precio: '$80', imagen: '/cursos/image5.png' }
  ];

  return (
    <div>
      <section className="cursos-destacados">
        <h2>Cursos</h2>
        <div className="cursos-grid">
          {cursos.map((curso) => (
            <div key={curso.id} className="curso-card-mini">
              <img src={curso.imagen} alt={curso.titulo} />
              <h3>{curso.titulo}</h3>
              <p className="precio">{curso.precio}</p>
              <button className="btn-ver-mas">Reservar ahora</button>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Cursos;
