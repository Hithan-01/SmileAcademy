import React from 'react';
import './Testimonios.css';

const Testimonios = () => {
  const testimonios = [
    { 
      nombre: 'Excelente plataforma', 
      handle: 'Alumno de TD 1 año',
      avatar: '/image6.jpg',
      texto: 'Testimonio de un estudiante satisfecho con los recursos disponibles en Smile Academy. Aquí puedes compartir tu experiencia y ayudar a otros estudiantes a descubrir los beneficios de nuestra plataforma.' 
    },
    { 
      nombre: 'Gran ayuda para mi formación', 
      handle: 'Alumno de CD 1º año',
      avatar: '/image7.jpg',
      texto: 'Testimonio de un estudiante que ha encontrado en Smile Academy un apoyo invaluable para su desarrollo académico y profesional. Comparte tu testimonio y motiva a otros a ser parte de nuestra comunidad.' 
    },
    { 
      nombre: 'Recurso imprescindible', 
      handle: 'Alumna de CD 2º año',
      avatar: '/image8.jpg',
      texto: '¡Testimonio de un estudiante que ha hecho de Smile Academy su aliado en el camino hacia el éxito académico. Comparte tu historia y forma parte de nuestra creciente comunidad de odontología!' 
    }
  ];

  return (
    <section className="testimonios">
      <div className="testimonios-header">
        <h2>Lo que dicen nuestros estudiantes</h2>
        <p className="testimonios-desc">Miles de estudiantes confían en nosotros</p>
      </div>

      <div className="testimonios-marquee-container">
        <div className="testimonios-marquee">
          <div className="testimonios-track">
            {[...Array(3)].map((_, setIndex) => (
              testimonios.map((t, i) => (
                <div key={`${setIndex}-${i}`} className="testimonio-card">
                  <div className="testimonio-header">
                    <img src={t.avatar} alt={t.nombre} className="testimonio-avatar" />
                    <div className="testimonio-info">
                      <strong>{t.nombre}</strong>
                      <span className="testimonio-handle">{t.handle}</span>
                    </div>
                  </div>
                  <p className="testimonio-texto">"{t.texto}"</p>
                </div>
              ))
            ))}
          </div>
        </div>
        <div className="marquee-fade-left"></div>
        <div className="marquee-fade-right"></div>
      </div>
    </section>
  );
};

export default Testimonios;
