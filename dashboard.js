function dashSidebar(role, activeKey){
  const initials = (state.userName || (role==='admin'?'AD':'US')).split(' ').map(s=>s[0]).join('').slice(0,2).toUpperCase();
  const isAdmin = role === 'admin';
  const items = isAdmin ? [
    {key:'overview', label:'Overview', ic:'grid'},
    {key:'users', label:'Manage Users', ic:'users'},
    {key:'threats', label:'Threat Logs', ic:'alert'},
    {key:'assets', label:'Asset Inventory', ic:'server'},
    {key:'settings', label:'System Settings', ic:'settings'},
  ] : [
    {key:'overview', label:'Overview', ic:'grid'},
    {key:'devices', label:'My Devices', ic:'server'},
    {key:'alerts', label:'My Alerts', ic:'alert'},
    {key:'reports', label:'Reports', ic:'file'},
    {key:'settings', label:'Account Settings', ic:'settings'},
  ];
  const nav = items.map(it => `<a href="#404" data-route="404" class="${it.key===activeKey?'active':''}">${icon(it.ic)} ${it.label}</a>`).join('');
  return `
  <aside class="dash-sidebar">
    <div class="dash-sidebar-logo">
      <button class="logo" data-logo-home aria-label="Stackly home">
        <span class="logo-mark"><svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:34px;height:34px;display:block;"><defs><linearGradient id="dlg2" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#d4a017"/><stop offset="1" stop-color="#f0c040"/></linearGradient></defs><path d="M20 2L4 8.5v10.4C4 28.6 10.7 36.6 20 38c9.3-1.4 16-9.4 16-19.1V8.5L20 2z" fill="url(#dlg2)" fill-opacity="0.15" stroke="url(#dlg2)" stroke-width="2" stroke-linejoin="round"/><path d="M13.5 19.5l4.2 4.2 8.8-8.9" stroke="url(#dlg2)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
        <span class="logo-name">Stackly</span>
      </button>
    </div>
    <div class="dash-user">
      <div class="avatar">${initials}</div>
      <div><div class="name">${state.userName || (isAdmin ? 'Admin' : 'User')}</div><div class="role">${isAdmin ? 'Administrator' : 'Standard User'}</div></div>
    </div>
    <nav class="dash-nav">
      ${nav}
      <button class="logout-btn" id="logoutBtn">${icon('logout')} Log out</button>
    </nav>
  </aside>`;
}

function pageUserDashboard(){
  const name = state.userName || 'User';
  return `
  <div class="dash-shell">
    ${dashSidebar('user','overview')}
    <main class="dash-main">
      <div class="dash-head reveal">
        <div><h1>Welcome back, ${name.split(' ')[0]}</h1><p>Here's what's happening across your protected devices today.</p></div>
        <button class="btn btn-primary" data-fake="learn">Run security scan</button>
      </div>
      <div class="dash-cards reveal">
        <div class="dash-card"><div class="top"><div class="ic">${icon('server')}</div><span class="trend">+2</span></div><div class="val">14</div><div class="lbl">Protected devices</div></div>
        <div class="dash-card"><div class="top"><div class="ic">${icon('shield')}</div><span class="trend">100%</span></div><div class="val">All Clear</div><div class="lbl">Current threat status</div></div>
        <div class="dash-card"><div class="top"><div class="ic">${icon('alert')}</div><span class="trend">-3</span></div><div class="val">2</div><div class="lbl">Open alerts</div></div>
        <div class="dash-card"><div class="top"><div class="ic">${icon('lock')}</div><span class="trend">Active</span></div><div class="val">VPN</div><div class="lbl">Encryption status</div></div>
      </div>
      <div class="dash-panels reveal">
        <div class="dash-panel">
          <h3>Weekly threat activity</h3>
          <div class="mini-chart">
            ${[40,65,30,80,55,90,45].map((h,i)=>`<div class="bar" style="height:${h}%; animation-delay:${i*0.06}s"></div>`).join('')}
          </div>
        </div>
        <div class="dash-panel">
          <h3>Recent activity</h3>
          <div class="activity-row"><span class="dot ok"></span><span class="txt">Malware scan completed</span><span class="time">2m ago</span></div>
          <div class="activity-row"><span class="dot warn"></span><span class="txt">Unusual login location detected</span><span class="time">1h ago</span></div>
          <div class="activity-row"><span class="dot ok"></span><span class="txt">VPN connection established</span><span class="time">3h ago</span></div>
          <div class="activity-row"><span class="dot ok"></span><span class="txt">Firmware updated on Laptop-02</span><span class="time">Yesterday</span></div>
          <div class="activity-row"><span class="dot bad"></span><span class="txt">Blocked phishing link in email</span><span class="time">2 days ago</span></div>
        </div>
      </div>
      <div class="dash-panel reveal" style="margin-top:20px;">
        <h3>My devices</h3>
        <table class="dash-table">
          <thead><tr><th>Device</th><th>Type</th><th>Last seen</th><th>Status</th></tr></thead>
          <tbody>
            <tr><td>Laptop-Santhosh-01</td><td>Workstation</td><td>Just now</td><td><span class="badge ok">Protected</span></td></tr>
            <tr><td>iPhone-15-Pro</td><td>Mobile</td><td>14m ago</td><td><span class="badge ok">Protected</span></td></tr>
            <tr><td>Office-Router-02</td><td>Network</td><td>1h ago</td><td><span class="badge warn">Review</span></td></tr>
            <tr><td>Backup-NAS</td><td>Storage</td><td>3h ago</td><td><span class="badge ok">Protected</span></td></tr>
          </tbody>
        </table>
      </div>
    </main>
  </div>`;
}

