import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Inicio from './pages/Inicio';
import Cursos from './pages/Cursos';
import Recursos from './pages/Recursos';
import AcercaDe from './pages/AcercaDe';
import Comunidad from './pages/Comunidad';
import Contacto from './pages/Contacto';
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
            <Route path="/acerca-de" element={<AcercaDe />} />
            <Route path="/comunidad" element={<Comunidad />} />
            <Route path="/contacto" element={<Contacto />} />
          </Routes>
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
