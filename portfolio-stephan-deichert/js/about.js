document.addEventListener('DOMContentLoaded', async () => {
  renderAmbientBackground();

  const config = await window.apiService.getSiteConfig();
  renderNavbar(config, 'about');
  renderFooter(config);
  renderAboutContent(config);
  setupContactForm(config);
});

function renderAboutContent(config) {
  if (!config) return;

  const badgeEl = document.getElementById('artist-dossier-badge');
  const headlineEl = document.getElementById('bio-headline');
  const paragraphsEl = document.getElementById('bio-paragraphs');
  const statsEl = document.getElementById('bio-stats');
  const toolkitEl = document.getElementById('toolkit-grid');
  const timelineEl = document.getElementById('experience-timeline');

  if (badgeEl) badgeEl.textContent = `Artist Dossier // ${config.artistName}`;
  if (headlineEl && config.bio) headlineEl.textContent = config.bio.headline;

  if (paragraphsEl && config.bio?.paragraphs) {
    paragraphsEl.innerHTML = config.bio.paragraphs
      .map((p) => `<p class="bio-text">${p}</p>`)
      .join('');
  }

  if (statsEl && config.bio?.stats) {
    statsEl.innerHTML = config.bio.stats
      .map(
        (st) => `
        <div class="stat-sticker">
          <div class="stat-sticker__val">${st.value}</div>
          <div class="stat-sticker__lbl">${st.label}</div>
        </div>`
      )
      .join('');
  }

  if (toolkitEl && config.toolkit) {
    toolkitEl.innerHTML = config.toolkit
      .map(
        (tool) => `
        <div class="tool-card">
          <div class="tool-card__top">
            <span class="tool-card__name">${tool.name}</span>
            <span class="tool-card__tag">${tool.tag}</span>
          </div>
          <div class="tool-card__cat">${tool.category}</div>
        </div>`
      )
      .join('');
  }

  if (timelineEl && config.experience) {
    timelineEl.innerHTML = config.experience
      .map(
        (exp) => `
        <div class="timeline-item">
          <div class="timeline-period">${exp.period}</div>
          <div class="timeline-role">${exp.role}</div>
          <div class="timeline-studio">${exp.studio}</div>
          <p style="font-size: 0.9rem; color: var(--ink-muted);">${exp.details}</p>
        </div>`
      )
      .join('');
  }
}

function setupContactForm(config) {
  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');
  const emailHint = document.getElementById('direct-email-hint');

  if (emailHint && config?.email) {
    emailHint.textContent = `O escríbeme directo a: ${config.email}`;
  }

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('sender-name').value.trim();
    const senderEmail = document.getElementById('sender-email').value.trim();
    const message = document.getElementById('sender-msg').value.trim();

    if (!config?.email) {
      if (feedback) feedback.textContent = 'No se ha configurado un correo de contacto.';
      return;
    }

    const subject = encodeURIComponent(`Contacto desde el portfolio — ${name}`);
    const body = encodeURIComponent(
      `Nombre / Estudio: ${name}
Correo: ${senderEmail}

Detalles del proyecto:
${message}`
    );

    if (feedback) {
      feedback.textContent = 'Se abrirá tu aplicación de correo para que puedas enviar el mensaje.';
    }

    window.location.href = `mailto:${config.email}?subject=${subject}&body=${body}`;
  });
}