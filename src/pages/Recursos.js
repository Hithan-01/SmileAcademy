import React from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import './Recursos.css';

const Recursos = () => {
  const articulos = [
    {
      id: 1,
      titulo: 'Anatomía Dental',
      fecha: '14 oct',
      lecturaMin: '1 Min. de lectura',
      extracto: 'E s la rama de la anatomía que estudia la forma, estructura, posición, función y relaciones...',
      imagen: '/image12.png',
      vistas: 16,
      comentarios: 0
    }
  ];

  return (
    <div className="recursos-page">
      <div className="recursos-header">
        <h1>All Posts</h1>
      </div>

      <div className="articulos-container">
        {articulos.map(articulo => (
          <Link to={`/recursos/${articulo.id}`} key={articulo.id} className="articulo-card">
            <div className="articulo-imagen">
              <img src={articulo.imagen} alt={articulo.titulo} />
            </div>
            <div className="articulo-contenido">
              <div className="articulo-meta">
                <span>{articulo.fecha}</span>
                <span>•</span>
                <span>{articulo.lecturaMin}</span>
              </div>
              <h3>{articulo.titulo}</h3>
              <p>{articulo.extracto}</p>
              <div className="articulo-footer">
                <div className="articulo-stats">
                  <span className="stat-item">{articulo.vistas} visualizaciones</span>
                  <span className="stat-item">{articulo.comentarios} comentarios</span>
                </div>
                <button className="like-btn">Me gusta</button>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <Footer />
    </div>
  );
};

export default Recursos;
