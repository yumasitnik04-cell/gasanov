document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('bookingForm');
  if (!form) return;

  const nameInput = document.getElementById('name');
  const phoneInput = document.getElementById('phone');
  const dateInput = document.getElementById('date');
  const timeInput = document.getElementById('time');
  const guestsInput = document.getElementById('guests');
  const zoneSelect = document.getElementById('zone');

  const sumDate = document.getElementById('sumDate');
  const sumTime = document.getElementById('sumTime');
  const sumGuests = document.getElementById('sumGuests');
  const sumZone = document.getElementById('sumZone');

  const modal = document.getElementById('modal');
  const modalClose = document.getElementById('modalClose');

  const ZONE_NAMES = { hall: 'Основной зал', terrace: 'Терраса', vip: 'VIP-комната' };

  const showError = (field, msg) => {
    const el = document.querySelector(`.error[data-for="${field}"]`);
    if (el) el.textContent = msg;
  };
  const clearError = (field) => {
    const el = document.querySelector(`.error[data-for="${field}"]`);
    if (el) el.textContent = '';
  };
  const formatDate = (iso) => {
    if (!iso) return '—';
    return new Date(iso).toLocaleDateString('ru-RU', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  const today = new Date().toISOString().split('T')[0];
  dateInput.min = today;

  const updateSummary = () => {
    sumDate.textContent = formatDate(dateInput.value);
    sumTime.textContent = timeInput.value || '—';
    sumGuests.textContent = guestsInput.value || '—';
    sumZone.textContent = zoneSelect.value ? ZONE_NAMES[zoneSelect.value] : '—';
  };
  [dateInput, timeInput, guestsInput, zoneSelect].forEach(el => el.addEventListener('change', updateSummary));

  const validateName = () => {
    const ok = nameInput.value.trim().length >= 2;
    if (!ok) { showError('name', 'Введите имя'); nameInput.classList.add('invalid'); }
    else { clearError('name'); nameInput.classList.remove('invalid'); }
    return ok;
  };
  const validatePhone = () => {
    const digits = phoneInput.value.replace(/\D/g, '');
    const ok = digits.length >= 10;
    if (!ok) { showError('phone', 'Некорректный номер'); phoneInput.classList.add('invalid'); }
    else { clearError('phone'); phoneInput.classList.remove('invalid'); }
    return ok;
  };
  const validateDate = () => {
    const ok = !!dateInput.value && dateInput.value >= today;
    if (!ok) { showError('date', 'Выберите дату (не в прошлом)'); dateInput.classList.add('invalid'); }
    else { clearError('date'); dateInput.classList.remove('invalid'); }
    return ok;
  };
  const validateTime = () => {
    const ok = timeInput.value && timeInput.value >= '10:00' && timeInput.value <= '23:00';
    if (!ok) { showError('time', 'Время с 10:00 до 23:00'); timeInput.classList.add('invalid'); }
    else { clearError('time'); timeInput.classList.remove('invalid'); }
    return ok;
  };
  const validateGuests = () => {
    const v = parseInt(guestsInput.value, 10);
    const ok = v >= 1 && v <= 12;
    if (!ok) { showError('guests', 'От 1 до 12 гостей'); guestsInput.classList.add('invalid'); }
    else { clearError('guests'); guestsInput.classList.remove('invalid'); }
    return ok;
  };
  const validateZone = () => {
    const ok = !!zoneSelect.value;
    if (!ok) { showError('zone', 'Выберите зону'); zoneSelect.classList.add('invalid'); }
    else { clearError('zone'); zoneSelect.classList.remove('invalid'); }
    return ok;
  };

  phoneInput.addEventListener('input', () => {
    let d = phoneInput.value.replace(/\D/g, '');
    if (d.startsWith('8')) d = '7' + d.slice(1);
    if (!d.startsWith('7') && d.length > 0) d = '7' + d;
    d = d.slice(0, 11);
    let f = '';
    if (d.length > 0) f = '+7';
    if (d.length > 1) f += ' (' + d.slice(1, 4);
    if (d.length >= 4) f += ') ' + d.slice(4, 7);
    if (d.length >= 7) f += '-' + d.slice(7, 9);
    if (d.length >= 9) f += '-' + d.slice(9, 11);
    phoneInput.value = f;
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const ok = [validateName, validatePhone, validateDate, validateTime, validateGuests, validateZone].every(fn => fn());
    if (!ok) {
      const first = form.querySelector('.invalid');
      if (first) first.focus();
      return;
    }
    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.textContent = 'Отправка…';
    setTimeout(() => {
      btn.disabled = false;
      btn.textContent = 'Забронировать';
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
      form.reset();
      updateSummary();
    }, 800);
  });

  const closeModal = () => {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  };
  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });

  updateSummary();
});