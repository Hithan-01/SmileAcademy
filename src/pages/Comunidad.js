import React, { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import SphereImageGrid from '../components/SphereImageGrid';
import Footer from '../components/Footer';
import './Comunidad.css';

const Comunidad = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Datos de imágenes de perfil de la comunidad
  const communityImages = [
    { id: '1', src: '/image1.png', alt: 'Miembro 1', title: 'María González', description: 'Odontóloga' },
    { id: '2', src: '/image6.jpg', alt: 'Miembro 2', title: 'Juan Pérez', description: 'Estudiante' },
    { id: '3', src: '/image7.jpg', alt: 'Miembro 3', title: 'Ana Ramírez', description: 'Ortodoncista' },
    { id: '4', src: '/image8.jpg', alt: 'Miembro 4', title: 'Carlos López', description: 'Cirujano Dental' },
    { id: '5', src: '/image9.jpg', alt: 'Miembro 5', title: 'Laura Martínez', description: 'Periodoncista' },
    { id: '6', src: '/image10.jpg', alt: 'Miembro 6', title: 'Pedro Sánchez', description: 'Endodoncista' },
    { id: '7', src: '/image11.jpg', alt: 'Miembro 7', title: 'Sofia Torres', description: 'Higienista Dental' },
    { id: '8', src: '/image12.png', alt: 'Miembro 8', title: 'Diego Ruiz', description: 'Prostodoncista' },
    { id: '9', src: '/image1.png', alt: 'Miembro 9', title: 'Carmen Flores', description: 'Odontopediatra' },
    { id: '10', src: '/image6.jpg', alt: 'Miembro 10', title: 'Miguel Castro', description: 'Estudiante' },
    { id: '11', src: '/image7.jpg', alt: 'Miembro 11', title: 'Isabel Morales', description: 'Ortodoncista' },
    { id: '12', src: '/image8.jpg', alt: 'Miembro 12', title: 'Roberto Díaz', description: 'Cirujano Maxilofacial' },
    { id: '13', src: '/image9.jpg', alt: 'Miembro 13', title: 'Patricia Ortiz', description: 'Odontóloga' },
    { id: '14', src: '/image10.jpg', alt: 'Miembro 14', title: 'Fernando Vega', description: 'Implantólogo' },
    { id: '15', src: '/image11.jpg', alt: 'Miembro 15', title: 'Gabriela Romero', description: 'Estudiante' },
    { id: '16', src: '/image12.png', alt: 'Miembro 16', title: 'Andrés Herrera', description: 'Odontólogo General' },
    { id: '17', src: '/image1.png', alt: 'Miembro 17', title: 'Valeria Mendoza', description: 'Periodoncista' },
    { id: '18', src: '/image6.jpg', alt: 'Miembro 18', title: 'Ricardo Silva', description: 'Protesista Dental' },
    { id: '19', src: '/image7.jpg', alt: 'Miembro 19', title: 'Daniela Cruz', description: 'Ortodoncista' },
    { id: '20', src: '/image8.jpg', alt: 'Miembro 20', title: 'Alberto Ramos', description: 'Endodoncista' },
    { id: '21', src: '/image9.jpg', alt: 'Miembro 21', title: 'Claudia Vargas', description: 'Estudiante' },
    { id: '22', src: '/image10.jpg', alt: 'Miembro 22', title: 'Luis Navarro', description: 'Cirujano Dental' },
    { id: '23', src: '/image11.jpg', alt: 'Miembro 23', title: 'Monica Peña', description: 'Odontopediatra' },
    { id: '24', src: '/image12.png', alt: 'Miembro 24', title: 'Jorge Medina', description: 'Prostodoncista' },
    { id: '25', src: '/image1.png', alt: 'Miembro 25', title: 'Teresa Campos', description: 'Higienista Dental' },
    { id: '26', src: '/image6.jpg', alt: 'Miembro 26', title: 'Raúl Guzmán', description: 'Implantólogo' },
    { id: '27', src: '/image7.jpg', alt: 'Miembro 27', title: 'Natalia Reyes', description: 'Odontóloga' },
    { id: '28', src: '/image8.jpg', alt: 'Miembro 28', title: 'Oscar Jiménez', description: 'Estudiante' },
    { id: '29', src: '/image9.jpg', alt: 'Miembro 29', title: 'Silvia Cortés', description: 'Ortodoncista' },
    { id: '30', src: '/image10.jpg', alt: 'Miembro 30', title: 'Pablo Aguilar', description: 'Periodoncista' }
  ];

  return (
    <>
      <div className="comunidad-page">
        {/* Barra de búsqueda minimalista */}
        <div className="search-bar-container">
          <div className="search-bar">
            <Search size={20} className="search-icon" />
            <input
              type="text"
              placeholder="Buscar miembros de la comunidad..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>
        </div>

        {/* Componente de esfera 3D */}
        <div className="sphere-container">
          <SphereImageGrid
            images={communityImages}
            containerSize={isMobile ? 350 : 600}
            sphereRadius={isMobile ? 160 : 280}
            autoRotate={true}
            autoRotateSpeed={0.2}
            dragSensitivity={0.6}
            baseImageScale={isMobile ? 0.14 : 0.10}
          />
        </div>
      </div>
      
      <Footer />
    </>
  );
};

export default Comunidad;
