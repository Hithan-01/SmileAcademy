import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Footer from '../components/Footer';
import './RecursoDetalle.css';

const RecursoDetalle = () => {
  const { id } = useParams();
  const [liked, setLiked] = useState(false);
  const [email, setEmail] = useState('');

  // Datos del artículo (en producción vendría de una API o base de datos)
  const articulo = {
    id: 1,
    titulo: 'Anatomía Dental',
    autor: 'DANA ESTEFANIA LOPEZ ALEMAN',
    fecha: '16 oct',
    lecturaMin: '1 Min. de lectura',
    imagen: '/image12.png',
    vistas: 21,
    comentarios: 0,
    contenido: 'Es la rama de la anatomía que estudia la forma, estructura, posición, función y relaciones de los dientes dentro del sistema estomatognático. Analiza tanto los tejidos duros (esmalte, dentina, cemento) como los tejidos blandos que los sostienen (ligamento periodontal, encía y pulpa dental).',
    objetivos: [
      {
        titulo: 'Identificar las piezas dentarias.',
        descripcion: 'Reconocer cada diente de ambas arcadas según su nomenclatura, posición y características particulares.'
      },
      {
        titulo: 'Describir la morfología dental externa e interna.',
        descripcion: 'Analizar las caras, cúspides, surcos, fosas, raíces y otros rasgos morfológicos de cada diente.'
      },
      {
        titulo: 'Comprender el papel funcional de cada elemento dental.',
        descripcion: 'Relacionar la forma con su función (masticatoria, fonética y estética).'
      },
      {
        titulo: 'Estudiar las arcadas dentarias y la oclusión.',
        descripcion: 'Entender cómo se relacionan los dientes entre sí y con la arcada antagonista, incluyendo los movimientos mandibulares.'
      },
      {
        titulo: 'Reconocer conceptos claves de práctica clínica.',
        descripcion: 'Utilizar los principios anatómicos en procedimientos restauradores, ortodóncicos, quirúrgicos y protésicos.'
      },
      {
        titulo: 'Conocer las variaciones anatómicas y anomalías.',
        descripcion: 'Identificar posibles anomalías de forma, número o posición que puedan influir en el diagnóstico y tratamiento odontológico.'
      }
    ]
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      alert('¡Gracias por suscribirte! (Demo)');
      setEmail('');
    }
  };

  const handleShare = (platform) => {
    console.log(`Compartir en ${platform}`);
  };

  return (
    <>
      <div className="recurso-detalle-page">
        <div className="recurso-detalle-container">
          {/* Encabezado del artículo */}
          <div className="articulo-header">
            <div className="autor-info">
              <div className="autor-avatar">
                {articulo.autor.charAt(0)}
              </div>
              <div className="autor-datos">
                <p className="autor-nombre">{articulo.autor}</p>
                <p className="articulo-meta">
                  {articulo.fecha} · {articulo.lecturaMin}
                </p>
              </div>
            </div>
          </div>

          {/* Título */}
          <h1 className="articulo-titulo">{articulo.titulo}</h1>

          {/* Fecha de actualización */}
          <p className="articulo-actualizacion">Actualizado: 1 nov</p>

          {/* Contenido principal */}
          <div className="articulo-contenido-principal">
            <p>{articulo.contenido}</p>
          </div>

          {/* Objetivos */}
          <div className="objetivos-section">
            <h2>Objetivos</h2>
            <ul className="objetivos-lista">
              {articulo.objetivos.map((objetivo, index) => (
                <li key={index}>
                  <strong>{objetivo.titulo}</strong> {objetivo.descripcion}
                </li>
              ))}
            </ul>
          </div>

          {/* Material de estudio */}
          <div className="material-section">
            <h2>Material de estudio</h2>
            <div className="material-card">
              <p className="material-titulo">¿Deseas ampliar la información?</p>
              <p className="material-subtitulo">Suscríbete a nuestro programa de estudios donde tendrás acceso exclusivo</p>
              <button className="material-btn">Suscribirse ahora</button>
            </div>
          </div>

          {/* Botones de compartir */}
          <div className="share-section">
            <button onClick={() => handleShare('facebook')} className="share-btn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </button>
            <button onClick={() => handleShare('twitter')} className="share-btn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
              </svg>
            </button>
            <button onClick={() => handleShare('linkedin')} className="share-btn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </button>
            <button onClick={() => handleShare('link')} className="share-btn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
                <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
              </svg>
            </button>
          </div>

          {/* Estadísticas y like */}
          <div className="articulo-stats-footer">
            <div className="stats-left">
              <span className="stat-item">
                <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M10 8a2 2 0 100 4 2 2 0 000-4zm0-5C5 3 1 8 1 10s4 7 9 7 9-5 9-7-4-7-9-7zm0 11c-2.2 0-4-1.8-4-4s1.8-4 4-4 4 1.8 4 4-1.8 4-4 4z"/>
                </svg>
                {articulo.vistas} visualizaciones
              </span>
              <span className="stat-item">
                <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M2 5c0-1.1.9-2 2-2h12a2 2 0 012 2v8a2 2 0 01-2 2H6l-4 4V5z"/>
                </svg>
                {articulo.comentarios} comentarios
              </span>
            </div>
            <button 
              className={`like-btn-footer ${liked ? 'liked' : ''}`}
              onClick={() => setLiked(!liked)}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill={liked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default RecursoDetalle;
