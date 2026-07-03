/* ================================================================
   STACKLY CYBERSECURITY — Main App
   Fixes: mobile scroll lock, goBack skips 404, all routing clean
   ================================================================ */

var state = {current:'home', history:['home'], userName:'', userRole:'', prevPage:'home'};

var PAGE_BUILDERS = {
  'home':pageHome, 'services':pageServices, 'solutions':pageSolutions,
  'pricing':pagePricing, 'about':pageAbout, 'blog':pageBlog, 'contact':pageContact,
  'login':pageLogin, 'signup':pageSignup,
  'user-dashboard':pageUserDashboard, 'admin-dashboard':pageAdminDashboard,
  '404':page404
};

var app = document.getElementById('app');

/* ============================================================
   SCROLL FIX: always unlock body scroll on every render
   ============================================================ */
function unlockScroll(){
  document.body.style.overflow = '';
  document.body.style.position = '';
  document.documentElement.style.overflow = '';
}

/* ============================================================
   MOBILE DRAWER
   ============================================================ */
function initMobileDrawer(){
  var toggle  = document.getElementById('mobToggle');
  var drawer  = document.getElementById('mobDrawer');
  var overlay = document.getElementById('mobOverlay');
  if(!toggle || !drawer || !overlay) return;

  function openDrawer(){
    drawer.classList.add('open');
    overlay.classList.add('open');
    toggle.classList.add('open');
    /* DO NOT lock body scroll — page content should still scroll behind overlay */
  }
  function closeDrawer(){
    drawer.classList.remove('open');
    overlay.classList.remove('open');
    toggle.classList.remove('open');
    unlockScroll(); /* ensure scroll is always restored */
  }

  toggle.onclick = function(){ drawer.classList.contains('open') ? closeDrawer() : openDrawer(); };
  overlay.onclick = closeDrawer;

  drawer.querySelectorAll('a[data-route]').forEach(function(el){
    el.onclick = function(e){
      e.preventDefault();
      closeDrawer();
      var route = el.dataset.route;
      setTimeout(function(){ navigate(route); }, 60);
    };
  });
}

/* ============================================================
   POPUP (auth)
   ============================================================ */
function authPopup(iconEmoji, title, message){
  var ex = document.getElementById('authPopupOverlay');
  if(ex) ex.parentNode.removeChild(ex);

  if(!document.getElementById('apStyles')){
    var s = document.createElement('style');
    s.id = 'apStyles';
    s.textContent = '@keyframes apFI{from{opacity:0}to{opacity:1}}@keyframes apSI{from{opacity:0;transform:translateY(-14px)}to{opacity:1;transform:translateY(0)}}';
    document.head.appendChild(s);
  }

  var ov = document.createElement('div');
  ov.id = 'authPopupOverlay';
  ov.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:99999;background:rgba(4,8,16,0.92);display:flex;align-items:center;justify-content:center;padding:20px;animation:apFI .2s ease;';

  var bx = document.createElement('div');
  bx.style.cssText = 'background:#0b1225;border:1px solid rgba(220,180,60,0.45);border-radius:18px;padding:40px 32px;max-width:400px;width:100%;text-align:center;box-shadow:0 40px 80px rgba(0,0,0,0.6);animation:apSI .28s ease;';

  var ico = document.createElement('div');
  ico.style.cssText = 'font-size:48px;margin-bottom:14px;line-height:1;';
  ico.textContent = iconEmoji;

  var ttl = document.createElement('h3');
  ttl.style.cssText = "font-family:'Cinzel',serif;font-size:19px;font-weight:700;margin-bottom:10px;color:#f0f4ff;";
  ttl.textContent = title;

  var msg = document.createElement('p');
  msg.style.cssText = 'font-size:14px;color:#9aa8c8;line-height:1.7;margin-bottom:26px;';
  msg.textContent = message;

  var btn = document.createElement('button');
  btn.style.cssText = "padding:12px 36px;background:linear-gradient(135deg,#d4a017,#f0c040);color:#04060d;border:none;border-radius:8px;font-weight:700;font-size:14px;cursor:pointer;font-family:'Raleway',sans-serif;letter-spacing:0.05em;text-transform:uppercase;transition:transform .2s;";
  btn.textContent = 'Got it';
  btn.onclick = function(){ document.body.removeChild(ov); };
  btn.onmouseover = function(){ btn.style.transform='translateY(-2px)'; };
  btn.onmouseout  = function(){ btn.style.transform=''; };

  bx.appendChild(ico); bx.appendChild(ttl); bx.appendChild(msg); bx.appendChild(btn);
  ov.appendChild(bx);
  document.body.appendChild(ov);
  ov.onclick = function(e){ if(e.target===ov) document.body.removeChild(ov); };
}

