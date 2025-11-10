import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import './Navbar.css';

const Navbar = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const { darkMode, toggleDarkMode } = useTheme();

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <img src="/smile-academy-logo.png" alt="Smile Academy Logo" />
        </div>
        
        <ul className="navbar-menu">
          <li><Link to="/">Inicio</Link></li>
          <li><Link to="/acerca-de">Acerca de</Link></li>
          <li><Link to="/cursos">Cursos</Link></li>
          <li><Link to="/recursos">Recursos</Link></li>
          <li><Link to="/comunidad">Comunidad</Link></li>
          <li><Link to="/contacto">Contacto</Link></li>
        </ul>

        <div className="navbar-actions">
          <button 
            className="dark-mode-toggle" 
            onClick={toggleDarkMode}
            aria-label="Toggle dark mode"
          >
            {darkMode ? '☀️' : '🌙'}
          </button>
          
          <div 
            className="user-profile" 
            onClick={() => setDropdownOpen(!dropdownOpen)}
            style={{ cursor: 'pointer', position: 'relative' }}
          >
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #4A6BC2, #A7BCEE)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontWeight: 600,
              fontSize: '18px'
            }}>
              U
            </div>
            
            {dropdownOpen && (
              <div style={{
                position: 'absolute',
                top: '55px',
                right: 0,
                backgroundColor: 'white',
                borderRadius: '8px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                minWidth: '160px',
                zIndex: 1000,
                overflow: 'hidden'
              }}>
                <a href="#perfil" style={{
                  display: 'block',
                  padding: '12px 16px',
                  color: '#4A6BC2',
                  textDecoration: 'none',
                  borderBottom: '1px solid #f0f0f0'
                }}>
                  Mi Perfil
                </a>
                <a href="#configuracion" style={{
                  display: 'block',
                  padding: '12px 16px',
                  color: '#4A6BC2',
                  textDecoration: 'none',
                  borderBottom: '1px solid #f0f0f0'
                }}>
                  Configuración
                </a>
                <a href="#cerrar-sesion" style={{
                  display: 'block',
                  padding: '12px 16px',
                  color: '#4A6BC2',
                  textDecoration: 'none'
                }}>
                  Cerrar Sesión
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
