/* Shield SVG matching SentinelSafe reference */
const SHIELD_SVG = `<svg class="shield-svg" viewBox="0 0 280 320" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="sg1" x1="0" y1="0" x2="280" y2="320" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#d4a017"/>
      <stop offset="0.5" stop-color="#f0c040"/>
      <stop offset="1" stop-color="#d4a017"/>
    </linearGradient>
    <linearGradient id="sg2" x1="0" y1="0" x2="280" y2="320" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#3b82f6" stop-opacity="0.3"/>
      <stop offset="1" stop-color="#22d3ee" stop-opacity="0.1"/>
    </linearGradient>
    <filter id="sglow"><feGaussianBlur stdDeviation="4" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  </defs>
  <!-- outer shield body fill -->
  <path d="M140 8L20 52v90c0 78 54.4 148.8 120 168C206 290 260 219.2 260 142V52L140 8z" fill="url(#sg2)"/>
  <!-- outer shield border -->
  <path d="M140 8L20 52v90c0 78 54.4 148.8 120 168C206 290 260 219.2 260 142V52L140 8z" stroke="url(#sg1)" stroke-width="3" fill="none" filter="url(#sglow)"/>
  <!-- inner shield -->
  <path d="M140 36L46 72v70c0 60 41.8 113.4 94 128 52.2-14.6 94-68 94-128V72L140 36z" stroke="url(#sg1)" stroke-width="1.5" fill="rgba(212,160,23,0.04)"/>
  <!-- checkmark -->
  <path d="M96 162l30 30 58-62" stroke="url(#sg1)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" filter="url(#sglow)"/>
  <!-- decorative dots -->
  <circle cx="140" cy="80" r="4" fill="#d4a017" opacity="0.6"/>
  <circle cx="76" cy="110" r="3" fill="#d4a017" opacity="0.4"/>
  <circle cx="204" cy="110" r="3" fill="#d4a017" opacity="0.4"/>
</svg>`;

