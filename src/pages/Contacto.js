import React, { useState } from 'react';
import Footer from '../components/Footer';
import './Contacto.css';

const Contacto = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    mensaje: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Mensaje enviado! (Demo)');
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <>
      <div className="contacto-page">
        <div className="contacto-header">
          <h1>Contáctanos</h1>
          <p>Estamos aquí para ayudarte</p>
        </div>

        <div className="contacto-contenido">
          <div className="contacto-info">
            <h2>Información de Contacto</h2>
            <div className="info-item">
              <strong>Email:</strong>
              <p>smile.academy.um@gmail.com</p>
            </div>
            <div className="info-item">
              <strong>Horario de trabajo:</strong>
              <p>Lun - Vie: 9:00 - 12:30</p>
              <p>Domingo: 14:00 - 17:00</p>
            </div>
            <div className="info-item">
              <strong>Área de servicio:</strong>
              <p>Montemorelos</p>
            </div>
          </div>

          <div className="contacto-form-container">
            <h2>Envíanos un mensaje</h2>
            <form onSubmit={handleSubmit} className="contacto-form">
              <div className="form-group">
                <label>Nombre completo</label>
                <input 
                  type="text" 
                  name="nombre" 
                  value={formData.nombre}
                  onChange={handleChange}
                  required 
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input 
                  type="email" 
                  name="email" 
                  value={formData.email}
                  onChange={handleChange}
                  required 
                />
              </div>
              <div className="form-group">
                <label>Teléfono</label>
                <input 
                  type="tel" 
                  name="telefono" 
                  value={formData.telefono}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Mensaje</label>
                <textarea 
                  name="mensaje" 
                  rows="5"
                  value={formData.mensaje}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>
              <button type="submit" className="btn-enviar">Enviar Mensaje</button>
            </form>
          </div>
        </div>
      </div>
      
      <Footer />
    </>
  );
};

export default Contacto;
