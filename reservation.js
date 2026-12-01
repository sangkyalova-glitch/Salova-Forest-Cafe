/**
 * SALOVA FOREST CAFE — RESERVATION ENGINE
 */

document.addEventListener('DOMContentLoaded', () => {
  initReservationSystem();
});

function initReservationSystem() {
  const form = document.querySelector('#reservationForm');
  const dateInput = document.querySelector('#resDate');
  const guestsInput = document.querySelector('#resGuests');
  const guestCountDisplay = document.querySelector('#guestCountDisplay');
  const btnGuestMinus = document.querySelector('#btnGuestMinus');
  const btnGuestPlus = document.querySelector('#btnGuestPlus');
  const zoneCards = document.querySelectorAll('.zone-option-card');
  const timePills = document.querySelectorAll('.time-slot-pill');

  // Sidebar Summary Elements
  const summaryName = document.querySelector('#summaryName');
  const summaryDate = document.querySelector('#summaryDate');
  const summaryTime = document.querySelector('#summaryTime');
  const summaryGuests = document.querySelector('#summaryGuests');
  const summaryZone = document.querySelector('#summaryZone');

  // Set minimum date to today
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
    dateInput.value = today;
  }

  // State
  let state = {
    name: 'Nama Anda',
    date: dateInput ? dateInput.value : '',
    time: '16:30 (Sunset Golden Hour)',
    guests: 2,
    zone: 'Pine Deck Open Air',
    phone: '',
    email: '',
    notes: ''
  };

  function updateSidebar() {
    if (summaryName) summaryName.textContent = state.name || 'Nama Anda';
    if (summaryDate) {
      if (state.date) {
        const d = new Date(state.date);
        summaryDate.textContent = d.toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'short', day: 'numeric' });
      } else {
        summaryDate.textContent = '-';
      }
    }
    if (summaryTime) summaryTime.textContent = state.time;
    if (summaryGuests) summaryGuests.textContent = `${state.guests} Orang`;
    if (summaryZone) summaryZone.textContent = state.zone;
  }

  // Name input listener
  const nameInput = document.querySelector('#resName');
  nameInput?.addEventListener('input', (e) => {
    state.name = e.target.value.trim() || 'Nama Anda';
    updateSidebar();
  });

  // Date input listener
  dateInput?.addEventListener('change', (e) => {
    state.date = e.target.value;
    updateSidebar();
  });

  // Guest buttons
  btnGuestMinus?.addEventListener('click', () => {
    if (state.guests > 1) {
      state.guests -= 1;
      if (guestsInput) guestsInput.value = state.guests;
      if (guestCountDisplay) guestCountDisplay.textContent = state.guests;
      updateSidebar();
    }
  });

  btnGuestPlus?.addEventListener('click', () => {
    if (state.guests < 30) {
      state.guests += 1;
      if (guestsInput) guestsInput.value = state.guests;
      if (guestCountDisplay) guestCountDisplay.textContent = state.guests;
      updateSidebar();
    }
  });

  // Zone selection
  zoneCards.forEach(card => {
    card.addEventListener('click', () => {
      zoneCards.forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      const radio = card.querySelector('input[type="radio"]');
      if (radio) radio.checked = true;

      const zoneName = card.querySelector('.zone-name')?.textContent || '';
      state.zone = zoneName;
      updateSidebar();
    });
  });

  // Time slot selection
  timePills.forEach(pill => {
    pill.addEventListener('click', () => {
      timePills.forEach(p => p.classList.remove('selected'));
      pill.classList.add('selected');
      state.time = pill.getAttribute('data-time') || pill.textContent;
      updateSidebar();
    });
  });

  // Handle Form Submission
  form?.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.querySelector('#resName')?.value.trim();
    const phone = document.querySelector('#resPhone')?.value.trim();
    const email = document.querySelector('#resEmail')?.value.trim();
    const notes = document.querySelector('#resNotes')?.value.trim();

    if (!name || !phone) {
      if (typeof showToast === 'function') {
        showToast('Mohon lengkapi nama dan nomor WhatsApp Anda.');
      }
      return;
    }

    state.name = name;
    state.phone = phone;
    state.email = email;
    state.notes = notes;

    // Generate random booking code
    const randomCode = 'SLV-' + Math.floor(1000 + Math.random() * 9000) + '-' + state.zone.substring(0, 3).toUpperCase();

    // Show Confirmation Modal
    showBookingConfirmationModal(randomCode, state);
  });

  // Initial sidebar update
  updateSidebar();
}

function showBookingConfirmationModal(code, details) {
  const modal = document.querySelector('#bookingModal');
  if (!modal) return;

  const codeEl = modal.querySelector('#modalBookingCode');
  const nameEl = modal.querySelector('#modalCustName');
  const dateEl = modal.querySelector('#modalCustDate');
  const timeEl = modal.querySelector('#modalCustTime');
  const zoneEl = modal.querySelector('#modalCustZone');
  const guestsEl = modal.querySelector('#modalCustGuests');
  const btnWhatsApp = modal.querySelector('#btnModalWhatsApp');
  const btnCopyCode = modal.querySelector('#btnCopyBookingCode');
  const closeBtn = modal.querySelector('.modal-close-btn');

  if (codeEl) codeEl.textContent = code;
  if (nameEl) nameEl.textContent = details.name;
  if (dateEl) {
    const d = new Date(details.date);
    dateEl.textContent = d.toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  }
  if (timeEl) timeEl.textContent = details.time;
  if (zoneEl) zoneEl.textContent = details.zone;
  if (guestsEl) guestsEl.textContent = `${details.guests} Orang`;

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';

  // WhatsApp Send Link
  if (btnWhatsApp) {
    btnWhatsApp.onclick = () => {
      let msg = `*KONFIRMASI RESERVASI MEJA — SALOVA FOREST CAFE*\n\n`;
      msg += `Kode Booking: *${code}*\n`;
      msg += `Nama: ${details.name}\n`;
      msg += `Nomor WhatsApp: ${details.phone}\n`;
      msg += `Tanggal: ${details.date}\n`;
      msg += `Waktu: ${details.time}\n`;
      msg += `Area Meja: ${details.zone}\n`;
      msg += `Jumlah Tamu: ${details.guests} Orang\n`;
      if (details.notes) {
        msg += `Catatan Khusus: ${details.notes}\n`;
      }
      msg += `\nMohon konfirmasi kesiapan meja kami. Terima kasih! 🌲☕`;

      const phoneNum = '6282132647158';
      window.open(`https://wa.me/${phoneNum}?text=${encodeURIComponent(msg)}`, '_blank');
    };
  }

  // Copy Code Button
  if (btnCopyCode) {
    btnCopyCode.onclick = () => {
      navigator.clipboard.writeText(code).then(() => {
        if (typeof showToast === 'function') {
          showToast(`Kode ${code} disalin ke clipboard!`, 'success');
        }
      });
    };
  }

  function closeModal() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  closeBtn?.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
}