/* ============ HOME ============ */
function pageHome(){
  return `
  <section class="hero">
    <div class="hero-bg">
      <img src="lock-network.webp" alt="Cybersecurity network" width="1440" height="900">
    </div>
    <div class="hero-content">
      <div class="container">
        <div class="hero-grid">
          <div class="hero-copy reveal">
            <span class="eyebrow">Enterprise Threat Protection</span>
            <h1>Secure Your<br><span class="grad-gold">Digital World</span><br>Effectively</h1>
            <p>Advanced cybersecurity solutions to protect your personal and business data from cyber threats — powered by AI-driven intelligence.</p>
            <div class="hero-actions">
              <button class="btn btn-gold" data-route="signup">Get Started</button>
              <button class="btn btn-ghost" data-fake="learn">Discover More</button>
            </div>
            <div class="hero-stats">
              <div class="hero-stat"><div class="num">12.4K+</div><div class="lbl">Threats blocked daily</div></div>
              <div class="hero-stat"><div class="num">99.98%</div><div class="lbl">Uptime guarantee</div></div>
              <div class="hero-stat"><div class="num">340+</div><div class="lbl">Enterprise clients</div></div>
            </div>
          </div>
          <div class="hero-shield reveal">
            <div class="shield-wrap">
              ${SHIELD_SVG}
              <div class="shield-ring r1"></div>
              <div class="shield-ring r2"></div>
              <div class="shield-ring r3"></div>
              <div class="floating-card fc1" style="top:5%;left:-20%;">
                <span class="dot"></span>Threat neutralised
              </div>
              <div class="floating-card fc2" style="bottom:18%;right:-22%;">
                <span class="dot"></span>256-bit active
              </div>
              <div class="floating-card fc3" style="bottom:2%;left:-15%;">
                <span class="dot warn"></span>2 alerts reviewed
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section-tight">
    <div class="container">
      <div class="trust-strip">
        <span>Trusted by security teams at</span>
        <div class="trust-logos">
          <div>NORTHGATE</div><div>VELOCIRA</div><div>ORBIX</div><div>PRIMECORE</div><div>HALOBANK</div>
        </div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="section-head center reveal">
        <span class="eyebrow">Core Capabilities</span>
        <h2>Comprehensive Protection<br>Against <span class="grad-gold">Cyberthreats</span></h2>
        <p>From perimeter to endpoint, Stackly watches every signal so your team can focus on building — not firefighting.</p>
      </div>
      <div class="feature-grid">
        <div class="feature-card reveal">
          <div class="feature-icon">${icon('lock')}</div>
          <h3>Protect Your Privacy</h3>
          <p>End-to-end encryption and granular access controls keep your sensitive data unreadable to anyone without authorisation.</p>
          <button class="feature-link" data-fake="learn">Learn More</button>
        </div>
        <div class="feature-card featured-card reveal">
          <div class="feature-icon">${icon('radar')}</div>
          <h3>Real-Time Threat Defense</h3>
          <p>AI-driven anomaly detection scans every packet in real time, neutralising threats before they reach your critical systems.</p>
          <button class="feature-link" data-fake="learn">Learn More</button>
        </div>
        <div class="feature-card reveal">
          <div class="feature-icon">${icon('shield')}</div>
          <h3>Secure Your Identity</h3>
          <p>Adaptive MFA, SSO, and zero-trust policies ensure only verified identities access your infrastructure — on any device.</p>
          <button class="feature-link" data-fake="learn">Learn More</button>
        </div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="split reveal">
        <div class="split-visual">
          <img src="ml-brain.webp" alt="AI-powered threat intelligence" width="600" height="700">
        </div>
        <div class="split-copy">
          <span class="eyebrow">Intelligence Engine</span>
          <h2>Threat models that learn faster than attackers adapt</h2>
          <p>Our detection engine processes billions of signals daily, building a behavioural baseline unique to your organisation so it can spot what's truly abnormal.</p>
          <div class="check-list">
            <div class="check-item"><span class="ic">${icon('check')}</span><p><strong>Adaptive baselines</strong> — learns normal behaviour per user, device and service.</p></div>
            <div class="check-item"><span class="ic">${icon('check')}</span><p><strong>Predictive scoring</strong> — ranks risk before damage occurs, not after.</p></div>
            <div class="check-item"><span class="ic">${icon('check')}</span><p><strong>Self-tuning rules</strong> — false positives drop automatically over time.</p></div>
          </div>
          <button class="btn btn-gold" data-fake="learn">Explore the Engine</button>
        </div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="stats-band reveal">
        <div class="stat-cell"><div class="num">4.2M</div><div class="lbl">Endpoints protected</div></div>
        <div class="stat-cell"><div class="num">20+</div><div class="lbl">Years combined experience</div></div>
        <div class="stat-cell"><div class="num">182</div><div class="lbl">Countries covered</div></div>
        <div class="stat-cell"><div class="num">24/7</div><div class="lbl">SOC monitoring</div></div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="split reverse reveal">
        <div class="split-visual">
          <img src="stealth-laptop.webp" alt="Stealth mode protection" width="600" height="700">
        </div>
        <div class="split-copy">
          <span class="eyebrow">Maximum Security for All Devices</span>
          <h2>Invisible to attackers, visible to you</h2>
          <p>Stackly's stealth-mode agents run silently on endpoints, gathering forensic-grade telemetry without tipping off intruders performing reconnaissance.</p>
          <div class="check-list">
            <div class="check-item"><span class="ic">${icon('check')}</span><p>Keep your family safe online from hackers and advanced threats.</p></div>
            <div class="check-item"><span class="ic">${icon('check')}</span><p>Protect your business data and transactions with enterprise-level security.</p></div>
            <div class="check-item"><span class="ic">${icon('check')}</span><p>Access secure private servers and encrypted tunnels from anywhere.</p></div>
          </div>
          <button class="btn btn-gold" data-fake="learn">See How It Works</button>
        </div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="testimonial-card reveal">
        <div class="quote-mark">"</div>
        <p>Stackly cut our mean time to detection from 6 hours to under 4 minutes. It's the first security platform our engineers actually trust.</p>
        <div class="testimonial-author">
          <div class="author-avatar"></div>
          <div><div class="author-name">Priya Ramaswamy</div><div class="author-role">CISO, Velocira Technologies</div></div>
        </div>
      </div>
    </div>
  </section>


  <section class="section">
    <div class="container">
      <div class="section-head center reveal">
        <span class="eyebrow">Why Choose Stackly</span>
        <h2>Everything your security team needs, <span class="grad-gold">nothing it doesn't</span></h2>
      </div>
      <div class="feature-grid">
        <div class="feature-card reveal">
          <div class="feature-icon">${icon('bolt')}</div>
          <h3>Automated Response</h3>
          <p>Pre-built playbooks isolate compromised systems automatically, cutting mean time to respond from hours to seconds without analyst intervention.</p>
          <button class="feature-link" data-fake="learn">Learn More</button>
        </div>
        <div class="feature-card featured-card reveal">
          <div class="feature-icon">${icon('cloud')}</div>
          <h3>Cloud-Native Protection</h3>
          <p>Secure containers, serverless functions, and storage buckets across AWS, Azure, and GCP from a single unified console with zero agent overhead.</p>
          <button class="feature-link" data-fake="learn">Learn More</button>
        </div>
        <div class="feature-card reveal">
          <div class="feature-icon">${icon('eye')}</div>
          <h3>24/7 SOC Monitoring</h3>
          <p>A dedicated security operations centre watches your infrastructure around the clock with escalation paths that trigger in under 4 minutes.</p>
          <button class="feature-link" data-fake="learn">Learn More</button>
        </div>
      </div>
    </div>
  </section>

  <section class="section" style="background:linear-gradient(180deg,transparent,rgba(212,160,23,0.03),transparent);">
    <div class="container">
      <div class="section-head center reveal">
        <span class="eyebrow">Security Certifications</span>
        <h2>Compliance built in, <span class="grad-gold">not bolted on</span></h2>
        <p>Stackly maps every control to the standards your auditors expect, so you're always ready — not just during audit season.</p>
      </div>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:20px;" class="reveal">
        ${['SOC 2 Type II','ISO 27001','GDPR Ready','HIPAA Aligned','PCI DSS','NIST CSF','CIS Controls','CCPA Ready'].map((c,i)=>`
        <div class="panel" style="padding:24px 20px;text-align:center;">
          <div style="font-size:28px;margin-bottom:10px;">${['🛡️','📋','🇪🇺','🏥','💳','🔬','⚙️','🔒'][i]}</div>
          <div style="font-family:var(--font-head);font-size:14px;color:var(--text-0);">${c}</div>
        </div>`).join('')}
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="cta-band reveal">
        <h2>Ready to lock down your infrastructure?</h2>
        <p>Start a free 14-day trial. No credit card, no commitment — full visibility from day one.</p>
        <div class="cta-actions">
          <button class="btn btn-gold" data-route="signup">Create Free Account</button>
          <button class="btn btn-ghost" data-fake="learn">Talk to Sales</button>
        </div>
      </div>
    </div>
  </section>`;
}

