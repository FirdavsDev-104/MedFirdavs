/* ==========================================================================
   Patient Appointment Booking & Lookup Logic
   ========================================================================== */

(function () {
  let selectedSlot = '';

  function todayISO() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function populateDepartments(preselectDept) {
    const app = window.MedApp;
    const deptSelect = document.getElementById('appt-dept');
    if (!deptSelect) return;
    const current = preselectDept || deptSelect.value;
    const depts = window.MedStore.getDepartments();
    deptSelect.innerHTML = `<option value="">${app.t('chooseDept')}</option>` +
      depts.map(d => `<option value="${d.id}" ${current === d.id ? 'selected' : ''}>${app.loc(d.names)}</option>`).join('');
  }

  function populateDoctors(deptId, preselectDoc) {
    const app = window.MedApp;
    const docSelect = document.getElementById('appt-doctor');
    if (!docSelect) return;
    const current = preselectDoc || docSelect.value;
    const allDocs = window.MedStore.getDoctors();
    const filtered = deptId ? allDocs.filter(d => d.departmentId === deptId) : allDocs;

    docSelect.innerHTML = `<option value="">${app.t('chooseDoctor')}</option>` +
      filtered.map(d => `<option value="${d.id}" ${current === d.id ? 'selected' : ''}>${d.name} (${app.loc(d.specialty)})</option>`).join('');
  }

  function renderTimeSlots() {
    const app = window.MedApp;
    const wrap = document.getElementById('appt-slots-wrap');
    const docId = document.getElementById('appt-doctor')?.value;
    const dateVal = document.getElementById('appt-date')?.value;
    if (!wrap) return;

    if (!docId || !dateVal) {
      wrap.innerHTML = `<p class="text-muted" style="font-size:0.9rem;">${app.t('selectDateDoctorHint')}</p>`;
      selectedSlot = '';
      return;
    }

    const booked = window.MedStore.getBookedSlots(docId, dateVal);
    if (booked.includes(selectedSlot)) selectedSlot = '';

    wrap.innerHTML = `<div class="slots-grid">` + window.MED_TIME_SLOTS.map(slot => {
      const isBooked = booked.includes(slot);
      const isSelected = selectedSlot === slot;
      return `<button type="button" class="slot-btn ${isSelected ? 'selected' : ''}" data-slot="${slot}" ${isBooked ? 'disabled' : ''}>${slot}</button>`;
    }).join('') + `</div>`;

    wrap.querySelectorAll('.slot-btn:not(:disabled)').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedSlot = btn.getAttribute('data-slot');
        document.getElementById('err-slot').textContent = '';
        renderTimeSlots();
      });
    });
  }

  function clearErrors() {
    document.querySelectorAll('.field-error').forEach(el => { el.textContent = ''; });
    document.querySelectorAll('.form-control').forEach(el => el.classList.remove('error'));
  }

  function setFieldError(inputId, errId, msg) {
    const input = document.getElementById(inputId);
    const err = document.getElementById(errId);
    if (input) input.classList.add('error');
    if (err) err.textContent = msg;
  }

  function showConfirmation(record) {
    const app = window.MedApp;
    const formCard = document.getElementById('booking-form-card');
    const confirmCard = document.getElementById('booking-confirmation-card');
    if (!formCard || !confirmCard) return;

    formCard.classList.add('hidden');
    confirmCard.classList.remove('hidden');

    confirmCard.innerHTML = `
      <div class="confirmation-card">
        <div class="confirmation-head">
          <div class="check-circle">${app.icon('check')}</div>
          <h2>${app.t('bookingConfirmedTitle')}</h2>
          <p class="text-muted mt-1">${app.t('bookingConfirmedSub')}</p>
        </div>

        <div class="detail-list">
          <div class="detail-item">
            <span>${app.t('appointmentId')}</span>
            <strong style="color:var(--blue-600); font-size:1.1rem;">${record.id}</strong>
          </div>
          <div class="detail-item">
            <span>${app.t('statusLabel')}</span>
            <div>${app.statusBadge(record.status)}</div>
          </div>
          <div class="detail-item">
            <span>${app.t('firstName')} & ${app.t('lastName')}</span>
            <strong>${record.firstName} ${record.lastName}</strong>
          </div>
          <div class="detail-item">
            <span>${app.t('phone')} / ${app.t('email')}</span>
            <strong>${record.phone} • ${record.email}</strong>
          </div>
          <div class="detail-item">
            <span>${app.t('selectDept')}</span>
            <strong>${app.getDeptName(record.departmentId)}</strong>
          </div>
          <div class="detail-item">
            <span>${app.t('selectDoctor')}</span>
            <strong>${app.getDoctorName(record.doctorId)}</strong>
          </div>
          <div class="detail-item">
            <span>${app.t('apptDate')} & ${app.t('apptTime')}</span>
            <strong>${record.date} • ${record.time}</strong>
          </div>
          <div class="detail-item">
            <span>${app.t('reasonVisit')}</span>
            <strong>${record.reason}</strong>
          </div>
        </div>

        <div style="display:flex; flex-wrap:wrap; gap:12px; justify-content:center;">
          <button type="button" class="btn btn-primary" id="btn-book-another">${app.t('bookAnother')}</button>
          <a href="patient-portal.html" class="btn btn-outline">${app.t('viewMyBookings')}</a>
        </div>
      </div>
    `;

    document.getElementById('btn-book-another').addEventListener('click', () => {
      confirmCard.classList.add('hidden');
      formCard.classList.remove('hidden');
      document.getElementById('appointment-form').reset();
      selectedSlot = '';
      renderTimeSlots();
    });
    confirmCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function renderLookupResults(q) {
    const app = window.MedApp;
    const target = document.getElementById('lookup-results');
    if (!target) return;
    if (!q) {
      target.innerHTML = '';
      return;
    }

    const term = q.toLowerCase();
    const matches = window.MedStore.getAppointments().filter(a =>
      a.id.toLowerCase() === term || a.email.toLowerCase() === term || a.phone.toLowerCase().includes(term)
    );

    if (!matches.length) {
      target.innerHTML = `<p class="text-muted mt-2">${app.t('noResults')}</p>`;
      return;
    }

    target.innerHTML = matches.map(a => `
      <div class="panel mt-2" style="padding:18px; border-radius:14px;">
        <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:10px; margin-bottom:10px;">
          <strong style="color:var(--blue-600);">${a.id}</strong>
          ${app.statusBadge(a.status)}
        </div>
        <div style="font-size:0.92rem; color:var(--text-secondary); display:grid; gap:4px;">
          <div><strong>${a.firstName} ${a.lastName}</strong> (${a.email})</div>
          <div>${app.getDeptName(a.departmentId)} — ${app.getDoctorName(a.doctorId)}</div>
          <div><strong>${a.date}</strong> • ${a.time}</div>
          <div>${a.reason}</div>
        </div>
      </div>
    `).join('');
  }

  document.addEventListener('DOMContentLoaded', () => {
    const app = window.MedApp;
    const params = new URLSearchParams(window.location.search);
    const paramDept = params.get('dept') || '';
    const paramDoctor = params.get('doctor') || '';

    const dateInput = document.getElementById('appt-date');
    if (dateInput) {
      dateInput.min = todayISO();
      dateInput.value = todayISO();
    }

    // Pre-fill if logged-in patient
    const currentPatient = window.MedStore.getCurrentPatient();
    if (currentPatient) {
      const setVal = (id, val) => { const el = document.getElementById(id); if (el && val) el.value = val; };
      setVal('appt-fname', currentPatient.firstName);
      setVal('appt-lname', currentPatient.lastName);
      setVal('appt-phone', currentPatient.phone);
      setVal('appt-email', currentPatient.email);
      setVal('appt-dob', currentPatient.dob);
      setVal('appt-gender', currentPatient.gender);
    }

    let resolvedDept = paramDept;
    if (!resolvedDept && paramDoctor) {
      const foundDoc = window.MedStore.getDoctors().find(d => d.id === paramDoctor);
      if (foundDoc) resolvedDept = foundDoc.departmentId;
    }

    populateDepartments(resolvedDept);
    populateDoctors(resolvedDept, paramDoctor);
    renderTimeSlots();

    const deptEl = document.getElementById('appt-dept');
    const docEl = document.getElementById('appt-doctor');

    if (deptEl) {
      deptEl.addEventListener('change', () => {
        populateDoctors(deptEl.value, '');
        renderTimeSlots();
      });
    }
    if (docEl) {
      docEl.addEventListener('change', () => {
        const doc = window.MedStore.getDoctors().find(d => d.id === docEl.value);
        if (doc && deptEl && deptEl.value !== doc.departmentId) {
          deptEl.value = doc.departmentId;
        }
        renderTimeSlots();
      });
    }
    if (dateInput) {
      dateInput.addEventListener('change', renderTimeSlots);
    }

    const form = document.getElementById('appointment-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        clearErrors();
        let valid = true;

        const fname = document.getElementById('appt-fname').value.trim();
        const lname = document.getElementById('appt-lname').value.trim();
        const phone = document.getElementById('appt-phone').value.trim();
        const email = document.getElementById('appt-email').value.trim();
        const dob = document.getElementById('appt-dob').value;
        const gender = document.getElementById('appt-gender').value;
        const deptId = document.getElementById('appt-dept').value;
        const doctorId = document.getElementById('appt-doctor').value;
        const dateVal = document.getElementById('appt-date').value;
        const reason = document.getElementById('appt-reason').value.trim();
        const message = document.getElementById('appt-message').value.trim();

        if (!fname) { setFieldError('appt-fname', 'err-fname', app.t('errRequired')); valid = false; }
        if (!lname) { setFieldError('appt-lname', 'err-lname', app.t('errRequired')); valid = false; }
        if (!phone || phone.length < 7) { setFieldError('appt-phone', 'err-phone', app.t('errPhone')); valid = false; }
        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setFieldError('appt-email', 'err-email', app.t('errEmail')); valid = false; }
        if (!dob || dob > todayISO()) { setFieldError('appt-dob', 'err-dob', app.t('errRequired')); valid = false; }
        if (!gender) { setFieldError('appt-gender', 'err-gender', app.t('errRequired')); valid = false; }
        if (!deptId) { setFieldError('appt-dept', 'err-dept', app.t('errRequired')); valid = false; }
        if (!doctorId) { setFieldError('appt-doctor', 'err-doctor', app.t('errRequired')); valid = false; }
        if (!dateVal || dateVal < todayISO()) { setFieldError('appt-date', 'err-date', app.t('errPastDate')); valid = false; }
        if (!selectedSlot) { document.getElementById('err-slot').textContent = app.t('errSlot'); valid = false; }
        if (!reason) { setFieldError('appt-reason', 'err-reason', app.t('errRequired')); valid = false; }

        if (!valid) return;

        const record = window.MedStore.createAppointment({
          firstName: fname,
          lastName: lname,
          phone,
          email,
          dob,
          gender,
          departmentId: deptId,
          doctorId,
          date: dateVal,
          time: selectedSlot,
          reason,
          message
        });

        app.showToast(app.t('toastBooked'), 'success');
        showConfirmation(record);
      });
    }

    const lookupBtn = document.getElementById('lookup-btn');
    const lookupInput = document.getElementById('lookup-input');
    if (lookupBtn && lookupInput) {
      lookupBtn.addEventListener('click', () => renderLookupResults(lookupInput.value.trim()));
      lookupInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          renderLookupResults(lookupInput.value.trim());
        }
      });
    }
  });

  window.onMedLanguageChange = () => {
    const deptEl = document.getElementById('appt-dept');
    const docEl = document.getElementById('appt-doctor');
    const dVal = deptEl ? deptEl.value : '';
    const docVal = docEl ? docEl.value : '';
    populateDepartments(dVal);
    populateDoctors(dVal, docVal);
    renderTimeSlots();
  };
})();
