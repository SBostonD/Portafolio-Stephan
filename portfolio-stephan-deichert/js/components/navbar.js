function renderNavbar(config, activePage = 'work') {
  const headerEl = document.getElementById('site-header');
  if (!headerEl) return;

  const logoText = config?.logo?.text || 'SWD//3D';
  const logoSub = config?.logo?.subtitle || 'WORLD-BUILDING LAB';
  const artistName = config?.artistName || 'STEPHAN WOLFGANG DEICHERT IÑIGUEZ';

  headerEl.innerHTML = `
    <nav class="navbar-box" aria-label="Navegación principal">
      <a href="index.html" class="brand-logo">
        <span class="brand-logo__mark">${logoText}</span>
        <span class="brand-logo__info">
          <span class="brand-logo__name">${artistName}</span>
          <span class="brand-logo__sub">${logoSub}</span>
        </span>
      </a>

      <ul class="nav-links">
        <li>
          <a href="index.html" class="nav-link ${activePage === 'work' ? 'active' : ''}">
            Work & Worlds
          </a>
        </li>
        <li>
          <a href="about.html" class="nav-link ${activePage === 'about' ? 'active' : ''}">
            About & Toolkit
          </a>
        </li>
        <li>
          <a href="about.html#contact" class="nav-link">
            Contact
          </a>
        </li>
      </ul>
    </nav>
  `;
}

window.renderNavbar = renderNavbar;