/* ============ SERVICES ============ */
function pageServices(){
  return `
  <section class="page-hero">
    <div class="container">
      <div class="breadcrumb"><button data-route="home">Home</button> / Services</div>
      <span class="eyebrow">What We Offer</span>
      <h1>Security services built for <span class="grad-gold">modern infrastructure</span></h1>
      <p>From managed detection to compliance audits, Stackly's services team extends your security capability without extending headcount.</p>
    </div>
  </section>
  <section class="section">
    <div class="container">
      <div class="content-cols">
        <div class="icon-card reveal"><div class="feature-icon">${icon('radar')}</div><h3>Managed Detection & Response</h3><p>A dedicated analyst team watches your environment 24/7, triaging alerts and responding to confirmed threats within minutes.</p></div>
        <div class="icon-card reveal"><div class="feature-icon">${icon('server')}</div><h3>Network Security Architecture</h3><p>We design segmented, zero-trust network topologies that contain breaches before they reach critical systems.</p></div>
        <div class="icon-card reveal"><div class="feature-icon">${icon('cloud')}</div><h3>Cloud Security Posture</h3><p>Continuous configuration scanning across AWS, Azure, and GCP catches misconfigurations before attackers find them.</p></div>
        <div class="icon-card reveal"><div class="feature-icon">${icon('database')}</div><h3>Data Loss Prevention</h3><p>Policy-driven controls track sensitive data movement and block unauthorised exfiltration in real time.</p></div>
        <div class="icon-card reveal"><div class="feature-icon">${icon('key')}</div><h3>Identity & Access Management</h3><p>Adaptive MFA, single sign-on, and least-privilege access policies enforced across every connected service.</p></div>
        <div class="icon-card reveal"><div class="feature-icon">${icon('file')}</div><h3>Compliance & Audit Readiness</h3><p>Pre-mapped controls for SOC 2, ISO 27001, and GDPR shorten audit cycles from months to weeks.</p></div>
      </div>
    </div>
  </section>
  <section class="section">
    <div class="container">
      <div class="split reveal">
        <div class="split-visual"><img src="vpn-laptop.webp" alt="Encrypted VPN service" width="600" height="700"></div>
        <div class="split-copy">
          <span class="eyebrow">Managed VPN & Encryption</span>
          <h2>Encrypted tunnels for every team, every device</h2>
          <p>Stackly's managed VPN service routes all traffic through hardened, geographically distributed nodes, keeping remote teams as protected as anyone on-site.</p>
          <div class="check-list">
            <div class="check-item"><span class="ic">${icon('check')}</span><p><strong>Split tunnelling controls</strong> for performance-sensitive workloads.</p></div>
            <div class="check-item"><span class="ic">${icon('check')}</span><p><strong>Kill-switch enforcement</strong> prevents any unencrypted leakage.</p></div>
          </div>
          <button class="btn btn-gold" data-fake="learn">Request a Demo</button>
        </div>
      </div>
    </div>
  </section>

  <section class="section" style="background:linear-gradient(180deg,transparent,rgba(212,160,23,0.03),transparent);">
    <div class="container">
      <div class="section-head center reveal">
        <span class="eyebrow">Incident Response Timeline</span>
        <h2>From alert to <span class="grad-gold">all-clear in minutes</span></h2>
      </div>
      <div class="process-list reveal">
        <div class="process-item">
          <div class="process-num">00:00</div>
          <div><h3>Anomaly Detected</h3><p>Our AI engine flags an unusual access pattern across 3 endpoints, cross-correlates with known threat signatures, and creates a high-priority alert.</p></div>
        </div>
        <div class="process-item">
          <div class="process-num">00:38</div>
          <div><h3>SOC Analyst Engaged</h3><p>A human analyst reviews the alert, confirms it as a credential stuffing attempt, and begins the containment playbook.</p></div>
        </div>
        <div class="process-item">
          <div class="process-num">01:12</div>
          <div><h3>Automatic Isolation</h3><p>Affected accounts are suspended, active sessions are terminated, and network segments are micro-isolated — all without manual commands.</p></div>
        </div>
        <div class="process-item">
          <div class="process-num">04:50</div>
          <div><h3>Client Notified</h3><p>A full incident report is delivered to your security team with root cause, blast radius, and recommended remediation steps.</p></div>
        </div>
        <div class="process-item">
          <div class="process-num">24:00</div>
          <div><h3>Post-Incident Review</h3><p>Stackly's team delivers a written post-mortem with rule updates to prevent recurrence of the same attack vector.</p></div>
        </div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="cta-band reveal">
        <h2>Need a custom security engagement?</h2>
        <p>Our team scopes bespoke assessments for organisations with complex, multi-region infrastructure.</p>
        <div class="cta-actions">
          <button class="btn btn-gold" data-route="contact">Contact Our Team</button>
          <button class="btn btn-ghost" data-fake="learn">Download Brochure</button>
        </div>
      </div>
    </div>
  </section>`;
}

