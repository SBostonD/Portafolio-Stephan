class ProjectModal {
  constructor() {
    this.backdrop = document.getElementById('project-modal');
    this.content = document.getElementById('modal-body');
    this.bindGlobalEvents();
  }

  bindGlobalEvents() {
    if (!this.backdrop) return;
    this.backdrop.addEventListener('click', (e) => {
      if (e.target === this.backdrop) this.close();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.backdrop.classList.contains('is-open')) this.close();
    });
  }

  open(project) {
    if (!this.backdrop || !this.content || !project) return;

    const paletteHTML = (project.palette || [])
      .map(
        (hex) => `
        <span class="swatch-chip">
          <span class="swatch-dot" style="background:${hex};"></span>
          ${hex}
        </span>`
      )
      .join('');

    const softwareHTML = (project.software || [])
      .map((tool) => `<span class="tech-pill">${tool}</span>`)
      .join('');

    const breakdownHTML = (project.breakdown || [])
      .map((step) => `<li>${step}</li>`)
      .join('');

    const galleryHTML = (project.gallery || [])
      .map(
        (imgSrc, index) => `
        <div class="modal-img-box">
          <img src="${imgSrc}" alt="${project.title} — vista ${index + 2}" />
          <div class="modal-img-caption">Vista adicional ${index + 2}</div>
        </div>`
      )
      .join('');

    const videoHTML = project.video
      ? `
        <div class="modal-video-box">
          <video src="${project.video}" controls autoplay loop muted playsinline></video>
          <div class="modal-img-caption">03. Animación / Breakdown en Video</div>
        </div>`
      : '';

    this.content.innerHTML = `
      <button class="modal-close" id="modal-close-btn">✕ Cerrar Ficha</button>
      <span class="sticker-badge">${project.sectionLabel || project.categoryLabel} • ${project.year}</span>
      <h2 style="font-family: var(--font-display); font-size: 2rem; margin-top: 12px;">
        ${project.title}
      </h2>
      <div class="modal-grid">
        <div class="modal-img-box">
          <img src="${project.thumbnail}" alt="${project.title}" />
          <div class="modal-img-caption">Proyecto final</div>
        </div>
        ${galleryHTML}
      </div>

      ${videoHTML}

      <p style="font-size: 1rem; margin: 14px 0;">${project.description}</p>

      <div>
        <strong style="font-size: 0.85rem; text-transform: uppercase;">Color Script / Palette:</strong>
        <div class="palette-row">${paletteHTML}</div>
      </div>

      <div style="margin: 16px 0;">
        <strong style="font-size: 0.85rem; text-transform: uppercase;">Pipeline & Breakdown:</strong>
        <ul style="padding-left: 20px; margin-top: 8px; display: flex; flex-direction: column; gap: 6px;">
          ${breakdownHTML}
        </ul>
      </div>

      <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 16px;">
        ${softwareHTML}
      </div>
    `;

    const closeBtn = document.getElementById('modal-close-btn');
    if (closeBtn) closeBtn.addEventListener('click', () => this.close());

    this.backdrop.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  close() {
    if (!this.backdrop) return;
    this.backdrop.querySelectorAll('video').forEach((v) => v.pause());
    this.backdrop.classList.remove('is-open');
    document.body.style.overflow = '';
  }
}

window.ProjectModal = ProjectModal;