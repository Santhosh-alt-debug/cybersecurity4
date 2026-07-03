/* ============================================================
   AUTH PAGES — Login & Signup
   Fixes: image medium size, no overlapping cards, popup works
   ============================================================ */

function pageLogin(){
  return `
  <div class="auth-wrap">

    <!-- LEFT: image panel — fixed height, contained -->
    <div class="auth-visual">
      <img src="lock-network.webp" alt="Secure login" loading="eager">

      <!-- Floating status cards — carefully positioned to NOT overlap text -->
      <div class="auth-anim">
        <div class="auth-float-card" style="top:12%;left:6%;">
          <span class="afc-dot ok"></span><span>256-bit encryption active</span>
        </div>
        <div class="auth-float-card" style="top:38%;right:5%;">
          <span class="afc-dot warn"></span><span>2 threats blocked today</span>
        </div>
        <div class="auth-float-card" style="top:62%;left:6%;">
          <span class="afc-dot ok"></span><span>VPN tunnel established</span>
        </div>
      </div>

      <!-- Bottom text — strictly in bottom zone, no eyebrow to avoid overlap -->
      <div class="auth-visual-content">
        <h2>Your security posture,<br>one login away</h2>
        <p>Live threat feed, incident history, and your full asset inventory — all in one place.</p>
        <div class="auth-trust">
          <div class="auth-trust-item">${icon('shield')} SOC 2 Certified</div>
          <div class="auth-trust-item">${icon('lock')} End-to-end encrypted</div>
        </div>
      </div>
    </div>

    <!-- RIGHT: form panel -->
    <div class="auth-form-side">
      <div class="auth-box">
        ${logoHTML()}
        <h1>Log in to Stackly</h1>
        <p class="sub">Choose your account type and enter your credentials.</p>

        <div class="role-toggle" id="loginRoleToggle">
          <button type="button" class="active" data-role="user">${icon('user')} User</button>
          <button type="button" data-role="admin">${icon('shieldUser')} Admin</button>
        </div>

        <form id="loginForm" novalidate>
          <div class="field">
            <label>Full name</label>
            <div class="input-wrap">
              <input type="text" id="loginName" maxlength="16" placeholder="Your full name" autocomplete="name">
            </div>
            <div class="field-hint">Letters only, max 16 characters.</div>
            <div class="field-error">Name must be letters only (max 16 characters).</div>
          </div>

          <div class="field">
            <label>Phone number</label>
            <div class="input-wrap has-prefix">
              <span class="input-prefix">+91</span>
              <input type="tel" id="loginPhone" maxlength="10" placeholder="10-digit number" autocomplete="tel">
            </div>
            <div class="field-hint">Exactly 10 digits, numbers only.</div>
            <div class="field-error">Phone number must be exactly 10 digits.</div>
          </div>

          <div class="field">
            <label>Password</label>
            <div class="input-wrap">
              <input type="password" id="loginPassword" placeholder="Your password" autocomplete="current-password">
            </div>
            <div class="field-error">Password must be at least 6 characters.</div>
          </div>

          <div class="field" style="margin-bottom:8px;">
            <label class="checkbox-row">
              <input type="checkbox" id="loginRemember">
              <span>Remember me on this device</span>
            </label>
          </div>

          <div class="form-row" style="margin-bottom:22px;">
            <span></span>
            <button type="button" data-route="404" class="link-accent" style="background:none;border:none;font-size:13.5px;font-weight:700;font-family:inherit;">Forgot password?</button>
          </div>

          <button type="submit" class="btn btn-primary btn-block">
            Log in as <span class="roleWord">User</span>
          </button>
        </form>

        <div class="divider-or">or</div>
        <button class="btn btn-ghost btn-block" data-fake="sso">Continue with SSO</button>
        <div class="auth-switch">
          Don't have an account? <a href="#signup" data-route="signup" class="link-accent">Sign up</a>
        </div>
      </div>
    </div>
  </div>`;
}