/* ============ SOLUTIONS ============ */
function pageSolutions(){
  return `
  <section class="page-hero">
    <div class="container">
      <div class="breadcrumb"><button data-route="home">Home</button> / Solutions</div>
      <span class="eyebrow">By Use Case</span>
      <h1>Solutions for every stage of your <span class="grad-gold">security maturity</span></h1>
      <p>Whether you're standing up your first SOC or hardening a global footprint, Stackly scales with you.</p>
    </div>
  </section>
  <section class="section">
    <div class="container">
      <div class="split reverse reveal">
        <div class="split-visual"><img src="hero-ai.webp" alt="Startup security solution" width="600" height="700"></div>
        <div class="split-copy">
          <span class="eyebrow">For Growing Teams</span>
          <h2>Startup Shield</h2>
          <p>Get enterprise-grade protection without an enterprise budget. Startup Shield bundles endpoint defence, cloud scanning, and a shared SOC into one predictable monthly plan.</p>
          <div class="check-list">
            <div class="check-item"><span class="ic">${icon('check')}</span><p>Deploys in under an hour across your existing stack.</p></div>
            <div class="check-item"><span class="ic">${icon('check')}</span><p>Flat pricing that scales with seats, not incidents.</p></div>
          </div>
          <button class="btn btn-gold" data-fake="learn">See Startup Shield</button>
        </div>
      </div>
    </div>
  </section>
  <section class="section">
    <div class="container">
      <div class="split reveal">
        <div class="split-visual"><img src="lock-network.webp" alt="Enterprise security" width="600" height="700"></div>
        <div class="split-copy">
          <span class="eyebrow">For Regulated Enterprises</span>
          <h2>Enterprise Fortress</h2>
          <p>Multi-region deployment, dedicated incident response retainers, and a named security architect for organisations operating under strict compliance mandates.</p>
          <div class="check-list">
            <div class="check-item"><span class="ic">${icon('check')}</span><p>Custom SLAs with sub-5-minute response guarantees.</p></div>
            <div class="check-item"><span class="ic">${icon('check')}</span><p>On-premise, hybrid, and air-gapped deployment options.</p></div>
          </div>
          <button class="btn btn-gold" data-fake="learn">See Enterprise Fortress</button>
        </div>
      </div>
    </div>
  </section>
  <section class="section">
    <div class="container">
      <div class="section-head center reveal">
        <span class="eyebrow">Industries</span>
        <h2>Built for sectors where <span class="grad-gold">breaches cost the most</span></h2>
      </div>
      <div class="feature-grid">
        <div class="feature-card reveal"><div class="feature-icon">${icon('database')}</div><h3>Banking & Fintech</h3><p>PCI-DSS aligned controls and real-time fraud signal correlation for payment infrastructure.</p></div>
        <div class="feature-card featured-card reveal"><div class="feature-icon">${icon('shield')}</div><h3>Healthcare</h3><p>HIPAA-ready data handling with patient record access auditing built in by default.</p></div>
        <div class="feature-card reveal"><div class="feature-icon">${icon('cloud')}</div><h3>SaaS & Technology</h3><p>API abuse detection and multi-tenant isolation for platforms serving thousands of customers.</p></div>
      </div>
    </div>
  </section>`;
}

