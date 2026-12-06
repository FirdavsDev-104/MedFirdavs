/* ==========================================================================
   Homepage Dynamic Rendering & Interactive Modals
   ========================================================================== */

(function () {
  function renderHome() {
    const app = window.MedApp;
    const store = window.MedStore;

    // 1. Featured Medical Services (first 6 departments)
    const servicesGrid = document.getElementById('featured-services-grid');
    if (servicesGrid) {
      const depts = store.getDepartments().slice(0, 6);
      servicesGrid.innerHTML = depts.map(dept => `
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
              <a class="btn btn-primary btn-sm" href="${app.pageUrl('appointments.html')}?dept=${encodeURIComponent(dept.id)}">${app.t('btnBookAppointment')}</a>
            </div>
          </div>
        </article>
      `).join('');

      servicesGrid.querySelectorAll('[data-dept-detail]').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-dept-detail');
          const d = store.getDepartments().find(x => x.id === id);
          if (!d) return;
          app.openModal(`
            <div style="padding-top:6px;">
              <img src="${app.asset(d.image)}" alt="${app.loc(d.names)}" style="width:100%; height:190px; object-fit:cover; border-radius:14px; margin-bottom:18px;" />
              <span class="section-badge">${app.t('deptOverview')}</span>
              <h2 style="margin-bottom:10px;">${app.loc(d.names)}</h2>
              <p class="text-muted mb-2">${app.loc(d.descriptions)}</p>
              <h4 style="margin-top:16px; margin-bottom:8px;">${app.t('deptTreatments')}</h4>
              <div class="symptom-chips">
                ${(d.treatments || []).map(tr => `<span class="chip blue">${tr}</span>`).join('')}
              </div>
              <p style="font-size:0.9rem; color:var(--text-secondary); margin-bottom:20px;">
                <strong>${app.t('deptHours')}:</strong> ${d.hours}
              </p>
              <a class="btn btn-primary" href="${app.pageUrl('appointments.html')}?dept=${encodeURIComponent(d.id)}">${app.t('btnBookAppointment')}</a>
            </div>
          `);
        });
      });
    }

    // 2. Best Doctors (first 4)
    const doctorsGrid = document.getElementById('best-doctors-grid');
    if (doctorsGrid) {
      const docs = store.getDoctors().slice(0, 4);
      doctorsGrid.innerHTML = docs.map(doc => `
        <article class="card">
          <div class="card-media doctor-media">
            <img src="${app.asset(doc.image)}" alt="${doc.name}" loading="lazy" />
            <span class="card-badge green">${doc.experienceYears}+ ${app.t('yearsExp')}</span>
          </div>
          <div class="card-body">
            <div class="doctor-specialty">${app.loc(doc.specialty)}</div>
            <h3 class="card-title">${doc.name}</h3>
            <p class="card-text">${app.loc(doc.bio)}</p>
            <div class="doctor-meta">
              <div class="doctor-meta-row">${app.icon('calendar')}<span><strong>${app.t('availableLabel')}:</strong> ${doc.days}</span></div>
            </div>
            <div class="card-actions">
              <a class="btn btn-primary btn-sm" style="width:100%;" href="${app.pageUrl('appointments.html')}?doctor=${encodeURIComponent(doc.id)}&dept=${encodeURIComponent(doc.departmentId)}">${app.t('btnBookAppointment')}</a>
            </div>
          </div>
        </article>
      `).join('');
    }

    // 3. Testimonials
    const testGrid = document.getElementById('testimonials-grid');
    if (testGrid) {
      testGrid.innerHTML = window.MED_TESTIMONIALS.map(item => `
        <article class="card testimonial-card">
          <div class="stars">
            ${Array(5).fill(app.icon('star')).map(s => `<span style="width:16px;height:16px;display:inline-block;">${s}</span>`).join('')}
          </div>
          <p class="testimonial-quote">"${app.loc(item.quotes)}"</p>
          <div class="testimonial-author">
            <div class="avatar-circle">${item.initials}</div>
            <div>
              <strong>${item.name}</strong>
              <div style="font-size:0.82rem; color:var(--text-muted);">${app.getDeptName(item.deptId)}</div>
            </div>
          </div>
        </article>
      `).join('');
    }
  }

  document.addEventListener('DOMContentLoaded', renderHome);
  window.onMedLanguageChange = renderHome;
})();
