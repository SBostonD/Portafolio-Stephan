function renderAmbientBackground() {
  const container = document.getElementById('ambient-bg');
  if (!container) return;

  container.innerHTML = `
    <svg class="ambient-item ambient-float-slow" style="top: 8%; left: 4%; width: 54px;" viewBox="0 0 60 60" fill="none">
      <path d="M30 4 C32 20, 40 28, 56 30 C40 32, 32 40, 30 56 C28 40, 20 32, 4 30 C20 28, 28 20, 30 4 Z"
            stroke="#182B5C" stroke-width="2.5" fill="#F5B82E" fill-opacity="0.45"/>
    </svg>

    <svg class="ambient-item ambient-spin-slow" style="top: 12%; right: 6%; width: 76px;" viewBox="0 0 80 80" fill="none">
      <polygon points="40,10 68,26 68,56 40,72 12,56 12,26" stroke="#182B5C" stroke-width="2.2" fill="none"/>
      <polyline points="12,26 40,42 68,26" stroke="#182B5C" stroke-width="2.2"/>
      <line x1="40" y1="42" x2="40" y2="72" stroke="#182B5C" stroke-width="2.2"/>
    </svg>

    <svg class="ambient-item ambient-draw" style="top: 46%; left: 2%; width: 110px;" viewBox="0 0 120 70" fill="none">
      <path d="M10 50 C25 10, 50 10, 45 45 C40 65, 70 15, 85 35 C95 48, 105 20, 112 28"
            stroke="#D93829" stroke-width="2.6" stroke-linecap="round"/>
    </svg>

    <svg class="ambient-item ambient-float-reverse" style="top: 54%; right: 4%; width: 68px;" viewBox="0 0 70 70" fill="none">
      <circle cx="35" cy="35" r="24" stroke="#182B5C" stroke-width="2" stroke-dasharray="6 5"/>
      <line x1="35" y1="4" x2="35" y2="66" stroke="#182B5C" stroke-width="2"/>
      <line x1="4" y1="35" x2="66" y2="35" stroke="#182B5C" stroke-width="2"/>
    </svg>

    <svg class="ambient-item ambient-float-reverse" style="bottom: 10%; left: 7%; width: 72px;" viewBox="0 0 80 80" fill="none">
      <line x1="20" y1="60" x2="20" y2="16" stroke="#3E6B48" stroke-width="2.6"/>
      <polygon points="20,10 15,20 25,20" fill="#3E6B48"/>
      <line x1="20" y1="60" x2="64" y2="60" stroke="#D93829" stroke-width="2.6"/>
      <polygon points="70,60 60,55 60,65" fill="#D93829"/>
      <line x1="20" y1="60" x2="48" y2="34" stroke="#182B5C" stroke-width="2.6"/>
      <polygon points="53,29 42,32 49,39" fill="#182B5C"/>
    </svg>

    <svg class="ambient-item ambient-float-slow" style="bottom: 14%; right: 9%; width: 58px;" viewBox="0 0 64 64" fill="none">
      <path d="M32 6 L39 24 L58 24 L43 36 L49 54 L32 43 L15 54 L21 36 L6 24 L25 24 Z"
            stroke="#182B5C" stroke-width="2.4" fill="#F5B82E" fill-opacity="0.35"/>
    </svg>
  `;
}

window.renderAmbientBackground = renderAmbientBackground;