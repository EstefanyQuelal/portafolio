const proyectos = [
  {
    titulo: 'Ritmo Club',
    desc: 'Sitio web para un club de música con agenda de eventos.',
    tags: ['React', 'CSS'],
    grad: 'g1',
  },
  {
    titulo: 'Fuera de Ruta',
    desc: 'Guía de viajes con mapas y rutas recomendadas.',
    tags: ['Vite', 'JavaScript'],
    grad: 'g2',
  },
  {
    titulo: 'Modo Pausa',
    desc: 'App de bienestar con recordatorios para descansar.',
    tags: ['React', 'Hooks'],
    grad: 'g3',
  },
];

function Projects() {
  return (
    <section className="section" id="proyectos">
      <p className="eyebrow">// 01 · Proyectos</p>
      <h2 className="title">Cosas que he construido</h2>

      <div className="grid">
        {proyectos.map((p) => (
          <article className="card" key={p.titulo}>
            <div className={`card-top ${p.grad}`}>
              <span>{p.titulo.charAt(0)}</span>
            </div>
            <div className="card-body">
              <h3>{p.titulo}</h3>
              <p>{p.desc}</p>
              <div className="tags">
                {p.tags.map((t) => (
                  <small key={t}>{t}</small>
                ))}
              </div>
              <a href="#" className="card-link">Ver proyecto →</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
export default Projects;    