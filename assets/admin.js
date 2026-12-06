/* ==========================================================================
   Hospital Admin Dashboard Logic
   ========================================================================== */

(function () {
  let activeTab = 'appointments';
  let apptSearch = '';
  let apptStatus = 'all';
  let apptDept = 'all';

  function renderAdmin() {
    const app = window.MedApp;
    const store = window.MedStore;
    const loginView = document.getElementById('admin-login-view');
    const dashView = document.getElementById('admin-dash-view');
    if (!loginView || !dashView) return;

    if (!store.isAdminLoggedIn()) {
      loginView.classList.remove('hidden');
      dashView.classList.add('hidden');
      return;
    }

    loginView.classList.add('hidden');
    dashView.classList.remove('hidden');

    const appts = store.getAppointments();
    const patients = store.getPatients();
    const doctors = store.getDoctors();
    const depts = store.getDepartments();

    // KPIs
    document.getElementById('kpi-appts').textContent = appts.length;
    document.getElementById('kpi-patients').textContent = patients.length;
    document.getElementById('kpi-doctors').textContent = doctors.length;
    document.getElementById('kpi-depts').textContent = depts.length;

    // Department Statistics Bars
    const statsWrap = document.getElementById('admin-dept-stats');
    const counts = {};
    depts.forEach(d => { counts[d.id] = 0; });
    appts.forEach(a => { counts[a.departmentId] = (counts[a.departmentId] || 0) + 1; });
    const maxCount = Math.max(1, ...Object.values(counts));

    statsWrap.innerHTML = depts.slice(0, 8).map(d => {
      const c = counts[d.id] || 0;
      const pct = Math.round((c / maxCount) * 100);
      return `
        <div class="dept-bar-row">
          <span style="font-size:0.86rem; font-weight:600;">${app.loc(d.names)}</span>
          <div class="dept-bar-track"><div class="dept-bar-fill" style="width:${pct}%;"></div></div>
          <strong style="font-size:0.86rem; text-align:end;">${c}</strong>
        </div>
      `;
    }).join('');

    renderTabContent();
  }

  function renderTabContent() {
    const app = window.MedApp;
    const store = window.MedStore;
    const panel = document.getElementById('admin-tab-panel');
    if (!panel) return;

    document.querySelectorAll('[data-admin-tab]').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-admin-tab') === activeTab);
    });

    if (activeTab === 'appointments') {
      const depts = store.getDepartments();
      const filtered = store.getAppointments().filter(a => {
        if (apptStatus !== 'all' && a.status !== apptStatus) return false;
        if (apptDept !== 'all' && a.departmentId !== apptDept) return false;
        if (!apptSearch) return true;
        const term = apptSearch.toLowerCase();
        return (
          a.id.toLowerCase().includes(term) ||
          `${a.firstName} ${a.lastName}`.toLowerCase().includes(term) ||
          a.email.toLowerCase().includes(term) ||
          app.getDoctorName(a.doctorId).toLowerCase().includes(term)
        );
      });

      panel.innerHTML = `
        <div class="toolbar" style="margin-bottom:18px;">
          <div class="toolbar-row">
            <div class="search-box">
              ${app.icon('search')}
              <input type="text" id="admin-appt-search" value="${apptSearch}" placeholder="ID, patient, email, doctor..." />
            </div>
            <select id="admin-appt-status" class="form-control" style="max-width:190px;">
              <option value="all" ${apptStatus === 'all' ? 'selected' : ''}>All Statuses</option>
              <option value="pending" ${apptStatus === 'pending' ? 'selected' : ''}>${app.t('statusPending')}</option>
              <option value="approved" ${apptStatus === 'approved' ? 'selected' : ''}>${app.t('statusApproved')}</option>
              <option value="rejected" ${apptStatus === 'rejected' ? 'selected' : ''}>${app.t('statusRejected')}</option>
            </select>
            <select id="admin-appt-dept" class="form-control" style="max-width:220px;">
              <option value="all">${app.t('allSpecialties')}</option>
              ${depts.map(d => `<option value="${d.id}" ${apptDept === d.id ? 'selected' : ''}>${app.loc(d.names)}</option>`).join('')}
            </select>
          </div>
        </div>

        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>${app.t('appointmentId')}</th>
                <th>${app.t('firstName')} & ${app.t('lastName')}</th>
                <th>${app.t('selectDept')}</th>
                <th>${app.t('selectDoctor')}</th>
                <th>${app.t('apptDate')}</th>
                <th>${app.t('statusLabel')}</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${filtered.length ? filtered.map(a => `
                <tr>
                  <td><strong>${a.id}</strong></td>
                  <td>${a.firstName} ${a.lastName}<br/><small class="text-muted">${a.phone}</small></td>
                  <td>${app.getDeptName(a.departmentId)}</td>
                  <td>${app.getDoctorName(a.doctorId)}</td>
                  <td>${a.date}<br/><small>${a.time}</small></td>
                  <td>${app.statusBadge(a.status)}</td>
                  <td>
                    <div style="display:flex; gap:6px; flex-wrap:wrap;">
                      <button class="btn btn-outline btn-sm" data-view-appt="${a.id}">${app.t('btnViewDetails')}</button>
                      <button class="btn btn-green btn-sm" data-approve-appt="${a.id}">${app.t('approveBtn')}</button>
                      <button class="btn btn-danger btn-sm" data-reject-appt="${a.id}">${app.t('rejectBtn')}</button>
                    </div>
                  </td>
                </tr>
              `).join('') : `<tr><td colspan="7" class="text-center text-muted">${app.t('noResults')}</td></tr>`}
            </tbody>
          </table>
        </div>
      `;

      document.getElementById('admin-appt-search')?.addEventListener('input', (e) => {
        apptSearch = e.target.value;
        renderTabContent();
      });
      document.getElementById('admin-appt-status')?.addEventListener('change', (e) => {
        apptStatus = e.target.value;
        renderTabContent();
      });
      document.getElementById('admin-appt-dept')?.addEventListener('change', (e) => {
        apptDept = e.target.value;
        renderTabContent();
      });

      panel.querySelectorAll('[data-approve-appt]').forEach(b => b.addEventListener('click', () => {
        store.updateAppointmentStatus(b.getAttribute('data-approve-appt'), 'approved');
        app.showToast(app.t('toastUpdated'), 'success');
        renderAdmin();
      }));
      panel.querySelectorAll('[data-reject-appt]').forEach(b => b.addEventListener('click', () => {
        store.updateAppointmentStatus(b.getAttribute('data-reject-appt'), 'rejected');
        app.showToast(app.t('toastUpdated'), 'info');
        renderAdmin();
      }));
      panel.querySelectorAll('[data-view-appt]').forEach(b => b.addEventListener('click', () => {
        const a = store.getAppointments().find(x => x.id === b.getAttribute('data-view-appt'));
        if (!a) return;
        app.openModal(`
          <div>
            <span class="section-badge">${a.id}</span>
            <h2 class="mb-2">${a.firstName} ${a.lastName}</h2>
            <div class="detail-list">
              <div class="detail-item"><span>${app.t('email')}</span><strong>${a.email}</strong></div>
              <div class="detail-item"><span>${app.t('phone')}</span><strong>${a.phone}</strong></div>
              <div class="detail-item"><span>${app.t('dob')} / ${app.t('gender')}</span><strong>${a.dob} • ${a.gender}</strong></div>
              <div class="detail-item"><span>${app.t('statusLabel')}</span><div>${app.statusBadge(a.status)}</div></div>
              <div class="detail-item"><span>${app.t('selectDept')}</span><strong>${app.getDeptName(a.departmentId)}</strong></div>
              <div class="detail-item"><span>${app.t('selectDoctor')}</span><strong>${app.getDoctorName(a.doctorId)}</strong></div>
              <div class="detail-item"><span>${app.t('apptDate')}</span><strong>${a.date} • ${a.time}</strong></div>
              <div class="detail-item"><span>${app.t('reasonVisit')}</span><strong>${a.reason}</strong></div>
            </div>
            ${a.message ? `<p class="text-muted mb-3"><strong>${app.t('additionalMsg')}:</strong> ${a.message}</p>` : ''}
            <div style="display:flex; gap:10px; flex-wrap:wrap;">
              <button class="btn btn-green btn-sm" id="modal-approve-btn">${app.t('approveBtn')}</button>
              <button class="btn btn-danger btn-sm" id="modal-reject-btn">${app.t('rejectBtn')}</button>
              <button class="btn btn-outline btn-sm" id="modal-delete-btn">${app.t('deleteBtn')}</button>
            </div>
          </div>
        `);
        document.getElementById('modal-approve-btn').onclick = () => { store.updateAppointmentStatus(a.id, 'approved'); app.closeModal(); renderAdmin(); };
        document.getElementById('modal-reject-btn').onclick = () => { store.updateAppointmentStatus(a.id, 'rejected'); app.closeModal(); renderAdmin(); };
        document.getElementById('modal-delete-btn').onclick = () => { store.deleteAppointment(a.id); app.closeModal(); app.showToast(app.t('toastDeleted'), 'info'); renderAdmin(); };
      }));
    }

    else if (activeTab === 'patients') {
      const patients = store.getPatients();
      panel.innerHTML = `
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>${app.t('firstName')} & ${app.t('lastName')}</th>
                <th>${app.t('email')}</th>
                <th>${app.t('phone')}</th>
                <th>${app.t('dob')}</th>
                <th>${app.t('gender')}</th>
              </tr>
            </thead>
            <tbody>
              ${patients.map(p => `
                <tr>
                  <td><strong>${p.id}</strong></td>
                  <td>${p.firstName} ${p.lastName}</td>
                  <td>${p.email}</td>
                  <td>${p.phone}</td>
                  <td>${p.dob || '-'}</td>
                  <td>${p.gender || '-'}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
    }

    else if (activeTab === 'doctors') {
      const docs = store.getDoctors();
      panel.innerHTML = `
        <div style="display:flex; justify-content:flex-end; margin-bottom:16px;">
          <button type="button" class="btn btn-primary btn-sm" id="btn-add-doctor">+ ${app.t('addDoctorBtn')}</button>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>${app.t('navDoctors')}</th>
                <th>${app.t('selectDept')}</th>
                <th>${app.t('yearsExp')}</th>
                <th>${app.t('availableLabel')}</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${docs.map(d => `
                <tr>
                  <td><strong>${d.name}</strong><br/><small class="text-muted">${app.loc(d.specialty)}</small></td>
                  <td>${app.getDeptName(d.departmentId)}</td>
                  <td>${d.experienceYears}</td>
                  <td>${d.days}</td>
                  <td>
                    <div style="display:flex; gap:6px;">
                      <button class="btn btn-outline btn-sm" data-edit-doc="${d.id}">${app.t('editBtn')}</button>
                      <button class="btn btn-danger btn-sm" data-del-doc="${d.id}">${app.t('deleteBtn')}</button>
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;

      document.getElementById('btn-add-doctor').onclick = () => openDoctorModal(null);
      panel.querySelectorAll('[data-edit-doc]').forEach(b => b.onclick = () => {
        const doc = docs.find(x => x.id === b.getAttribute('data-edit-doc'));
        openDoctorModal(doc);
      });
      panel.querySelectorAll('[data-del-doc]').forEach(b => b.onclick = () => {
        store.deleteDoctor(b.getAttribute('data-del-doc'));
        app.showToast(app.t('toastDeleted'), 'info');
        renderAdmin();
      });
    }

    else if (activeTab === 'departments') {
      const depts = store.getDepartments();
      panel.innerHTML = `
        <div style="display:flex; justify-content:flex-end; margin-bottom:16px;">
          <button type="button" class="btn btn-primary btn-sm" id="btn-add-dept">+ ${app.t('addDeptBtn')}</button>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>${app.t('selectDept')}</th>
                <th>${app.t('deptHours')}</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${depts.map(d => `
                <tr>
                  <td><code>${d.id}</code></td>
                  <td><strong>${app.loc(d.names)}</strong><br/><small class="text-muted">${app.loc(d.descriptions).slice(0, 80)}...</small></td>
                  <td>${d.hours}</td>
                  <td>
                    <div style="display:flex; gap:6px;">
                      <button class="btn btn-outline btn-sm" data-edit-dept="${d.id}">${app.t('editBtn')}</button>
                      <button class="btn btn-danger btn-sm" data-del-dept="${d.id}">${app.t('deleteBtn')}</button>
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;

      document.getElementById('btn-add-dept').onclick = () => openDeptModal(null);
      panel.querySelectorAll('[data-edit-dept]').forEach(b => b.onclick = () => {
        const d = depts.find(x => x.id === b.getAttribute('data-edit-dept'));
        openDeptModal(d);
      });
      panel.querySelectorAll('[data-del-dept]').forEach(b => b.onclick = () => {
        store.deleteDepartment(b.getAttribute('data-del-dept'));
        app.showToast(app.t('toastDeleted'), 'info');
        renderAdmin();
      });
    }
  }

  function openDoctorModal(doc) {
    const app = window.MedApp;
    const store = window.MedStore;
    const depts = store.getDepartments();
    const isEdit = Boolean(doc);

    app.openModal(`
      <h2 class="mb-3">${isEdit ? app.t('editBtn') : app.t('addDoctorBtn')}</h2>
      <form id="doc-modal-form">
        <div class="form-grid">
          <div class="form-group full">
            <label class="form-label">Full Name</label>
            <input class="form-control" id="dm-name" value="${doc ? doc.name : ''}" required />
          </div>
          <div class="form-group">
            <label class="form-label">${app.t('selectDept')}</label>
            <select class="form-control" id="dm-dept">
              ${depts.map(d => `<option value="${d.id}" ${doc?.departmentId === d.id ? 'selected' : ''}>${app.loc(d.names)}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">${app.t('yearsExp')}</label>
            <input type="number" min="1" max="60" class="form-control" id="dm-exp" value="${doc ? doc.experienceYears : 10}" required />
          </div>
          <div class="form-group full">
            <label class="form-label">Specialty Title</label>
            <input class="form-control" id="dm-spec" value="${doc ? app.loc(doc.specialty) : ''}" required />
          </div>
          <div class="form-group full">
            <label class="form-label">${app.t('availableLabel')}</label>
            <input class="form-control" id="dm-days" value="${doc ? doc.days : 'Mon–Fri • 09:00–17:00'}" required />
          </div>
          <div class="form-group full">
            <label class="form-label">Biography</label>
            <textarea class="form-control" id="dm-bio" required>${doc ? app.loc(doc.bio) : ''}</textarea>
          </div>
        </div>
        <div class="mt-3" style="display:flex; gap:10px;">
          <button type="submit" class="btn btn-primary">${app.t('saveBtn')}</button>
          <button type="button" class="btn btn-outline" onclick="window.MedApp.closeModal()">${app.t('cancelBtn')}</button>
        </div>
      </form>
    `);

    document.getElementById('doc-modal-form').onsubmit = (e) => {
      e.preventDefault();
      const specText = document.getElementById('dm-spec').value.trim();
      const bioText = document.getElementById('dm-bio').value.trim();
      const lang = app.getLang();
      const saved = {
        id: doc ? doc.id : `doc-${Date.now()}`,
        name: document.getElementById('dm-name').value.trim(),
        departmentId: document.getElementById('dm-dept').value,
        experienceYears: parseInt(document.getElementById('dm-exp').value, 10) || 5,
        image: doc ? doc.image : 'images/doctor-1.svg',
        days: document.getElementById('dm-days').value.trim(),
        education: doc ? doc.education : 'International Medical Board',
        languages: doc ? doc.languages : 'EN',
        specialty: doc ? { ...doc.specialty, [lang]: specText, en: doc.specialty.en || specText } : { en: specText, [lang]: specText },
        bio: doc ? { ...doc.bio, [lang]: bioText, en: doc.bio.en || bioText } : { en: bioText, [lang]: bioText }
      };
      store.saveDoctor(saved);
      app.closeModal();
      app.showToast(app.t('toastUpdated'), 'success');
      renderAdmin();
    };
  }

  function openDeptModal(dept) {
    const app = window.MedApp;
    const store = window.MedStore;
    const isEdit = Boolean(dept);

    app.openModal(`
      <h2 class="mb-3">${isEdit ? app.t('editBtn') : app.t('addDeptBtn')}</h2>
      <form id="dept-modal-form">
        <div class="form-grid">
          <div class="form-group full">
            <label class="form-label">${app.t('selectDept')}</label>
            <input class="form-control" id="dpm-name" value="${dept ? app.loc(dept.names) : ''}" required />
          </div>
          <div class="form-group full">
            <label class="form-label">${app.t('deptHours')}</label>
            <input class="form-control" id="dpm-hours" value="${dept ? dept.hours : 'Mon–Sat • 08:30–18:00'}" required />
          </div>
          <div class="form-group full">
            <label class="form-label">Description</label>
            <textarea class="form-control" id="dpm-desc" required>${dept ? app.loc(dept.descriptions) : ''}</textarea>
          </div>
        </div>
        <div class="mt-3" style="display:flex; gap:10px;">
          <button type="submit" class="btn btn-primary">${app.t('saveBtn')}</button>
          <button type="button" class="btn btn-outline" onclick="window.MedApp.closeModal()">${app.t('cancelBtn')}</button>
        </div>
      </form>
    `);

    document.getElementById('dept-modal-form').onsubmit = (e) => {
      e.preventDefault();
      const nameText = document.getElementById('dpm-name').value.trim();
      const descText = document.getElementById('dpm-desc').value.trim();
      const lang = app.getLang();
      const slug = nameText.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || `dept-${Date.now()}`;
      const saved = {
        id: dept ? dept.id : slug,
        image: dept ? dept.image : 'images/dept-internal.svg',
        hours: document.getElementById('dpm-hours').value.trim(),
        treatments: dept ? dept.treatments : ['Specialist Consultation', 'Diagnostic Screening'],
        names: dept ? { ...dept.names, [lang]: nameText, en: dept.names.en || nameText } : { en: nameText, [lang]: nameText },
        descriptions: dept ? { ...dept.descriptions, [lang]: descText, en: dept.descriptions.en || descText } : { en: descText, [lang]: descText }
      };
      store.saveDepartment(saved);
      app.closeModal();
      app.showToast(app.t('toastUpdated'), 'success');
      renderAdmin();
    };
  }

  document.addEventListener('DOMContentLoaded', () => {
    const app = window.MedApp;
    const store = window.MedStore;

    document.getElementById('admin-demo-fill')?.addEventListener('click', () => {
      document.getElementById('admin-email').value = 'admin@medfirdavs.org';
      document.getElementById('admin-password').value = 'Admin@2026';
    });

    document.getElementById('admin-login-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const ok = store.loginAdmin(
        document.getElementById('admin-email').value,
        document.getElementById('admin-password').value
      );
      if (!ok) {
        app.showToast(app.t('errInvalidCreds'), 'error');
        return;
      }
      renderAdmin();
    });

    document.getElementById('admin-logout-btn')?.addEventListener('click', () => {
      store.logoutAdmin();
      renderAdmin();
    });

    document.querySelectorAll('[data-admin-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeTab = btn.getAttribute('data-admin-tab');
        renderTabContent();
      });
    });

    renderAdmin();
  });

  window.onMedLanguageChange = renderAdmin;
})();
