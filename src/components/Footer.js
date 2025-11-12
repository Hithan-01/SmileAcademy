import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Linkedin } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <img src="/smile-academy-logo-white.png" alt="Smile Academy" className="footer-logo" />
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
          <p>smile.academy.um@gmail.com</p>
          <p>Lun - Vie: 9:00 - 12:30</p>
          <p>Domingo: 14:00 - 17:00</p>
        </div>

        <div className="footer-section">
          <h3>Síguenos</h3>
          <div className="social-links">
            <a href="https://www.instagram.com/we._.smiles?igsh=ZmgxeWszM25zcHJk" target="_blank" rel="noopener noreferrer" className="social-link">
              <Instagram size={20} />
              Instagram
            </a>
            <a href="#facebook" className="social-link">
              <Facebook size={20} />
              Facebook
            </a>
            <a href="#linkedin" className="social-link">
              <Linkedin size={20} />
              LinkedIn
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2024 Smile Academy. Todos los derechos reservados.</p>
        <div className="footer-legal">
          <Link to="/politica-privacidad">Política de Privacidad</Link>
          <span>|</span>
          <Link to="/terminos-condiciones">Términos y Condiciones</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
