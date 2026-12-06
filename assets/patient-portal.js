/* ==========================================================================
   Patient Portal Logic (Login / Register / My Appointments)
   ========================================================================== */

(function () {
  function renderPortal() {
    const app = window.MedApp;
    const store = window.MedStore;
    const authView = document.getElementById('portal-auth-view');
    const dashView = document.getElementById('portal-dash-view');
    if (!authView || !dashView) return;

    const patient = store.getCurrentPatient();
    if (!patient) {
      authView.classList.remove('hidden');
      dashView.classList.add('hidden');
      return;
    }

    authView.classList.add('hidden');
    dashView.classList.remove('hidden');

    document.getElementById('patient-welcome-name').textContent = `${patient.firstName} ${patient.lastName}`;
    document.getElementById('patient-welcome-meta').textContent = `${patient.id} • ${patient.email} • ${patient.phone}`;

    const myAppts = store.getAppointments().filter(
      a => a.email.toLowerCase() === patient.email.toLowerCase()
    );
    const listWrap = document.getElementById('patient-appts-list');
    if (!myAppts.length) {
      listWrap.innerHTML = `<div class="panel text-center"><p class="text-muted">${app.t('noAppointmentsYet')}</p></div>`;
      return;
    }

    listWrap.innerHTML = `<div class="grid grid-2">` + myAppts.map(a => `
      <div class="panel" style="padding:22px;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:12px;">
          <strong style="color:var(--blue-600);">${a.id}</strong>
          ${app.statusBadge(a.status)}
        </div>
        <h3 style="font-size:1.08rem; margin-bottom:6px;">${app.getDeptName(a.departmentId)}</h3>
        <p style="font-size:0.92rem; color:var(--text-secondary); margin-bottom:10px;">${app.getDoctorName(a.doctorId)}</p>
        <div class="doctor-meta" style="margin-bottom:10px;">
          <div class="doctor-meta-row">${app.icon('calendar')}<span><strong>${a.date}</strong> • ${a.time}</span></div>
          <div class="doctor-meta-row">${app.icon('stethoscope')}<span>${a.reason}</span></div>
        </div>
      </div>
    `).join('') + `</div>`;
  }

  document.addEventListener('DOMContentLoaded', () => {
    const app = window.MedApp;
    const store = window.MedStore;

    const tabLogin = document.getElementById('tab-login');
    const tabRegister = document.getElementById('tab-register');
    const loginForm = document.getElementById('patient-login-form');
    const regForm = document.getElementById('patient-register-form');

    tabLogin?.addEventListener('click', () => {
      tabLogin.classList.add('active');
      tabRegister.classList.remove('active');
      loginForm.classList.remove('hidden');
      regForm.classList.add('hidden');
    });

    tabRegister?.addEventListener('click', () => {
      tabRegister.classList.add('active');
      tabLogin.classList.remove('active');
      regForm.classList.remove('hidden');
      loginForm.classList.add('hidden');
    });

    document.getElementById('demo-patient-fill')?.addEventListener('click', () => {
      document.getElementById('login-email').value = 'patient@medfirdavs.org';
      document.getElementById('login-password').value = 'Patient@2026';
    });

    loginForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('login-email').value;
      const pw = document.getElementById('login-password').value;
      const p = store.loginPatient(email, pw);
      if (!p) {
        app.showToast(app.t('errInvalidCreds'), 'error');
        return;
      }
      app.renderNavbar();
      renderPortal();
    });

    regForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      const res = store.registerPatient({
        firstName: document.getElementById('reg-fname').value.trim(),
        lastName: document.getElementById('reg-lname').value.trim(),
        phone: document.getElementById('reg-phone').value.trim(),
        email: document.getElementById('reg-email').value.trim(),
        dob: document.getElementById('reg-dob').value,
        gender: document.getElementById('reg-gender').value,
        password: document.getElementById('reg-password').value
      });
      if (!res.ok) {
        app.showToast(res.error, 'error');
        return;
      }
      app.renderNavbar();
      renderPortal();
    });

    document.getElementById('patient-logout-btn')?.addEventListener('click', () => {
      store.logoutPatient();
      app.renderNavbar();
      renderPortal();
    });

    renderPortal();
  });

  window.onMedLanguageChange = renderPortal;
})();
