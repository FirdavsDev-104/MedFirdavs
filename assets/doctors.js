/* ==========================================================================
   Doctors Directory Page Logic
   ========================================================================== */

(function () {
  let query = '';
  let activeDept = 'all';

  function renderFilters() {
    const app = window.MedApp;
    const filterSelect = document.getElementById('doctor-specialty-filter');
    if (!filterSelect) return;
    const depts = window.MedStore.getDepartments();
    filterSelect.innerHTML = `<option value="all">${app.t('allSpecialties')}</option>` +
      depts.map(d => `<option value="${d.id}" ${activeDept === d.id ? 'selected' : ''}>${app.loc(d.names)}</option>`).join('');
  }

  function renderDoctors() {
    const app = window.MedApp;
    const grid = document.getElementById('doctors-grid');
    if (!grid) return;

    const doctors = window.MedStore.getDoctors().filter(doc => {
      if (activeDept !== 'all' && doc.departmentId !== activeDept) return false;
      if (!query) return true;
      const spec = app.loc(doc.specialty).toLowerCase();
      const dept = app.getDeptName(doc.departmentId).toLowerCase();
      const bio = app.loc(doc.bio).toLowerCase();
      return doc.name.toLowerCase().includes(query) || spec.includes(query) || dept.includes(query) || bio.includes(query);
    });

    if (!doctors.length) {
      grid.innerHTML = `<div class="panel text-center" style="grid-column:1/-1;"><p class="text-muted">${app.t('noResults')}</p></div>`;
      return;
    }

    grid.innerHTML = doctors.map(doc => `
      <article class="card">
        <div class="card-media doctor-media">
          <img src="${app.asset(doc.image)}" alt="${doc.name}" loading="lazy" />
          <span class="card-badge green">${doc.experienceYears}+ ${app.t('yearsExp')}</span>
        </div>
        <div class="card-body">
          <div class="doctor-specialty">${app.getDeptName(doc.departmentId)} • ${app.loc(doc.specialty)}</div>
          <h3 class="card-title">${doc.name}</h3>
          <p class="card-text">${app.loc(doc.bio)}</p>
          <div class="doctor-meta">
            <div class="doctor-meta-row">${app.icon('calendar')}<span><strong>${app.t('availableLabel')}:</strong> ${doc.days}</span></div>
            <div class="doctor-meta-row">${app.icon('award')}<span>${doc.education || 'Board Certified'}</span></div>
            <div class="doctor-meta-row">${app.icon('globe')}<span>${doc.languages || 'EN'}</span></div>
          </div>
          <div class="card-actions">
            <a class="btn btn-primary btn-sm" style="width:100%;" href="appointments.html?doctor=${encodeURIComponent(doc.id)}&dept=${encodeURIComponent(doc.departmentId)}">${app.t('btnBookAppointment')}</a>
          </div>
        </div>
      </article>
    `).join('');
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderFilters();
    renderDoctors();

    const searchInput = document.getElementById('doctor-search');
    const select = document.getElementById('doctor-specialty-filter');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        query = e.target.value.trim().toLowerCase();
        renderDoctors();
      });
    }
    if (select) {
      select.addEventListener('change', (e) => {
        activeDept = e.target.value;
        renderDoctors();
      });
    }
  });

  window.onMedLanguageChange = () => {
    renderFilters();
    renderDoctors();
  };
})();
