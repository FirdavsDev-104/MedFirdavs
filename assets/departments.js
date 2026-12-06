/* ==========================================================================
   Departments Directory Page Logic
   ========================================================================== */

(function () {
  let query = '';

  function renderDepartments() {
    const app = window.MedApp;
    const store = window.MedStore;
    const grid = document.getElementById('departments-grid');
    if (!grid) return;

    const depts = store.getDepartments().filter(d => {
      if (!query) return true;
      const name = app.loc(d.names).toLowerCase();
      const desc = app.loc(d.descriptions).toLowerCase();
      return name.includes(query) || desc.includes(query);
    });

    if (!depts.length) {
      grid.innerHTML = `<div class="panel text-center" style="grid-column:1/-1;"><p class="text-muted">${app.t('noResults')}</p></div>`;
      return;
    }

    grid.innerHTML = depts.map(dept => `
      <article class="card">
        <div class="card-media">
          <img src="${app.asset(dept.image)}" alt="${app.loc(dept.names)}" loading="lazy" />
          <span class="card-badge">${dept.hours}</span>
        </div>
        <div class="card-body">
          <h3 class="card-title">${app.loc(dept.names)}</h3>
          <p class="card-text">${app.loc(dept.descriptions)}</p>
          <div class="card-actions">
            <button type="button" class="btn btn-outline btn-sm" data-dept-detail="${dept.id}">${app.t('btnViewDetails')}</button>
            <a class="btn btn-primary btn-sm" href="appointments.html?dept=${encodeURIComponent(dept.id)}">${app.t('btnBookAppointment')}</a>
          </div>
        </div>
      </article>
    `).join('');

    grid.querySelectorAll('[data-dept-detail]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-dept-detail');
        const d = store.getDepartments().find(x => x.id === id);
        if (!d) return;
        const deptDoctors = store.getDoctors().filter(doc => doc.departmentId === d.id);
        app.openModal(`
          <div>
            <img src="${app.asset(d.image)}" alt="${app.loc(d.names)}" style="width:100%; height:190px; object-fit:cover; border-radius:14px; margin-bottom:18px;" />
            <span class="section-badge">${app.t('deptOverview')}</span>
            <h2 style="margin-bottom:10px;">${app.loc(d.names)}</h2>
            <p class="text-muted mb-2">${app.loc(d.descriptions)}</p>
            <h4 class="mt-2 mb-2">${app.t('deptTreatments')}</h4>
            <div class="symptom-chips">
              ${(d.treatments || []).map(tr => `<span class="chip blue">${tr}</span>`).join('')}
            </div>
            <p style="font-size:0.9rem; margin-bottom:12px;"><strong>${app.t('deptHours')}:</strong> ${d.hours}</p>
            ${deptDoctors.length ? `<p style="font-size:0.9rem; margin-bottom:18px;"><strong>${app.t('navDoctors')}:</strong> ${deptDoctors.map(x => x.name).join(', ')}</p>` : ''}
            <a class="btn btn-primary" href="appointments.html?dept=${encodeURIComponent(d.id)}">${app.t('btnBookAppointment')}</a>
          </div>
        `);
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    const search = document.getElementById('dept-search');
    if (search) {
      search.addEventListener('input', (e) => {
        query = e.target.value.trim().toLowerCase();
        renderDepartments();
      });
    }
    renderDepartments();
  });

  window.onMedLanguageChange = renderDepartments;
})();