/* ============================================================
   LOADER
   ============================================================ */
function showLoader(cb){
  var loader = document.getElementById('page-loader');
  var fill   = loader.querySelector('.loader-bar-fill');
  loader.classList.remove('hidden');
  fill.style.animation = 'none';
  void fill.offsetWidth;
  fill.style.animation = null;
  setTimeout(function(){
    cb();
    setTimeout(function(){ loader.classList.add('hidden'); }, 250);
  }, 600);
}

/* ============================================================
   RENDER
   ============================================================ */
function renderHeaderFooter(route){
  var isDash = (route==='user-dashboard' || route==='admin-dashboard');
  document.getElementById('headerSlot').innerHTML = isDash ? '' : headerHTML(route);
  document.getElementById('footerSlot').innerHTML = isDash ? '' : footerHTML();
  if(!isDash) initMobileDrawer();
}

function render(route, opts){
  opts = opts || {};
  unlockScroll(); /* ALWAYS unlock scroll on every page render */

  var builder = PAGE_BUILDERS[route] || page404;
  var actual  = PAGE_BUILDERS[route] ? route : '404';
  state.current = actual;
  if(opts.name) state.userName = opts.name;
  if(opts.role) state.userRole = opts.role;

  renderHeaderFooter(actual);
  app.innerHTML = '<div class="page" id="pageWrap">' + builder() + '</div>';
  window.scrollTo({top:0, behavior:'instant' in window ? 'instant' : 'auto'});

  bindAllRoutes();
  pageSpecificInit(actual);
  initReveal();
  initFaq();
  initPriceSwitch();
}

/* ============================================================
   NAVIGATE
   ============================================================ */
function navigate(route, opts, pushHistory){
  opts = opts || {};
  if(pushHistory === undefined) pushHistory = true;

  /* Every time we navigate to ANY real page, record it as "from" page */
  if(route !== '404' && PAGE_BUILDERS[route]){
    state.prevPage = state.current; /* save where we ARE before moving */
    if(pushHistory && route !== state.current){
      state.history.push(route);
    }
  }

  showLoader(function(){ render(route, opts); });
  if(location.hash !== '#' + route){
    history.pushState({route:route}, '', '#' + route);
  }
}

/* ============================================================
   GO BACK — returns to the last REAL page before 404
   ============================================================ */
function goBack(){
  /* prevPage = the page we were on BEFORE the current page */
  /* When on 404: current = '404', prevPage = e.g. 'services' */
  var dest = state.prevPage;
  if(!dest || !PAGE_BUILDERS[dest] || dest === '404'){
    dest = 'home';
  }
  showLoader(function(){ render(dest); });
  if(location.hash !== '#' + dest){
    history.pushState({route:dest}, '', '#' + dest);
  }
}

/* ============================================================
   FULL RELOAD (logo click)
   ============================================================ */
function fullPageReload(){
  unlockScroll();
  var loader = document.getElementById('page-loader');
  loader.classList.remove('hidden');
  setTimeout(function(){
    window.location.hash = '';
    state.history = ['home'];
    render('home');
    setTimeout(function(){ loader.classList.add('hidden'); }, 300);
  }, 900);
}

/* ============================================================
   TOAST
   ============================================================ */
function showToast(msg){
  var t = document.getElementById('appToast');
  if(!t){
    t = document.createElement('div');
    t.id = 'appToast';
    t.className = 'toast';
    document.body.appendChild(t);
  }
  t.innerHTML = '<span style="color:var(--gold)">✓</span> <span>' + msg + '</span>';
  t.classList.add('show');
  clearTimeout(t._t);
  t._t = setTimeout(function(){ t.classList.remove('show'); }, 2800);
}

/* ============================================================
   BIND ALL ROUTES — single function, catches everything
   ============================================================ */
