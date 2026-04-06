import React from 'react';

// Componente para la barra de navegación superior
const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">Proyecto ADSO</div>
      <ul className="links">
        {/* Enlaces del menú principal */}
        <li><a href="#">Inicio</a></li>
        <li><a href="#">Servicios</a></li>
        <li><a href="#">Contacto</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;