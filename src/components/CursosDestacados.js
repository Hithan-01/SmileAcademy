import React from 'react';
import { Link } from 'react-router-dom';
import './CursosDestacados.css';

const CursosDestacados = () => {
  const cursos = [
    { id: 1, titulo: 'Anatomía Dental', precio: '$80', imagen: '/cursos/image3.png' },
    { id: 2, titulo: 'Farmacología', precio: '$80', imagen: '/cursos/image4.png' },
    { id: 3, titulo: 'Anatomía de Cabeza y Cuello', precio: '$80', imagen: '/cursos/image5.png' }
  ];

  return (
    <section className="cursos-destacados">
      <h2>Cursos Destacados</h2>
      <p className="subtitle">Aprende con los mejores</p>
      
      <div className="cursos-grid">
        {cursos.map(curso => (
          <div key={curso.id} className="curso-card-mini">
            <img src={curso.imagen} alt={curso.titulo} />
            <h3>{curso.titulo}</h3>
            <p className="precio">{curso.precio}</p>
            <button className="btn-ver-mas">Reservar ahora</button>
          </div>
        ))}
      </div>

      <Link to="/cursos" className="btn-todos-cursos">Ver todos los cursos →</Link>
    </section>
  );
};

export default CursosDestacados;
