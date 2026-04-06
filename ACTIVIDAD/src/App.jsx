import React from 'react';
// Importamos los componentes desde la carpeta components
import Navbar from './components/Navbar';
import SeccionPrincipal from './components/SeccionPrincipal';
import SegundaSeccion from './components/SegundaSeccion';
import Aside from './components/Aside';
import Footer from './components/Footer';
// Importamos el CSS que ahora está dentro de components
import './components/app.css';

function App() {
  return (
    <div className="layout-total">
      <Navbar />

      <div className="contenedor-cuerpo">
        <main className="zona-contenido">
          <SeccionPrincipal />
          <SegundaSeccion />
        </main>
        
        <Aside />
      </div>

      <Footer />
    </div>
  );
}

export default App;