/* ============ SIGNUP ============ */
function pageSignup(){
  return `
  <div class="auth-wrap">

    <!-- LEFT: image panel -->
    <div class="auth-visual">
      <img src="ml-brain.webp" alt="Create account" loading="eager">

      <!-- Floating status cards — spaced across top/middle only -->
      <div class="auth-anim">
        <div class="auth-float-card" style="top:10%;left:6%;">
          <span class="afc-dot ok"></span><span>14-day free trial</span>
        </div>
        <div class="auth-float-card" style="top:36%;right:5%;">
          <span class="afc-dot ok"></span><span>No credit card needed</span>
        </div>
        <div class="auth-float-card" style="top:60%;left:6%;">
          <span class="afc-dot ok"></span><span>Deploy in under 1 hour</span>
        </div>
      </div>

      <!-- Bottom content — strictly below all floating cards -->
      <div class="auth-visual-content">
        <span class="eyebrow">Join Stackly</span>
        <h2>Start protecting your<br>infrastructure today</h2>
        <p>Set up in under two minutes. No credit card required for the 14-day trial.</p>
        <div class="auth-trust">
          <div class="auth-trust-item">${icon('shield')} 340+ companies trust us</div>
          <div class="auth-trust-item">${icon('bolt')} Ready in 60 minutes</div>
        </div>
      </div>
    </div>

    <!-- RIGHT: form panel -->
    <div class="auth-form-side">
      <div class="auth-box">
        ${logoHTML()}
        <h1>Create your account</h1>
        <p class="sub">Choose your account type to get started.</p>

        <div class="role-toggle" id="signupRoleToggle">
          <button type="button" class="active" data-role="user">${icon('user')} User</button>
          <button type="button" data-role="admin">${icon('shieldUser')} Admin</button>
        </div>

        <form id="signupForm" novalidate>
          <div class="field">
            <label>Full name</label>
            <div class="input-wrap">
              <input type="text" id="signupName" maxlength="16" placeholder="Your full name" autocomplete="name">
            </div>
            <div class="field-hint">Letters only, max 16 characters.</div>
            <div class="field-error">Name must be letters only (max 16 characters).</div>
          </div>

          <div class="field">
            <label>Phone number</label>
            <div class="input-wrap has-prefix">
              <span class="input-prefix">+91</span>
              <input type="tel" id="signupPhone" maxlength="10" placeholder="10-digit number" autocomplete="tel">
            </div>
            <div class="field-hint">Exactly 10 digits, numbers only.</div>
            <div class="field-error">Phone number must be exactly 10 digits.</div>
          </div>

          <div class="field">
            <label>Email address</label>
            <div class="input-wrap">
              <input type="email" id="signupEmail" placeholder="you@company.com" autocomplete="email">
            </div>
            <div class="field-error">Enter a valid email address.</div>
          </div>

          <div class="field">
            <label>Password</label>
            <div class="input-wrap">
              <input type="password" id="signupPassword" placeholder="Min. 6 characters" autocomplete="new-password">
            </div>
            <div class="field-error">Password must be at least 6 characters.</div>
          </div>

          <div class="field" style="margin-bottom:20px;">
            <label class="checkbox-row">
              <input type="checkbox" id="signupTerms">
              <span>I agree to the
                <button type="button" data-route="404" class="link-accent" style="background:none;border:none;font-weight:700;font-family:inherit;font-size:13.5px;padding:0;">Terms</button>
                &amp;
                <button type="button" data-route="404" class="link-accent" style="background:none;border:none;font-weight:700;font-family:inherit;font-size:13.5px;padding:0;">Privacy Policy</button>
              </span>
            </label>
          </div>

          <button type="submit" class="btn btn-primary btn-block">
            Create <span class="roleWord">User</span> account
          </button>
        </form>

        <div class="auth-switch">
          Already have an account? <a href="#login" data-route="login" class="link-accent">Log in</a>
        </div>
      </div>
    </div>
  </div>`;
}

/* ===== Validators ===== */
const Validate = {
  name(v){     return /^[A-Za-z ]{1,16}$/.test(v.trim()) && v.trim().length > 0; },
  phone(v){    return /^[0-9]{10}$/.test(v.trim()); },
  email(v){    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()); },
  password(v){ return v.length >= 6; }
};

