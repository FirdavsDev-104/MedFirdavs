/* ==========================================================================
   Diseases & Conditions Directory Logic
   ========================================================================== */

(function () {
  let query = '';
  let activeCategory = 'all';

  function renderCategoryPills() {
    const app = window.MedApp;
    const container = document.getElementById('disease-category-pills');
    if (!container) return;

    const pills = [
      { id: 'all', label: app.t('allCategories') },
      ...window.MED_DISEASE_CATEGORIES.map(c => ({ id: c.id, label: app.t(c.key) }))
    ];

    container.innerHTML = pills.map(p => `
      <button type="button" class="filter-pill ${activeCategory === p.id ? 'active' : ''}" data-cat="${p.id}">
        ${p.label}
      </button>
    `).join('');

    container.querySelectorAll('.filter-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        activeCategory = btn.getAttribute('data-cat');
        renderCategoryPills();
        renderDiseases();
      });
    });
  }

  function renderDiseases() {
    const app = window.MedApp;
    const grid = document.getElementById('diseases-grid');
    if (!grid) return;

    const items = window.MED_DISEASES.filter(item => {
      if (activeCategory !== 'all' && item.categoryId !== activeCategory) return false;
      if (!query) return true;
      const name = app.loc(item.names).toLowerCase();
      const desc = app.loc(item.descriptions).toLowerCase();
      const sym = (app.loc(item.symptoms) || []).join(' ').toLowerCase();
      const dept = app.getDeptName(item.departmentId).toLowerCase();
      return name.includes(query) || desc.includes(query) || sym.includes(query) || dept.includes(query);
    });

    if (!items.length) {
      grid.innerHTML = `<div class="panel text-center" style="grid-column:1/-1;"><p class="text-muted">${app.t('noResults')}</p></div>`;
      return;
    }

    grid.innerHTML = items.map(item => {
      const catObj = window.MED_DISEASE_CATEGORIES.find(c => c.id === item.categoryId);
      const syms = app.loc(item.symptoms) || [];
      return `
        <article class="card">
          <div class="card-media" style="height:170px;">
            <img src="${app.asset(item.image)}" alt="${app.loc(item.names)}" loading="lazy" />
            <span class="card-badge">${catObj ? app.t(catObj.key) : ''}</span>
          </div>
          <div class="card-body">
            <h3 class="card-title">${app.loc(item.names)}</h3>
            <p class="card-text">${app.loc(item.descriptions)}</p>
            <div style="font-size:0.78rem; font-weight:700; color:var(--text-muted); margin-bottom:6px; text-transform:uppercase;">${app.t('commonSymptoms')}</div>
            <div class="symptom-chips">
              ${syms.map(s => `<span class="chip">${s}</span>`).join('')}
            </div>
            <div style="font-size:0.84rem; color:var(--blue-600); font-weight:600; margin-bottom:14px;">
              ${app.t('relatedDepartment')}: ${app.getDeptName(item.departmentId)}
            </div>
            <div class="card-actions">
              <button type="button" class="btn btn-outline btn-sm" data-disease-id="${item.id}">${app.t('learnMore')}</button>
              <a class="btn btn-primary btn-sm" href="appointments.html?dept=${encodeURIComponent(item.departmentId)}">${app.t('btnBookAppointment')}</a>
            </div>
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('[data-disease-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-disease-id');
        const d = window.MED_DISEASES.find(x => x.id === id);
        if (!d) return;
        const catObj = window.MED_DISEASE_CATEGORIES.find(c => c.id === d.categoryId);
        const syms = app.loc(d.symptoms) || [];
        app.openModal(`
          <div>
            <span class="section-badge">${catObj ? app.t(catObj.key) : ''}</span>
            <h2 style="margin-bottom:12px;">${app.loc(d.names)}</h2>
            <h4 style="margin-bottom:6px;">${app.t('diseaseOverview')}</h4>
            <p class="text-muted mb-2">${app.loc(d.descriptions)}</p>
            <h4 class="mt-2 mb-2">${app.t('commonSymptoms')}</h4>
            <div class="symptom-chips">${syms.map(s => `<span class="chip blue">${s}</span>`).join('')}</div>
            <h4 class="mt-2 mb-1">${app.t('diseaseRiskFactors')}</h4>
            <p class="text-muted mb-2">${app.loc(d.riskFactors)}</p>
            <div class="notice-box warning mb-3">
              <span>${app.icon('alert')}</span>
              <div>
                <strong>${app.t('diseaseUrgentCare')}:</strong><br/>
                <span>${app.loc(d.urgentCare)}</span>
              </div>
            </div>
            <div class="notice-box mb-3" style="font-size:0.83rem;">
              <span>${app.t('medicalDisclaimerText')}</span>
            </div>
            <a class="btn btn-primary" href="appointments.html?dept=${encodeURIComponent(d.departmentId)}">${app.t('bookDeptConsult')} (${app.getDeptName(d.departmentId)})</a>
          </div>
        `);
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderCategoryPills();
    renderDiseases();
    const search = document.getElementById('disease-search');
    if (search) {
      search.addEventListener('input', (e) => {
        query = e.target.value.trim().toLowerCase();
        renderDiseases();
      });
    }
  });

  window.onMedLanguageChange = () => {
    renderCategoryPills();
    renderDiseases();
  };
})();
