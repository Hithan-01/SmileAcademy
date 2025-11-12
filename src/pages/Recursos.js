import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import './Recursos.css';

const Recursos = () => {
  const [email, setEmail] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      alert('¡Gracias por suscribirte! (Demo)');
      setEmail('');
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    console.log('Buscando:', searchQuery);
    // Aquí iría la lógica de búsqueda
  };

  const articulos = [
    {
      id: 1,
      titulo: 'Anatomía Dental',
      fecha: '14 oct',
      lecturaMin: '1 Min. de lectura',
      extracto: 'Es la rama de la anatomía que estudia la forma, estructura, posición, función y relaciones...',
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

      <div className="search-container">
        <form onSubmit={handleSearch} className="search-form">
          <div className="search-input-wrapper">
            <svg className="search-icon" width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
            </svg>
            <input
              type="text"
              placeholder="Buscar artículos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>
          <button type="submit" className="search-btn">Buscar</button>
        </form>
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
                  <span className="stat-item">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M10 8a2 2 0 100 4 2 2 0 000-4zm0-5C5 3 1 8 1 10s4 7 9 7 9-5 9-7-4-7-9-7zm0 11c-2.2 0-4-1.8-4-4s1.8-4 4-4 4 1.8 4 4-1.8 4-4 4z"/>
                    </svg>
                    {articulo.vistas}
                  </span>
                  <span className="stat-item">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M2 5c0-1.1.9-2 2-2h12a2 2 0 012 2v8a2 2 0 01-2 2H6l-4 4V5z"/>
                    </svg>
                    {articulo.comentarios}
                  </span>
                </div>
                <button className="like-btn">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                  </svg>
                </button>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="suscripcion-container">
        <h2 className="suscripcion-titulo">Suscríbete al blog</h2>
        <form onSubmit={handleSubscribe} className="suscripcion-form">
          <input
            type="email"
            placeholder="Ingresa tu email aquí"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="suscripcion-input"
            required
          />
          <button type="submit" className="suscripcion-btn">
            Suscribirse ahora
          </button>
        </form>
      </div>

      <Footer />
    </div>
  );
};

export default Recursos;
