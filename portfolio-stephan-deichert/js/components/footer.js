function renderFooter(config) {
  const footerEl = document.getElementById('site-footer');
  if (!footerEl) return;

  const socials = config?.socials || [];
  const artistName = config?.artistName || 'STEPHAN WOLFGANG DEICHERT IÑIGUEZ';
  const location = config?.location || 'Guadalajara, MX (Remote Worldwide)';

  const socialLinksHTML = socials
    .map(
      (s) =>
        `<a href="${s.url}" target="_blank" rel="noopener noreferrer" class="footer-social-link">${s.name} ↗</a>`
    )
    .join('');

  footerEl.innerHTML = `
    <div class="footer-card">
      <div>
        <strong style="font-family: var(--font-display); font-size: 1.1rem;">
          ${artistName} — Environment, 3D & Illustration
        </strong>
        <p style="font-size: 0.85rem; opacity: 0.85; margin-top: 4px;">
          ${location} • Built with Vanilla JS & Sketchbook Ink
        </p>
      </div>
      <div class="footer-socials">
        ${socialLinksHTML}
      </div>
    </div>
  `;
}

window.renderFooter = renderFooter;