function bindAllRoutes(){
  /* Logo → home reload */
  document.querySelectorAll('[data-logo-home]').forEach(function(el){
    el.onclick = function(e){ e.preventDefault(); fullPageReload(); };
  });

  /* Every element with data-route (except mob-drawer — handled in initMobileDrawer) */
  document.querySelectorAll('[data-route]').forEach(function(el){
    /* Skip mob-drawer items (they have their own handlers) */
    if(el.closest('#mobDrawer')) return;
    el.onclick = function(e){
      e.preventDefault();
      navigate(el.dataset.route);
    };
  });

  /* Every element with data-fake → 404 */
  document.querySelectorAll('[data-fake]').forEach(function(el){
    el.onclick = function(e){ e.preventDefault(); navigate('404'); };
  });
}
/* Keep old name as alias so auth.js can call it */
var bindGlobalDelegation = bindAllRoutes;

/* ============================================================
   PAGE-SPECIFIC INIT
   ============================================================ */
function pageSpecificInit(route){
  if(route === 'login')  initLoginPage();
  if(route === 'signup') initSignupPage();

  if(route === '404'){
    var gh = document.getElementById('goHomeBtn');
    var gb = document.getElementById('goBackBtn');
    /* goHomeBtn always goes to home */
    if(gh) gh.onclick = function(e){ e.preventDefault(); navigate('home'); };
    /* goBackBtn finds last real page viewed */
    if(gb) gb.onclick = function(e){ e.preventDefault(); goBack(); };
  }

  if(route === 'user-dashboard' || route === 'admin-dashboard'){
    var lb = document.getElementById('logoutBtn');
    if(lb) lb.onclick = function(){
      showToast('Logged out successfully');
      setTimeout(function(){ navigate('home'); }, 350);
    };
  }

  if(route === 'contact'){
    bindFieldSanitizers(document);
    var form = document.getElementById('contactForm');
    if(form){
      form.addEventListener('submit', function(e){
        e.preventDefault();
        var nf = document.getElementById('cName');
        var pf = document.getElementById('cPhone');
        var ef = document.getElementById('cEmail');
        var ok = true;
        var nOk = Validate.name(nf.value);   setFieldError(nf.closest('.field'), !nOk); ok = ok && nOk;
        var pOk = Validate.phone(pf.value);  setFieldError(pf.closest('.field'), !pOk); ok = ok && pOk;
        var eOk = Validate.email(ef.value);  setFieldError(ef.closest('.field'), !eOk); ok = ok && eOk;
        if(!ok) return;
        showToast("Message sent — we'll be in touch soon!");
        form.reset();
      });
    }
  }
}

/* ============================================================
   HELPERS
   ============================================================ */
function initFaq(){
  document.querySelectorAll('.faq-item').forEach(function(item){
    item.onclick = function(){
      var was = item.classList.contains('open');
      item.parentElement.querySelectorAll('.faq-item').forEach(function(i){
        i.classList.remove('open');
        i.querySelector('.faq-a').style.maxHeight = null;
      });
      if(!was){
        item.classList.add('open');
        var a = item.querySelector('.faq-a');
        a.style.maxHeight = (a.scrollHeight + 40) + 'px';
      }
    };
  });
}

function initPriceSwitch(){
  var sw = document.getElementById('priceSwitch');
  if(sw) sw.onclick = function(){ sw.classList.toggle('on'); };
}

function initReveal(){
  var els = document.querySelectorAll('.reveal');
  if(!window.IntersectionObserver){ els.forEach(function(el){ el.classList.add('in'); }); return; }
  var obs = new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(en.isIntersecting){ en.target.classList.add('in'); obs.unobserve(en.target); }
    });
  }, {threshold:0.08});
  els.forEach(function(el){ obs.observe(el); });
}

/* ============================================================
   BOOT
   ============================================================ */
window.addEventListener('popstate', function(){
  var route = (location.hash || '#home').slice(1);
  unlockScroll();
  render(PAGE_BUILDERS[route] ? route : '404');
});

window.addEventListener('DOMContentLoaded', function(){
  unlockScroll();
  var initial = (location.hash || '#home').slice(1);
  var route   = PAGE_BUILDERS[initial] ? initial : 'home';
  state.history = [route];
  var loader = document.getElementById('page-loader');
  setTimeout(function(){
    render(route);
    setTimeout(function(){ loader.classList.add('hidden'); }, 350);
  }, 900);
});