function pageAdminDashboard(){
  const name = state.userName || 'Admin';
  return `
  <div class="dash-shell">
    ${dashSidebar('admin','overview')}
    <main class="dash-main">
      <div class="dash-head reveal">
        <div><h1>Admin Console — ${name.split(' ')[0]}</h1><p>Full visibility across all organization accounts and infrastructure.</p></div>
        <button class="btn btn-primary" data-fake="learn">Generate report</button>
      </div>
      <div class="dash-cards reveal">
        <div class="dash-card"><div class="top"><div class="ic">${icon('users')}</div><span class="trend">+18</span></div><div class="val">340</div><div class="lbl">Total org accounts</div></div>
        <div class="dash-card"><div class="top"><div class="ic">${icon('server')}</div><span class="trend">+126</span></div><div class="val">4,210</div><div class="lbl">Protected endpoints</div></div>
        <div class="dash-card"><div class="top"><div class="ic">${icon('alert')}</div><span class="trend">-12</span></div><div class="val">7</div><div class="lbl">Active critical alerts</div></div>
        <div class="dash-card"><div class="top"><div class="ic">${icon('bolt')}</div><span class="trend">38ms</span></div><div class="val">99.98%</div><div class="lbl">Platform uptime</div></div>
      </div>
      <div class="dash-panels reveal">
        <div class="dash-panel">
          <h3>Threats blocked (7 days)</h3>
          <div class="mini-chart">
            ${[55,70,40,85,60,95,75].map((h,i)=>`<div class="bar" style="height:${h}%; animation-delay:${i*0.06}s"></div>`).join('')}
          </div>
        </div>
        <div class="dash-panel">
          <h3>System events</h3>
          <div class="activity-row"><span class="dot bad"></span><span class="txt">Brute-force attempt blocked — Node 14</span><span class="time">5m ago</span></div>
          <div class="activity-row"><span class="dot ok"></span><span class="txt">Compliance scan passed — all regions</span><span class="time">42m ago</span></div>
          <div class="activity-row"><span class="dot warn"></span><span class="txt">Cert expiring in 7 days — gateway-eu</span><span class="time">2h ago</span></div>
          <div class="activity-row"><span class="dot ok"></span><span class="txt">New client onboarded: Orbix Systems</span><span class="time">5h ago</span></div>
        </div>
      </div>
      <div class="dash-panel reveal" style="margin-top:20px;">
        <h3>Recent user accounts</h3>
        <table class="dash-table">
          <thead><tr><th>Name</th><th>Role</th><th>Org</th><th>Status</th></tr></thead>
          <tbody>
            <tr><td>Priya Ramaswamy</td><td>CISO</td><td>Velocira Tech</td><td><span class="badge ok">Active</span></td></tr>
            <tr><td>Arun Raj</td><td>Engineer</td><td>Stackly Internal</td><td><span class="badge ok">Active</span></td></tr>
            <tr><td>Kavin S</td><td>Analyst</td><td>Northgate</td><td><span class="badge warn">Pending</span></td></tr>
            <tr><td>Divya M</td><td>Admin</td><td>Halobank</td><td><span class="badge bad">Suspended</span></td></tr>
          </tbody>
        </table>
      </div>
    </main>
  </div>`;
}

/* ============ 404 — ATTRACTIVE ============ */
function page404(){
  return `
  <div class="error-page">
    <div class="error-rings">
      <div class="error-ring r1"></div>
      <div class="error-ring r2"></div>
      <div class="error-ring r3"></div>
      <div class="error-ring r4"></div>
    </div>
    <div class="error-scanline"></div>
    <div class="error-content">
      <div class="error-shield">
        <svg width="60" height="70" viewBox="0 0 60 70" fill="none">
          <defs><linearGradient id="e404g" x1="0" y1="0" x2="60" y2="70" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#d4a017"/><stop offset="1" stop-color="#f0c040"/></linearGradient></defs>
          <path d="M30 2L4 12v22c0 20 11.6 37.8 26 42C44.4 71.8 56 54 56 34V12L30 2z" stroke="url(#e404g)" stroke-width="2.5" fill="rgba(212,160,23,0.08)" stroke-linejoin="round"/>
          <path d="M20 36l7 7 14-15" stroke="url(#e404g)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
      <div class="error-code">404</div>
      <h2>Page Not Found</h2>
      <p>This page didn't make it past the firewall. It may have been moved, removed, or never existed. Let's get you back to safety.</p>
      <div class="error-actions">
        <button class="btn btn-gold" id="goHomeBtn">${icon('shield')} Back to Home</button>
      </div>
    </div>
  </div>`;
}