/* ============ PRICING ============ */
function pagePricing(){
  return `
  <section class="page-hero">
    <div class="container">
      <div class="breadcrumb"><button data-route="home">Home</button> / Pricing</div>
      <span class="eyebrow">Simple, Transparent Pricing</span>
      <h1>Plans that scale with your <span class="grad-gold">risk surface</span></h1>
      <p>Every plan includes core threat detection. Upgrade for dedicated response time and compliance tooling.</p>
    </div>
  </section>
  <section class="section">
    <div class="container">
      <div class="pricing-toggle reveal">
        <span style="font-size:14px;color:var(--text-1);">Billed monthly</span>
        <div class="switch" id="priceSwitch"><div class="knob"></div></div>
        <span style="font-size:14px;color:var(--text-1);">Billed yearly <span style="color:var(--gold);font-size:12px;">(save 20%)</span></span>
      </div>
      <div class="pricing-grid reveal">
        <div class="price-card">
          <div class="price-tag">Starter</div>
          <div class="price-amount">₹7,999<span>/mo</span></div>
          <p>For small teams getting their first real security baseline.</p>
          <div class="price-feats">
            <div>${icon('check')} Up to 25 endpoints</div>
            <div>${icon('check')} Real-time threat alerts</div>
            <div>${icon('check')} Email support</div>
            <div>${icon('check')} Weekly security reports</div>
          </div>
          <button class="btn btn-ghost btn-block" data-route="signup">Get Started</button>
        </div>
        <div class="price-card featured">
          <div class="price-tag">Business</div>
          <div class="price-amount">₹24,999<span>/mo</span></div>
          <p>For growing companies that need 24/7 monitoring.</p>
          <div class="price-feats">
            <div>${icon('check')} Up to 250 endpoints</div>
            <div>${icon('check')} 24/7 SOC monitoring</div>
            <div>${icon('check')} Cloud posture management</div>
            <div>${icon('check')} Priority support, 1hr SLA</div>
            <div>${icon('check')} Automated incident response</div>
          </div>
          <button class="btn btn-gold btn-block" data-route="signup">Get Started</button>
        </div>
        <div class="price-card">
          <div class="price-tag">Enterprise</div>
          <div class="price-amount">Custom</div>
          <p>For regulated organisations with complex infrastructure.</p>
          <div class="price-feats">
            <div>${icon('check')} Unlimited endpoints</div>
            <div>${icon('check')} Dedicated security architect</div>
            <div>${icon('check')} Custom compliance mapping</div>
            <div>${icon('check')} On-prem & hybrid deployment</div>
          </div>
          <button class="btn btn-outline-gold btn-block" data-route="contact">Contact Sales</button>
        </div>
      </div>
    </div>
  </section>
  <section class="section">
    <div class="container">
      <div class="section-head center reveal"><span class="eyebrow">FAQ</span><h2>Pricing questions, <span class="grad-gold">answered</span></h2></div>
      <div class="reveal" style="max-width:760px;margin:0 auto;">
        ${faqItem('Can I switch plans later?','Yes — upgrade or downgrade anytime from your dashboard billing settings. Changes prorate automatically against your current cycle.')}
        ${faqItem('Is there a free trial?','Every plan includes a 14-day full-feature trial. No credit card is required to start, and you can cancel anytime during the trial.')}
        ${faqItem('What counts as an endpoint?','Any laptop, server, container, or cloud workload running the Stackly agent counts as one endpoint toward your plan limit.')}
        ${faqItem('Do you offer non-profit discounts?','Yes, registered non-profits receive 30% off any plan. Reach out to our sales team with verification documents to apply.')}
      </div>
    </div>
  </section>`;
}
function faqItem(q,a){return `<div class="faq-item"><div class="faq-q"><span>${q}</span><span class="plus">+</span></div><div class="faq-a"><p>${a}</p></div></div>`;}

