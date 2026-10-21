/**
 * Hostinger-themed Server Renewal Suspension System
 * Ensures the Hostinger expiration screen covers all pages seamlessly
 */
(function() {
  function getDisplayDomain() {
    const host = window.location.hostname;
    if (host && host !== 'localhost' && host !== '127.0.0.1' && !host.startsWith('192.168.')) {
      return host;
    }
    return 'giga-fly.com';
  }

  function ensureOverlay() {
    const existingOverlay = document.getElementById('server-renewal-overlay');
    const domainText = getDisplayDomain();

    if (existingOverlay) {
      const domainEl = document.getElementById('hi-display-domain');
      if (domainEl && (!domainEl.textContent || domainEl.textContent === 'gigafly.com' || domainEl.textContent === 'localhost')) {
        domainEl.textContent = domainText;
      }
      return;
    }

    const overlay = document.createElement('div');
    overlay.id = 'server-renewal-overlay';
    overlay.setAttribute('role', 'alertdialog');
    overlay.setAttribute('aria-modal', 'true');

    overlay.innerHTML = `
      <header class="hi-header">
        <div class="hi-header-container">
          <div class="hi-logo-group">
            <svg class="hi-logo-svg" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M16.415 0v7.16l5.785 3.384V2.949L16.415 0ZM1.8 0v11.237h18.815L14.89 8.09l-7.457-.003V3.024L1.8 0Zm14.615 20.894v-5.019l-7.514-.005c.007.033-5.82-3.197-5.82-3.197l19.119.091V24l-5.785-3.106ZM1.8 13.551v7.343l5.633 2.949v-6.988L1.8 13.551Z"/>
            </svg>
            <span class="hi-logo-text">HOSTINGER</span>
          </div>
          <ul class="hi-nav-links">
            <li class="hi-nav-item hi-nav-hide-mobile"><a href="https://www.hostinger.com/web-hosting" target="_blank" rel="noopener">Hosting</a></li>
            <li class="hi-nav-item hi-nav-hide-mobile"><a href="https://www.hostinger.com/domain-name-search" target="_blank" rel="noopener">Domains</a></li>
            <li class="hi-nav-item hi-nav-hide-mobile"><a href="https://www.hostinger.com/email-hosting" target="_blank" rel="noopener">Email</a></li>
            <li class="hi-nav-item hi-nav-hide-mobile"><a href="https://www.hostinger.com/vps-hosting" target="_blank" rel="noopener">VPS</a></li>
            <li class="hi-nav-item">
              <a href="https://hpanel.hostinger.com/" target="_blank" rel="noopener" class="hi-login-btn">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                </svg>
                Login
              </a>
            </li>
          </ul>
        </div>
      </header>

      <main class="hi-main-wrap">
        <div class="hi-main-container">
          <div class="hi-content-col">
            <div class="hi-domain" id="hi-display-domain">${domainText}</div>
            <h1 class="hi-headline">Server Renewal Pending</h1>
            <p class="hi-subtext">Our server package has expired. Please renew the package to restore website services.</p>

            <h2 class="hi-next-title">What's next?</h2>

            <div class="hi-cards-grid">
              <div class="hi-card">
                <div>
                  <h3 class="hi-card-title">Save your server package</h3>
                  <p class="hi-card-desc">Don't lose your website data. Log in to your Hostinger account in order to renew your server package.</p>
                </div>
                <a href="https://hpanel.hostinger.com/" target="_blank" rel="noopener" class="hi-card-link">Renew now</a>
              </div>

              <div class="hi-card">
                <div>
                  <h3 class="hi-card-title">Get a new hosting plan</h3>
                  <p class="hi-card-desc">Use our hosting plan selector to find the ideal cloud resources for your website.</p>
                </div>
                <a href="https://www.hostinger.com/web-hosting" target="_blank" rel="noopener" class="hi-card-link">Explore plans</a>
              </div>
            </div>
          </div>

          <div class="hi-illust-col">
            <img src="assets/hostinger-illustration.jpg" alt="Hostinger Server Expiration Illustration" class="hi-illust-img" />
          </div>
        </div>
      </main>
    `;

    document.body.prepend(overlay);
    document.body.classList.add('sr-lock-scroll');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', ensureOverlay);
  } else {
    ensureOverlay();
  }

  // Prevent background scrolling
  window.addEventListener('scroll', function() {
    window.scrollTo(0, 0);
  }, { passive: false });

  // Keep overlay active across Barba PJAX navigation
  if (window.barba) {
    try {
      window.barba.hooks.after(ensureOverlay);
    } catch(e) {}
  }
})();
