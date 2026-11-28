const PORTFOLIO_SECTIONS = [
  {
    id: 'comida-para-pichones',
    title: 'Comida para Pichones',
    badge: 'Videojuego • 2026',
    description: 'Environment Art, Level Art, Tech Art y creación de kits modulares de props 3D/2D estilizados integrados en Unity.'
  },
  {
    id: 'auralab',
    title: 'Auralab',
    badge: 'Servicio Social • 2025—2026',
    description: '3D Artist & Project Manager: videomapping arquitectónico sobre la Catedral de Guadalajara, experiencias inmersivas de table mapping y assets culturales 3D.'
  },
  {
    id: 'ilustracion',
    title: 'Ilustración',
    badge: 'Freelance & Personal • 2022—2026',
    description: 'Ilustración narrativa, carteles editoriales, diseño de personajes en 2D y estudios de atmósfera y color en Procreate.'
  },
  {
    id: '3d-personal',
    title: '3D Personal',
    badge: 'Blender & Nomad Sculpt • 2025—2026',
    description: 'Escenarios atmosféricos, personajes completos con rig y animación, shaders estilizados (NPR/toon) y esculpido hard-surface y orgánico.'
  }
];

document.addEventListener('DOMContentLoaded', async () => {
  renderAmbientBackground();

  const modal = new ProjectModal();
  const config = await window.apiService.getSiteConfig();

  renderNavbar(config, 'work');
  renderFooter(config);
  populateHero(config);

  const allProjects = await window.apiService.getProjects('all');
  renderPortfolioSections(allProjects, 'comida-para-pichones', modal);
  setupFilterButtons(allProjects, modal);
});

function populateHero(config) {
  if (!config) return;
  const availabilityEl = document.getElementById('hero-availability');
  const artistNameEl = document.getElementById('hero-artist-name');
  const taglineEl = document.getElementById('hero-tagline');
  const showcaseImg = document.getElementById('hero-showcase-img');
  const showcaseTitle = document.getElementById('hero-showcase-title');
  const showcaseSpecs = document.getElementById('hero-showcase-specs');
  const showcaseNote = document.getElementById('hero-showcase-note');

  if (availabilityEl) availabilityEl.textContent = config.availability;
  if (artistNameEl) artistNameEl.textContent = `Portfolio // ${config.artistName}`;
  if (taglineEl) taglineEl.textContent = config.tagline;
  if (config.heroShowcase) {
    if (showcaseImg) showcaseImg.src = config.heroShowcase.image;
    if (showcaseTitle) showcaseTitle.textContent = config.heroShowcase.title;
    if (showcaseSpecs) showcaseSpecs.textContent = config.heroShowcase.specs;
    if (showcaseNote) showcaseNote.textContent = config.heroShowcase.note;
  }
}

function buildProjectCardHTML(project) {
  return `
    <article class="project-card" data-project-id="${project.id}" tabindex="0" role="button" aria-label="Ver detalles de ${project.title}">
      <div class="project-card__tape"></div>
      <div class="project-card__media">
        <span class="project-card__cat">${project.categoryLabel}</span>
        <img src="${project.thumbnail}" alt="${project.title}" loading="lazy" />
        <span class="project-card__year">${project.year}</span>
      </div>
      <div class="project-card__body">
        <h3 class="project-card__title">${project.title}</h3>
        <p style="font-size: 0.9rem; color: var(--ink-muted);">
          ${project.description}
        </p>
        <div class="project-card__tags">
          ${project.software.map((s) => `<span class="tech-pill">${s}</span>`).join('')}
        </div>
      </div>
    </article>
  `;
}

function renderPortfolioSections(allProjects, selectedSection, modal) {
  const container = document.getElementById('projects-container');
  if (!container) return;

  const sectionsToRender =
    !selectedSection || selectedSection === 'all'
      ? PORTFOLIO_SECTIONS
      : PORTFOLIO_SECTIONS.filter((sec) => sec.id === selectedSection);

  container.innerHTML = sectionsToRender
    .map((section) => {
      const items = allProjects.filter((p) => p.section === section.id);
      if (!items.length) return '';

      return `
        <section class="portfolio-section-block" id="sec-${section.id}">
          <div class="section-banner">
            <div>
              <span class="section-banner__tag">${section.badge}</span>
              <h3 class="section-banner__title">${section.title}</h3>
              <p class="section-banner__desc">${section.description}</p>
            </div>
            <span class="hand-note" style="color: var(--accent-red);">${items.length} piezas</span>
          </div>
          <div class="projects-grid">
            ${items.map(buildProjectCardHTML).join('')}
          </div>
        </section>
      `;
    })
    .join('');

  container.querySelectorAll('.project-card').forEach((card) => {
    const openDetail = async () => {
      const id = card.getAttribute('data-project-id');
      const fullProject = await window.apiService.getProjectById(id);
      modal.open(fullProject);
    };

    card.addEventListener('click', openDetail);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openDetail();
      }
    });
  });
}

function setupFilterButtons(allProjects, modal) {
  const buttons = document.querySelectorAll('.filter-btn');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const sectionId = btn.getAttribute('data-filter');
      renderPortfolioSections(allProjects, sectionId, modal);
    });
  });
}