/* ============ ABOUT ============ */
function pageAbout(){
  return `
  <section class="page-hero">
    <div class="container">
      <div class="breadcrumb"><button data-route="home">Home</button> / About</div>
      <span class="eyebrow">Our Story</span>
      <h1>Built by engineers who got tired of <span class="grad-gold">breach headlines</span></h1>
      <p>Stackly started in Salem in 2023 with one goal: make enterprise-grade security accessible to teams who don't have an enterprise budget.</p>
    </div>
  </section>
  <section class="section">
    <div class="container">
      <div class="split reveal">
        <div class="split-visual"><img src="ml-brain.webp" alt="Stackly mission" width="600" height="700"></div>
        <div class="split-copy">
          <span class="eyebrow">Our Mission</span>
          <h2>Security shouldn't be a luxury</h2>
          <p>We watched too many growing companies get breached not because they didn't care, but because real protection was priced for enterprises ten times their size. Stackly closes that gap.</p>
          <div class="check-list">
            <div class="check-item"><span class="ic">${icon('check')}</span><p><strong>340+ clients</strong> protected across 18 countries.</p></div>
            <div class="check-item"><span class="ic">${icon('check')}</span><p><strong>Zero major breaches</strong> reported across our managed accounts since 2023.</p></div>
          </div>
        </div>
      </div>
    </div>
  </section>
  <section class="section">
    <div class="container">
      <div class="section-head center reveal"><span class="eyebrow">Leadership</span><h2>The team behind <span class="grad-gold">the platform</span></h2></div>
      <div class="team-grid reveal">
        <div class="team-card"><div class="team-photo">SK</div><h4>Santhosh Kumar</h4><span>Founder & CEO</span></div>
        <div class="team-card"><div class="team-photo">AR</div><h4>Arun Raj</h4><span>Head of Security Engineering</span></div>
        <div class="team-card"><div class="team-photo">MP</div><h4>Meera Pillai</h4><span>VP of Operations</span></div>
        <div class="team-card"><div class="team-photo">VK</div><h4>Vikram Kannan</h4><span>Lead Threat Researcher</span></div>
      </div>
    </div>
  </section>
  <section class="section">
    <div class="container">
      <div class="stats-band reveal">
        <div class="stat-cell"><div class="num">2023</div><div class="lbl">Founded in Salem</div></div>
        <div class="stat-cell"><div class="num">48</div><div class="lbl">Team members</div></div>
        <div class="stat-cell"><div class="num">340+</div><div class="lbl">Clients protected</div></div>
        <div class="stat-cell"><div class="num">18</div><div class="lbl">Countries served</div></div>
      </div>
    </div>
  </section>
  <section class="section">
    <div class="container">
      <div class="cta-band reveal">
        <h2>Want to join the team?</h2>
        <p>We're always looking for engineers who think like attackers.</p>
        <div class="cta-actions"><button class="btn btn-gold" data-fake="learn">View Open Roles</button></div>
      </div>
    </div>
  </section>`;
}