function bindFieldSanitizers(root){
  root.querySelectorAll('input[id*="Name"], input[id*="cName"]').forEach(inp=>{
    inp.addEventListener('input', ()=>{ inp.value = inp.value.replace(/[^A-Za-z ]/g,'').slice(0,16); });
  });
  root.querySelectorAll('input[id*="Phone"], input[id*="cPhone"]').forEach(inp=>{
    inp.addEventListener('input', ()=>{ inp.value = inp.value.replace(/[^0-9]/g,'').slice(0,10); });
  });
}

function setFieldError(el, hasError){ if(el) el.classList.toggle('has-error', hasError); }

function bindRoleToggle(toggleId, formId){
  const toggle = document.getElementById(toggleId);
  if(!toggle) return ()=>'user';
  let role = 'user';
  toggle.querySelectorAll('button').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      toggle.querySelectorAll('button').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      role = btn.dataset.role;
      const word = document.querySelector(`#${formId} .roleWord`);
      if(word) word.textContent = role==='admin' ? 'Admin' : 'User';
    });
  });
  return ()=> role;
}

/* ===== Self-contained popup — no CSS animation dependency, works always ===== */
function authPopup(iconEmoji, title, message){
  // Remove any existing popup first
  var existing = document.getElementById('authPopupOverlay');
  if(existing) existing.parentNode.removeChild(existing);

  // Inject keyframe styles once
  if(!document.getElementById('authPopupStyles')){
    var styleEl = document.createElement('style');
    styleEl.id = 'authPopupStyles';
    styleEl.textContent = [
      '@keyframes apFadeIn{from{opacity:0}to{opacity:1}}',
      '@keyframes apSlideIn{from{opacity:0;transform:translateY(-18px)}to{opacity:1;transform:translateY(0)}}'
    ].join('');
    document.head.appendChild(styleEl);
  }

  // Build overlay
  var overlay = document.createElement('div');
  overlay.id = 'authPopupOverlay';
  overlay.style.position   = 'fixed';
  overlay.style.top        = '0';
  overlay.style.left       = '0';
  overlay.style.right      = '0';
  overlay.style.bottom     = '0';
  overlay.style.zIndex     = '99999';
  overlay.style.background = 'rgba(4,8,16,0.90)';
  overlay.style.display    = 'flex';
  overlay.style.alignItems = 'center';
  overlay.style.justifyContent = 'center';
  overlay.style.padding    = '20px';
  overlay.style.animation  = 'apFadeIn 0.22s ease';

  // Build box
  var box = document.createElement('div');
  box.style.background   = '#0b1225';
  box.style.border       = '1px solid rgba(220,180,60,0.45)';
  box.style.borderRadius = '18px';
  box.style.padding      = '44px 36px';
  box.style.maxWidth     = '400px';
  box.style.width        = '100%';
  box.style.textAlign    = 'center';
  box.style.boxShadow    = '0 40px 80px rgba(0,0,0,0.6), 0 0 50px rgba(212,160,23,0.14)';
  box.style.animation    = 'apSlideIn 0.28s ease';
  box.style.position     = 'relative';

  // Icon
  var ico = document.createElement('div');
  ico.style.fontSize     = '52px';
  ico.style.marginBottom = '16px';
  ico.style.lineHeight   = '1';
  ico.textContent        = iconEmoji;

  // Title
  var ttl = document.createElement('h3');
  ttl.style.fontFamily   = "'Cinzel', serif";
  ttl.style.fontSize     = '20px';
  ttl.style.fontWeight   = '700';
  ttl.style.marginBottom = '12px';
  ttl.style.color        = '#f0f4ff';
  ttl.textContent        = title;

  // Message
  var msg = document.createElement('p');
  msg.style.fontSize     = '14.5px';
  msg.style.color        = '#9aa8c8';
  msg.style.lineHeight   = '1.7';
  msg.style.marginBottom = '28px';
  msg.textContent        = message;

  // OK button
  var btn = document.createElement('button');
  btn.style.display        = 'inline-flex';
  btn.style.alignItems     = 'center';
  btn.style.justifyContent = 'center';
  btn.style.padding        = '12px 36px';
  btn.style.background     = 'linear-gradient(135deg,#d4a017,#f0c040)';
  btn.style.color          = '#04060d';
  btn.style.border         = 'none';
  btn.style.borderRadius   = '8px';
  btn.style.fontWeight     = '700';
  btn.style.fontSize       = '14px';
  btn.style.cursor         = 'pointer';
  btn.style.fontFamily     = "'Raleway', sans-serif";
  btn.style.letterSpacing  = '0.06em';
  btn.style.textTransform  = 'uppercase';
  btn.textContent          = 'Got it';

  btn.onmouseover = function(){ btn.style.transform='translateY(-2px)'; btn.style.boxShadow='0 8px 24px rgba(212,160,23,0.45)'; };
  btn.onmouseout  = function(){ btn.style.transform=''; btn.style.boxShadow=''; };
  btn.onclick     = function(){ document.body.removeChild(overlay); };

  box.appendChild(ico);
  box.appendChild(ttl);
  box.appendChild(msg);
  box.appendChild(btn);
  overlay.appendChild(box);
  document.body.appendChild(overlay);

  // Click outside to close
  overlay.onclick = function(e){ if(e.target===overlay) document.body.removeChild(overlay); };
}

