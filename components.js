/* ===== ICONS ===== */
const ICONS = {
  shield:`<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 2L4 5v6c0 5.5 3.4 9.7 8 11 4.6-1.3 8-5.5 8-11V5l-8-3z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 12l2 2 4-4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  lock:`<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><rect x="5" y="11" width="14" height="9" rx="2" stroke="currentColor" stroke-width="1.8"/><path d="M8 11V7a4 4 0 018 0v4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  radar:`<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8"/><path d="M12 12L18 7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>`,
  cloud:`<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M7 18a4 4 0 01-.5-7.97A5 5 0 0116.9 9.1 4.5 4.5 0 0117 18H7z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
  bolt:`<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
  eye:`<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="1.8"/></svg>`,
  key:`<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="8" cy="15" r="4" stroke="currentColor" stroke-width="1.8"/><path d="M11 12l9-9m0 0v4m0-4h-4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  server:`<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="18" height="6" rx="1.5" stroke="currentColor" stroke-width="1.8"/><rect x="3" y="14" width="18" height="6" rx="1.5" stroke="currentColor" stroke-width="1.8"/><circle cx="7" cy="7" r="1" fill="currentColor"/><circle cx="7" cy="17" r="1" fill="currentColor"/></svg>`,
  check:`<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M20 6L9 17l-5-5" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  arrow:`<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 12h14m-6-6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  pin:`<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 22s7-7.4 7-12.5A7 7 0 005 9.5C5 14.6 12 22 12 22z" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="9.5" r="2.4" stroke="currentColor" stroke-width="1.8"/></svg>`,
  user:`<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="4" stroke="currentColor" stroke-width="1.8"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  shieldUser:`<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M12 2L4 5v6c0 5.5 3.4 9.7 8 11 4.6-1.3 8-5.5 8-11V5l-8-3z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="12" cy="10" r="2" stroke="currentColor" stroke-width="1.6"/><path d="M9 15c0-1.5 1.4-2.5 3-2.5s3 1 3 2.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  grid:`<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="7" height="7" rx="1.5" stroke="currentColor" stroke-width="1.8"/><rect x="14" y="3" width="7" height="7" rx="1.5" stroke="currentColor" stroke-width="1.8"/><rect x="3" y="14" width="7" height="7" rx="1.5" stroke="currentColor" stroke-width="1.8"/><rect x="14" y="14" width="7" height="7" rx="1.5" stroke="currentColor" stroke-width="1.8"/></svg>`,
  alert:`<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M10.3 3.9L2.5 17a2 2 0 001.7 3h15.6a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 9v4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="12" cy="16.5" r="0.9" fill="currentColor"/></svg>`,
  settings:`<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="1.8"/><path d="M19.4 13.5a1.7 1.7 0 00.3 1.9l.1.1a2 2 0 11-2.9 2.9l-.1-.1a1.7 1.7 0 00-1.9-.3 1.7 1.7 0 00-1 1.5V20a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1-1.6 1.7 1.7 0 00-1.9.3l-.1.1a2 2 0 11-2.9-2.9l.1-.1a1.7 1.7 0 00.3-1.9 1.7 1.7 0 00-1.5-1H4a2 2 0 110-4h.1a1.7 1.7 0 001.5-1 1.7 1.7 0 00-.3-1.9l-.1-.1a2 2 0 112.9-2.9l.1.1a1.7 1.7 0 001.9.3h.1a1.7 1.7 0 001-1.5V4a2 2 0 114 0v.1a1.7 1.7 0 001 1.5h.1a1.7 1.7 0 001.9-.3l.1-.1a2 2 0 112.9 2.9l-.1.1a1.7 1.7 0 00-.3 1.9v.1a1.7 1.7 0 001.5 1H20a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  file:`<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M6 2h9l5 5v15H6V2z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M15 2v5h5" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
  logout:`<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M16 17l5-5-5-5M21 12H9" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  users:`<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="9" cy="8" r="3.2" stroke="currentColor" stroke-width="1.7"/><path d="M2.5 20c0-3.3 2.9-5.5 6.5-5.5s6.5 2.2 6.5 5.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><path d="M16 8.2a3 3 0 110 5.9M19 20c0-2.5-1.6-4.4-3.8-5.2" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>`,
  database:`<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><ellipse cx="12" cy="5" rx="8" ry="3" stroke="currentColor" stroke-width="1.7"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5" stroke="currentColor" stroke-width="1.7"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" stroke="currentColor" stroke-width="1.7"/></svg>`,
  facebook:`<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5 3.66 9.16 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.5 1.49-3.89 3.78-3.89 1.1 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.91h-2.33V22c4.78-.78 8.44-4.94 8.44-9.94z"/></svg>`,
  twitter:`<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M22 5.9c-.74.33-1.53.55-2.36.65a4.1 4.1 0 001.8-2.27 8.2 8.2 0 01-2.6 1A4.1 4.1 0 0012.1 9c0 .32.04.64.1.94A11.65 11.65 0 013 4.9a4.1 4.1 0 001.27 5.47 4.07 4.07 0 01-1.86-.51v.05a4.1 4.1 0 003.29 4.02 4.1 4.1 0 01-1.85.07 4.1 4.1 0 003.83 2.85A8.23 8.23 0 012 18.4a11.6 11.6 0 006.29 1.84c7.55 0 11.68-6.26 11.68-11.68 0-.18 0-.36-.01-.53A8.3 8.3 0 0022 5.9z"/></svg>`,
  linkedin:`<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14zM8.34 18.34v-7.7H5.67v7.7h2.67zM7 9.6a1.56 1.56 0 100-3.12 1.56 1.56 0 000 3.12zm11.34 8.74v-4.2c0-2.25-1.2-3.3-2.8-3.3a2.4 2.4 0 00-2.18 1.2v-1.03H10.7c.04.77 0 7.7 0 7.7H13.4v-4.3c0-.23.02-.46.09-.62.18-.46.6-.94 1.32-.94.93 0 1.3.7 1.3 1.74v4.12h2.65z"/></svg>`,
  instagram:`<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c2.7 0 3.06.01 4.12.06 1.06.05 1.79.22 2.43.47.66.26 1.21.6 1.76 1.15s.9 1.1 1.16 1.76c.25.64.42 1.37.47 2.43.05 1.06.06 1.42.06 4.13s-.01 3.06-.06 4.12c-.05 1.06-.22 1.79-.47 2.43a4.93 4.93 0 01-1.16 1.76 4.93 4.93 0 01-1.76 1.16c-.64.25-1.37.42-2.43.47-1.06.05-1.42.06-4.12.06s-3.07-.01-4.13-.06c-1.06-.05-1.79-.22-2.43-.47a4.93 4.93 0 01-1.76-1.16 4.93 4.93 0 01-1.15-1.76c-.25-.64-.42-1.37-.47-2.43C2.01 15.06 2 14.7 2 12s.01-3.06.06-4.12c.05-1.06.22-1.79.47-2.43.26-.66.6-1.21 1.15-1.76A4.93 4.93 0 015.44.53C6.08.28 6.81.11 7.87.06 8.93.01 9.3 0 12 0zm0 5a5 5 0 100 10 5 5 0 000-10zm0 8.2a3.2 3.2 0 110-6.4 3.2 3.2 0 010 6.4zm5.2-8.4a1.17 1.17 0 100-2.34 1.17 1.17 0 000 2.34z"/></svg>`,
  github:`<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 00-3.16 19.5c.5.1.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.56-1.11-4.56-4.95 0-1.1.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 015 0c1.9-1.3 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.7-4.57 4.94.36.31.68.92.68 1.85v2.75c0 .26.18.58.69.48A10 10 0 0012 2z"/></svg>`,
};
function icon(name){ return ICONS[name]||''; }

