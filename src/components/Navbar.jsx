import { useState } from 'react';

function Navbar() {
  const [abierto, setAbierto] = useState(false);

  return (
    <header className="nav">
      <a href="#inicio" className="nav-logo">
        &lt;<span>Brithany Quelal</span> /&gt;
      </a>

      <button
        className="nav-toggle"
        onClick={() => setAbierto(!abierto)}
        aria-label="Abrir menú"
      >
        {abierto ? '✕' : '☰'}
      </button>

      <nav className={abierto ? 'nav-links open' : 'nav-links'}>
        <a href="#inicio" onClick={() => setAbierto(false)}>Inicio</a>
        <a href="#proyectos" onClick={() => setAbierto(false)}>Proyectos</a>
        <a href="#about" onClick={() => setAbierto(false)}>Sobre mí</a>
        <a href="#contacto" className="nav-cta" onClick={() => setAbierto(false)}>Contacto</a>
      </nav>
    </header>
  );
}
export default Navbar;  