/* ============ BLOG ============ */
function pageBlog(){
  const posts=[
    {tag:'Threat Intel',title:'The rise of AI-generated phishing campaigns',img:'hero-ai.webp',date:'Jun 18, 2026',read:'6 min'},
    {tag:'Cloud Security',title:'Why misconfigured S3 buckets still cause 40% of breaches',img:'lock-network.webp',date:'Jun 9, 2026',read:'5 min'},
    {tag:'Compliance',title:'A practical guide to SOC 2 audit readiness',img:'ml-brain.webp',date:'May 28, 2026',read:'8 min'},
    {tag:'Network',title:'Zero-trust architecture: where most teams get it wrong',img:'vpn-laptop.webp',date:'May 14, 2026',read:'7 min'},
    {tag:'Identity',title:'Adaptive MFA explained: beyond the one-time code',img:'stealth-laptop.webp',date:'Apr 30, 2026',read:'4 min'},
    {tag:'Research',title:'Inside a real incident: from alert to containment in 4 minutes',img:'hero-ai.webp',date:'Apr 11, 2026',read:'9 min'},
  ];
  const cards=posts.map(p=>`
    <div class="blog-card reveal">
      <div class="blog-thumb"><img src="${p.img}" alt="${p.title}" width="400" height="260" loading="lazy"></div>
      <div class="blog-body">
        <span class="blog-tag">${p.tag}</span>
        <h3>${p.title}</h3>
        <p>Field report from the Stackly research team on patterns we're seeing across active client environments.</p>
        <div class="blog-meta"><span>${p.date}</span><span>${p.read} read</span></div>
      </div>
    </div>`).join('');
  return `
  <section class="page-hero">
    <div class="container">
      <div class="breadcrumb"><button data-route="home">Home</button> / Blog</div>
      <span class="eyebrow">Research & Insights</span>
      <h1>Notes from the <span class="grad-gold">security frontline</span></h1>
      <p>Field reports, threat research, and practical guidance from the team defending hundreds of production environments.</p>
    </div>
  </section>
  <section class="section">
    <div class="container"><div class="blog-grid">${cards}</div></div>
  </section>
  <section class="section">
    <div class="container">
      <div class="cta-band reveal">
        <h2>Get threat intel in your inbox</h2>
        <p>One email a week. No fluff — just what's actually targeting companies like yours.</p>
        <div class="cta-actions"><button class="btn btn-gold" data-fake="learn">Subscribe to Digest</button></div>
      </div>
    </div>
  </section>`;
}

