import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <img src="/smile-academy-logo.png" alt="Smile Academy" className="footer-logo" />
          <p>Educación odontológica de excelencia</p>
        </div>

        <div className="footer-section">
          <h3>Enlaces Rápidos</h3>
          <ul>
            <li><Link to="/">Inicio</Link></li>
            <li><Link to="/cursos">Cursos</Link></li>
            <li><Link to="/recursos">Recursos</Link></li>
            <li><Link to="/acerca-de">Acerca de</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Contacto</h3>
          <p>📧 info@smileacademy.com</p>
          <p>📞 +52 (55) 1234-5678</p>
        </div>

        <div className="footer-section">
          <h3>Síguenos</h3>
          <div className="social-links">
            <a href="#facebook">Facebook</a>
            <a href="#instagram">Instagram</a>
            <a href="#linkedin">LinkedIn</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2024 Smile Academy. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
};

export default Footer;
