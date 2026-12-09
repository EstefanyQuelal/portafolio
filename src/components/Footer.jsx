function Footer() {
  return (
    <footer className="footer" id="contacto">
      <p className="eyebrow">// Contacto</p>
      <h2>¿Trabajamos juntos?</h2>
      <p className="footer-text">
        Cuéntame tu idea, aunque todavía sea un garabato.
      </p>
      <a href="mailto:brithanyquelal@gmail.com" className="btn btn-primary">
        brithanyquelal@gmail.com
      </a>

      <div className="socials">
        <a href="https://github.com/" target="_blank" rel="noreferrer">GitHub</a>
        <a href="https://linkedin.com/" target="_blank" rel="noreferrer">LinkedIn</a>
        <a href="https://instagram.com/" target="_blank" rel="noreferrer">Instagram</a>
      </div>

      <small>© 2026 Brithany Quelal · Hecho con React + Vite</small>
    </footer>
  );
}
export default Footer;