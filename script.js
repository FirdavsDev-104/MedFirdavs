/* ==========================================================================
   MedFirdavs International Hospital — Core UI Engine & Shared Components
   ========================================================================== */

(function () {
  const IS_INNER = /\/pages\//i.test(window.location.pathname);
  const BASE = IS_INNER ? '../' : '';

  window.MedApp = {
    BASE,
    IS_INNER,

    asset(path) {
      if (!path) return '';
      if (path.startsWith('http') || path.startsWith('data:') || path.startsWith('../')) return path;
      return BASE + path;
    },

    pageUrl(pageName) {
      if (pageName === 'index.html') return BASE + 'index.html';
      return (IS_INNER ? '' : 'pages/') + pageName;
    },

    getLang() {
      return window.MedStore.getLang();
    },

    t(key) {
      const lang = this.getLang();
      const dict = window.MED_I18N[lang] || window.MED_I18N.en;
      return dict[key] || window.MED_I18N.en[key] || key;
    },

    loc(obj) {
      if (!obj) return '';
      if (typeof obj === 'string') return obj;
      const lang = this.getLang();
      return obj[lang] || obj.en || Object.values(obj)[0] || '';
    },

    setLanguage(code) {
      const meta = window.MED_LANGUAGES.find(l => l.code === code) || window.MED_LANGUAGES[0];
      window.MedStore.setLang(meta.code);
      document.documentElement.lang = meta.code;
      document.documentElement.dir = meta.dir;
      this.applyTranslations();
      this.renderNavbar();
      this.renderFooter();
      if (typeof window.onMedLanguageChange === 'function') {
        window.onMedLanguageChange(meta.code);
      }
      this.showToast(`${this.t('toastLangChanged')}: ${meta.native}`, 'info');
    },

    applyTranslations() {
      document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        el.textContent = this.t(key);
      });
      document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        el.setAttribute('placeholder', this.t(key));
      });
      document.querySelectorAll('[data-i18n-title]').forEach(el => {
        const key = el.getAttribute('data-i18n-title');
        el.setAttribute('title', this.t(key));
      });
    },

    icon(name) {
      const icons = {
        cross: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
        heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/></svg>',
        calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
        clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
        users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
        shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
        award: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>',
        phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
        search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
        globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
        chevronDown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>',
        menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
        close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
        user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
        check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
        alert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',
        stethoscope: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/><path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4"/><circle cx="20" cy="10" r="2"/></svg>',
        building: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/></svg>',
        mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
        mapPin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
        star: '<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>'
      };
      return icons[name] || icons.cross;
    },

    renderNavbar() {
      const mount = document.getElementById('site-navbar');
      if (!mount) return;

      const currentFile = window.location.pathname.split('/').pop() || 'index.html';
      const active = name => (currentFile === name ? 'active' : '');
      const currentLang = window.MED_LANGUAGES.find(l => l.code === this.getLang()) || window.MED_LANGUAGES[0];
      const patient = window.MedStore.getCurrentPatient();

      const navItems = [
        { file: 'index.html', label: this.t('navHome') },
        { file: 'about.html', label: this.t('navAbout') },
        { file: 'departments.html', label: this.t('navDepartments') },
        { file: 'doctors.html', label: this.t('navDoctors') },
        { file: 'diseases.html', label: this.t('navDiseases') },
        { file: 'appointments.html', label: this.t('navAppointments') },
        { file: 'contact.html', label: this.t('navContact') }
      ];

      mount.innerHTML = `
        <header class="navbar" id="main-navbar">
          <div class="container nav-inner">
            <a class="brand" href="${this.pageUrl('index.html')}">
              <div class="brand-mark">${this.icon('cross')}</div>
              <div class="brand-text">
                <span class="brand-name">${this.t('brandName')}</span>
                <span class="brand-sub">${this.t('brandSub')}</span>
              </div>
            </a>

            <nav class="nav-links" aria-label="Main navigation">
              ${navItems.map(item => `
                <a class="nav-link ${active(item.file)}" href="${this.pageUrl(item.file)}">${item.label}</a>
              `).join('')}
            </nav>

            <div class="nav-actions">
              <div class="lang-dropdown" id="lang-dropdown">
                <button type="button" class="lang-trigger" id="lang-trigger" aria-expanded="false">
                  ${this.icon('globe')}
                  <span>${currentLang.flag}</span>
                  ${this.icon('chevronDown')}
                </button>
                <div class="lang-menu" id="lang-menu" role="menu">
                  ${window.MED_LANGUAGES.map(l => `
                    <button type="button" class="lang-option ${l.code === currentLang.code ? 'active' : ''}" data-lang="${l.code}">
                      <span>${l.native}</span>
                      <span class="lang-code">${l.flag}</span>
                    </button>
                  `).join('')}
                </div>
              </div>

              <a class="btn btn-primary btn-sm" href="${this.pageUrl('patient-portal.html')}">
                ${this.icon('user')}
                <span class="btn-patient-label">${patient ? patient.firstName : this.t('navPatientLogin')}</span>
              </a>

              <button type="button" class="nav-toggle" id="nav-toggle" aria-label="Toggle Menu">
                ${this.icon('menu')}
              </button>
            </div>
          </div>
        </header>

        <div class="mobile-drawer" id="mobile-drawer">
          ${navItems.map(item => `
            <a class="nav-link ${active(item.file)}" href="${this.pageUrl(item.file)}">${item.label}</a>
          `).join('')}
          <a class="nav-link ${active('patient-portal.html')}" href="${this.pageUrl('patient-portal.html')}">
            ${patient ? `${this.t('navPatientPortal')} (${patient.firstName})` : this.t('navPatientLogin')}
          </a>
          <a class="nav-link ${active('admin.html')}" href="${this.pageUrl('admin.html')}">${this.t('navAdmin')}</a>
        </div>
      `;

      // Bind Language Dropdown
      const dd = document.getElementById('lang-dropdown');
      const trigger = document.getElementById('lang-trigger');
      trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = dd.classList.toggle('open');
        trigger.setAttribute('aria-expanded', String(isOpen));
      });
      document.addEventListener('click', (e) => {
        if (!dd.contains(e.target)) {
          dd.classList.remove('open');
          trigger.setAttribute('aria-expanded', 'false');
        }
      });
      dd.querySelectorAll('.lang-option').forEach(btn => {
        btn.addEventListener('click', () => {
          const code = btn.getAttribute('data-lang');
          dd.classList.remove('open');
          this.setLanguage(code);
        });
      });

      // Bind Mobile Drawer
      const toggle = document.getElementById('nav-toggle');
      const drawer = document.getElementById('mobile-drawer');
      toggle.addEventListener('click', () => {
        const open = drawer.classList.toggle('open');
        toggle.innerHTML = open ? this.icon('close') : this.icon('menu');
      });
    },

    renderFooter() {
      const mount = document.getElementById('site-footer');
      if (!mount) return;
      mount.innerHTML = `
        <footer class="footer">
          <div class="container">
            <div class="footer-grid">
              <div>
                <a class="brand" href="${this.pageUrl('index.html')}">
                  <div class="brand-mark">${this.icon('cross')}</div>
                  <div class="brand-text">
                    <span class="brand-name" style="color:#fff;">${this.t('brandName')}</span>
                    <span class="brand-sub" style="color:#6ee7b7;">${this.t('brandSub')}</span>
                  </div>
                </a>
                <p class="mt-2" style="font-size:0.92rem; color:#94a3b8;">${this.t('footerDesc')}</p>
                <div class="social-links">
                  <a class="social-btn" href="#top" aria-label="Facebook">f</a>
                  <a class="social-btn" href="#top" aria-label="Instagram">ig</a>
                  <a class="social-btn" href="#top" aria-label="LinkedIn">in</a>
                  <a class="social-btn" href="#top" aria-label="YouTube">yt</a>
                </div>
              </div>

              <div>
                <h4>${this.t('footerQuickLinks')}</h4>
                <div class="footer-links">
                  <a href="${this.pageUrl('about.html')}">${this.t('navAbout')}</a>
                  <a href="${this.pageUrl('departments.html')}">${this.t('navDepartments')}</a>
                  <a href="${this.pageUrl('doctors.html')}">${this.t('navDoctors')}</a>
                  <a href="${this.pageUrl('diseases.html')}">${this.t('navDiseases')}</a>
                </div>
              </div>

              <div>
                <h4>${this.t('footerServices')}</h4>
                <div class="footer-links">
                  <a href="${this.pageUrl('appointments.html')}">${this.t('navAppointments')}</a>
                  <a href="${this.pageUrl('patient-portal.html')}">${this.t('navPatientLogin')}</a>
                  <a href="${this.pageUrl('contact.html')}">${this.t('navContact')}</a>
                  <a href="${this.pageUrl('admin.html')}" style="color:#38bdf8;">${this.t('navAdmin')}</a>
                </div>
              </div>

              <div>
                <h4>${this.t('footerContact')}</h4>
                <div class="footer-links" style="color:#cbd5e1;">
                  <span>${this.t('footerAddress')}</span>
                  <span><strong>24/7:</strong> +998 (71) 200-03-03</span>
                  <span>info@medfirdavs.org</span>
                  <span>${this.t('footerHours')}</span>
                </div>
              </div>
            </div>

            <div class="notice-box mt-3" style="background:rgba(255,255,255,0.06); border-color:rgba(255,255,255,0.12); color:#cbd5e1; font-size:0.84rem;">
              <span style="color:#38bdf8; flex-shrink:0;">${this.icon('alert')}</span>
              <span>${this.t('demoDisclaimer')}</span>
            </div>

            <div class="footer-bottom">
              <span>${this.t('footerRights')}</span>
              <span>JCI-Aligned Quality • 11 Languages</span>
            </div>
          </div>
        </footer>
      `;
    },

    ensureOverlays() {
      if (!document.getElementById('med-toast-container')) {
        const tc = document.createElement('div');
        tc.id = 'med-toast-container';
        tc.className = 'toast-container';
        document.body.appendChild(tc);
      }
      if (!document.getElementById('med-modal-backdrop')) {
        const mb = document.createElement('div');
        mb.id = 'med-modal-backdrop';
        mb.className = 'modal-backdrop';
        mb.innerHTML = `
          <div class="modal-dialog" role="dialog" aria-modal="true">
            <button type="button" class="modal-close" id="med-modal-close" aria-label="Close">
              ${this.icon('close')}
            </button>
            <div id="med-modal-content"></div>
          </div>
        `;
        document.body.appendChild(mb);
        mb.addEventListener('click', (e) => {
          if (e.target === mb) this.closeModal();
        });
        document.getElementById('med-modal-close').addEventListener('click', () => this.closeModal());
        document.addEventListener('keydown', (e) => {
          if (e.key === 'Escape') this.closeModal();
        });
      }
    },

    openModal(html) {
      this.ensureOverlays();
      document.getElementById('med-modal-content').innerHTML = html;
      document.getElementById('med-modal-backdrop').classList.add('open');
      document.body.style.overflow = 'hidden';
    },

    closeModal() {
      const mb = document.getElementById('med-modal-backdrop');
      if (mb) mb.classList.remove('open');
      document.body.style.overflow = '';
    },

    showToast(message, type = 'info') {
      this.ensureOverlays();
      const tc = document.getElementById('med-toast-container');
      const toast = document.createElement('div');
      toast.className = `toast ${type}`;
      toast.innerHTML = `${this.icon(type === 'success' ? 'check' : 'alert')}<span>${message}</span>`;
      tc.appendChild(toast);
      setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(8px)';
        toast.style.transition = 'all 0.25s ease';
        setTimeout(() => toast.remove(), 260);
      }, 3400);
    },

    initScrollReveal() {
      const els = document.querySelectorAll('.reveal');
      if (!els.length) return;
      if (!('IntersectionObserver' in window)) {
        els.forEach(el => el.classList.add('revealed'));
        return;
      }
      const obs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1 });
      els.forEach(el => obs.observe(el));
    },

    animateCounters() {
      document.querySelectorAll('[data-count]').forEach(el => {
        const target = parseInt(el.getAttribute('data-count'), 10);
        const suffix = el.getAttribute('data-suffix') || '';
        const duration = 1200;
        const start = performance.now();
        function step(now) {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.floor(target * eased).toLocaleString() + suffix;
          if (progress < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      });
    },

    statusBadge(status) {
      const map = {
        pending: { cls: 'amber', key: 'statusPending' },
        approved: { cls: 'green', key: 'statusApproved' },
        rejected: { cls: 'rose', key: 'statusRejected' },
        completed: { cls: 'blue', key: 'statusCompleted' }
      };
      const cfg = map[status] || map.pending;
      return `<span class="chip ${cfg.cls}">${this.t(cfg.key)}</span>`;
    },

    getDeptName(deptId) {
      const d = window.MedStore.getDepartments().find(x => x.id === deptId);
      return d ? this.loc(d.names) : deptId;
    },

    getDoctorName(docId) {
      const d = window.MedStore.getDoctors().find(x => x.id === docId);
      return d ? d.name : docId;
    },

    hideLoader() {
      const loader = document.getElementById('page-loader');
      if (loader) setTimeout(() => loader.classList.add('hidden'), 180);
    }
  };

  document.addEventListener('DOMContentLoaded', () => {
    const lang = window.MedStore.getLang();
    const meta = window.MED_LANGUAGES.find(l => l.code === lang) || window.MED_LANGUAGES[0];
    document.documentElement.lang = meta.code;
    document.documentElement.dir = meta.dir;

    window.MedApp.ensureOverlays();
    window.MedApp.renderNavbar();
    window.MedApp.renderFooter();
    window.MedApp.applyTranslations();
    window.MedApp.initScrollReveal();
    window.MedApp.animateCounters();
    window.MedApp.hideLoader();

    window.addEventListener('scroll', () => {
      const nav = document.getElementById('main-navbar');
      if (nav) nav.classList.toggle('scrolled', window.scrollY > 12);
    });
  });
})();
