import React from 'react';

function SeccionPrincipal() {
  return (
    // Contenido principal de la página
    <section className="seccion-principal">
      <h1>Reseña de React JS</h1>
      <p>
        React es una librería de JavaScript creada por Meta para construir interfaces de usuario 
        basadas en componentes. Su mayor ventaja es el Virtual DOM, que permite actualizar 
        solo las partes necesarias de la página, haciéndola muy rápida.
      </p>
      <br />
      <p>
        En este proyecto de ADSO, estoy aplicando la arquitectura de componentes para 
        organizar el código de manera limpia y reutilizable.
      </p>
    </section>
  );
}

export default SeccionPrincipal;