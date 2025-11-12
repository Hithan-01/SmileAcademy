import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import WhatsAppButton from './components/WhatsAppButton';
import Inicio from './pages/Inicio';
import Cursos from './pages/Cursos';
import Recursos from './pages/Recursos';
import RecursoDetalle from './pages/RecursoDetalle';
import AcercaDe from './pages/AcercaDe';
import Comunidad from './pages/Comunidad';
import Contacto from './pages/Contacto';
import PoliticaPrivacidad from './pages/PoliticaPrivacidad';
import TerminosCondiciones from './pages/TerminosCondiciones';
import './App.css';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="App">
          <Navbar />
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/cursos" element={<Cursos />} />
            <Route path="/recursos" element={<Recursos />} />
            <Route path="/recursos/:id" element={<RecursoDetalle />} />
            <Route path="/acerca-de" element={<AcercaDe />} />
            <Route path="/comunidad" element={<Comunidad />} />
            <Route path="/contacto" element={<Contacto />} />
            <Route path="/politica-privacidad" element={<PoliticaPrivacidad />} />
            <Route path="/terminos-condiciones" element={<TerminosCondiciones />} />
          </Routes>
          <WhatsAppButton />
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