/* ===== LOGO SVG ===== */
const LOGO_SVG=`<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="lg1" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#d4a017"/><stop offset="1" stop-color="#f0c040"/></linearGradient></defs><path d="M20 2L4 8.5v10.4C4 28.6 10.7 36.6 20 38c9.3-1.4 16-9.4 16-19.1V8.5L20 2z" fill="url(#lg1)" fill-opacity="0.15" stroke="url(#lg1)" stroke-width="2" stroke-linejoin="round"/><path d="M13.5 19.5l4.2 4.2 8.8-8.9" stroke="url(#lg1)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

function logoHTML(){
  return `<button class="logo" data-logo-home aria-label="Stackly home">
    <span class="logo-mark">${LOGO_SVG}</span>
    <span class="logo-name">Stackly</span>
  </button>`;
}

const NAV_LINKS=[
  {label:'Home',route:'home'},
  {label:'Services',route:'services'},
  {label:'Solutions',route:'solutions'},
  {label:'Pricing',route:'pricing'},
  {label:'About',route:'about'},
  {label:'Blog',route:'blog'},
  {label:'Contact',route:'contact'},
];

const SOCIALS=[
  {name:'facebook',label:'Facebook'},
  {name:'twitter',label:'Twitter / X'},
  {name:'linkedin',label:'LinkedIn'},
  {name:'instagram',label:'Instagram'},
  {name:'github',label:'GitHub'},
];

function headerHTML(activeRoute){
  /* Desktop nav links */
  const desktopLinks = NAV_LINKS.map(l=>
    `<a href="#${l.route}" data-route="${l.route}" class="desktop-nav-link${activeRoute===l.route?' active':''}">${l.label}</a>`
  ).join('');

  /* Mobile drawer nav items — completely separate from desktop nav */
  const mobileItems = NAV_LINKS.map(l=>
    `<a href="#${l.route}" data-route="${l.route}" class="mob-nav-item${activeRoute===l.route?' mob-active':''}">${l.label}</a>`
  ).join('');

  return `
  <header class="site-header">
    <div class="header-inner">
      ${logoHTML()}

      <!-- DESKTOP NAV: hidden on mobile via CSS -->
      <nav class="desktop-nav" id="desktopNav">${desktopLinks}</nav>

      <div class="header-actions">
        <a class="btn btn-ghost btn-sm dsk-only" href="#login" data-route="login">Log in</a>
        <a class="btn btn-primary btn-sm dsk-only" href="#signup" data-route="signup">Get Started</a>
        <!-- Hamburger: only on mobile -->
        <button class="mob-toggle" id="mobToggle" aria-label="Open menu">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
  </header>

  <!-- MOBILE DRAWER: completely outside header, no CSS inheritance issues -->
  <div class="mob-drawer" id="mobDrawer">
    <div class="mob-drawer-inner">
      ${mobileItems}
      <div class="mob-drawer-auth">
        <a class="btn btn-ghost" href="#login" data-route="login" style="flex:1;justify-content:center;">Log in</a>
        <a class="btn btn-primary" href="#signup" data-route="signup" style="flex:1;justify-content:center;">Get Started</a>
      </div>
    </div>
  </div>
  <!-- Overlay backdrop -->
  <div class="mob-overlay" id="mobOverlay"></div>`;
}

function footerHTML(){
  const socials=SOCIALS.map(s=>
    `<button class="social-icon" data-route="404" aria-label="${s.label}">${icon(s.name)}</button>`
  ).join('');
  return `
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          ${logoHTML()}
          <div class="footer-address">${icon('pin')}<span>Chinna Thirupathi,<br>Salem, Tamil Nadu, India</span></div>
          <div class="footer-social">${socials}</div>
        </div>
        <div class="footer-col"><h4>Company</h4><ul>
          <li><a href="#about" data-route="about">About us</a></li>
          <li><button data-route="404">Careers</button></li>
          <li><a href="#blog" data-route="blog">Blog</a></li>
          <li><button data-route="404">Press kit</button></li>
          <li><a href="#contact" data-route="contact">Contact</a></li>
        </ul></div>
        <div class="footer-col"><h4>Solutions</h4><ul>
          <li><a href="#services" data-route="services">Threat detection</a></li>
          <li><a href="#services" data-route="services">Network defence</a></li>
          <li><a href="#solutions" data-route="solutions">Cloud security</a></li>
          <li><a href="#solutions" data-route="solutions">Data privacy</a></li>
          <li><a href="#pricing" data-route="pricing">Pricing</a></li>
        </ul></div>
        <div class="footer-col"><h4>Resources</h4><ul>
          <li><button data-route="404">Documentation</button></li>
          <li><button data-route="404">API reference</button></li>
          <li><button data-route="404">Support center</button></li>
          <li><button data-route="404">Status page</button></li>
          <li><button data-route="404">Security audits</button></li>
        </ul></div>
      </div>
      <div class="footer-bottom">
        <span>© 2026 Stackly Cybersecurity Pvt. Ltd. All rights reserved.</span>
        <span class="footer-legal">
          <button data-route="404">Privacy Policy</button>
          <button data-route="404">Terms of Service</button>
        </span>
      </div>
    </div>
  </footer>`;
}