/* ============ CONTACT ============ */
function pageContact(){
  return `
  <section class="page-hero">
    <div class="container">
      <div class="breadcrumb"><button data-route="home">Home</button> / Contact</div>
      <span class="eyebrow">Get In Touch</span>
      <h1>Talk to the <span class="grad-gold">Stackly team</span></h1>
      <p>Whether it's a sales question or a live incident, here's how to reach us.</p>
    </div>
  </section>
  <section class="section">
    <div class="container">
      <div class="contact-grid reveal">
        <div>
          <div class="contact-info-card">
            <div class="ic">${icon('pin')}</div>
            <div><h4>Office</h4><p>Chinna Thirupathi, Salem, Tamil Nadu, India</p></div>
          </div>
          <div class="contact-info-card">
            <div class="ic">${icon('shield')}</div>
            <div><h4>24/7 Incident Hotline</h4><p>For active breaches — available around the clock for all managed clients.</p></div>
          </div>
          <div class="contact-info-card">
            <div class="ic">${icon('file')}</div>
            <div><h4>Sales Enquiries</h4><p>Reach out for a custom quote or platform walkthrough with our solutions team.</p></div>
          </div>
        </div>
        <div class="panel" style="padding:36px;">
          <h3 style="font-size:20px;margin-bottom:24px;">Send us a message</h3>
          <form id="contactForm" novalidate>
            <div class="field">
              <label>Full name</label>
              <div class="input-wrap"><input type="text" id="cName" maxlength="16"></div>
              <div class="field-hint">Letters only, max 16 characters.</div>
              <div class="field-error">Name must be letters only (max 16 characters).</div>
            </div>
            <div class="field">
              <label>Phone number</label>
              <div class="input-wrap has-prefix"><span class="input-prefix">+91</span><input type="tel" id="cPhone" maxlength="10"></div>
              <div class="field-hint">Exactly 10 digits, numbers only.</div>
              <div class="field-error">Phone number must be exactly 10 digits.</div>
            </div>
            <div class="field">
              <label>Email address</label>
              <div class="input-wrap"><input type="email" id="cEmail"></div>
              <div class="field-error">Enter a valid email address.</div>
            </div>
            <div class="field">
              <label>Message</label>
              <div class="input-wrap"><textarea id="cMessage" rows="4"></textarea></div>
            </div>
            <button type="submit" class="btn btn-gold btn-block">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  </section>`;
}