function initLoginPage(){
  bindFieldSanitizers(document);
  const getRole = bindRoleToggle('loginRoleToggle','loginForm');
  const form = document.getElementById('loginForm');
  if(!form) return;

  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const nameField   = document.getElementById('loginName');
    const phoneField  = document.getElementById('loginPhone');
    const passField   = document.getElementById('loginPassword');
    const rememberCb  = document.getElementById('loginRemember');
    let valid = true;

    const nameOk = Validate.name(nameField.value);
    setFieldError(nameField.closest('.field'), !nameOk); valid = valid && nameOk;

    const phoneOk = Validate.phone(phoneField.value);
    setFieldError(phoneField.closest('.field'), !phoneOk); valid = valid && phoneOk;

    const passOk = Validate.password(passField.value);
    setFieldError(passField.closest('.field'), !passOk); valid = valid && passOk;

    if(!valid) return;

    /* POPUP if Remember Me not ticked */
    if(!rememberCb || !rememberCb.checked){
      authPopup('🔒', 'Remember Me Required',
        'Please tick "Remember me on this device" to keep your session secure. This protects your account from unauthorised access.');
      return;
    }

    const role = getRole();
    showToast(`Welcome back, ${nameField.value.trim()}!`);
    setTimeout(()=> navigate(
      role==='admin' ? 'admin-dashboard' : 'user-dashboard',
      {name: nameField.value.trim(), role}
    ), 400);
  });
}

function initSignupPage(){
  bindFieldSanitizers(document);
  const getRole = bindRoleToggle('signupRoleToggle','signupForm');
  const form = document.getElementById('signupForm');
  if(!form) return;

  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const nameField  = document.getElementById('signupName');
    const phoneField = document.getElementById('signupPhone');
    const emailField = document.getElementById('signupEmail');
    const passField  = document.getElementById('signupPassword');
    const termsCb    = document.getElementById('signupTerms');
    let valid = true;

    const nameOk = Validate.name(nameField.value);
    setFieldError(nameField.closest('.field'), !nameOk); valid = valid && nameOk;

    const phoneOk = Validate.phone(phoneField.value);
    setFieldError(phoneField.closest('.field'), !phoneOk); valid = valid && phoneOk;

    const emailOk = Validate.email(emailField.value);
    setFieldError(emailField.closest('.field'), !emailOk); valid = valid && emailOk;

    const passOk = Validate.password(passField.value);
    setFieldError(passField.closest('.field'), !passOk); valid = valid && passOk;

    if(!valid) return;

    /* POPUP if Terms not ticked */
    if(!termsCb || !termsCb.checked){
      authPopup('📋', 'Agreement Required',
        'Please agree to our Terms & Privacy Policy before creating your account. Your data is handled securely and never sold.');
      return;
    }

    showToast('Account created! Please log in to continue.');
    setTimeout(()=> navigate('login'), 400);
  });
}
