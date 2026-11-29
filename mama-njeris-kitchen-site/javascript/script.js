document.addEventListener('DOMContentLoaded', () => {
  const nav = document.querySelector('#main-nav');
  const toggle = document.querySelector('.menu-toggle');
  toggle?.addEventListener('click', () => { const open = nav.classList.toggle('open'); toggle.setAttribute('aria-expanded', open); });
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));

  document.querySelectorAll('.tab').forEach(tab => tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(item => item.classList.remove('active'));
    document.querySelectorAll('.menu-table').forEach(panel => panel.classList.remove('active'));
    tab.classList.add('active'); document.getElementById(tab.dataset.menu).classList.add('active');
  }));

  const form = document.querySelector('#reservation-form');
  const status = document.querySelector('.form-status');
  form?.addEventListener('submit', async event => {
    event.preventDefault(); status.className = 'form-status';
    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const phone = form.elements.phone.value.trim();
    const date = form.elements.date.value;
    if (!name || !email || !phone || !date || !form.elements.guests.value) { status.textContent = 'Please complete all required fields before sending your request.'; status.classList.add('error'); return; }
    if (!/^\S+@\S+\.\S+$/.test(email)) { status.textContent = 'Please enter a valid email address.'; status.classList.add('error'); return; }
    if (new Date(date) < new Date(new Date().toDateString())) { status.textContent = 'Please choose a future reservation date.'; status.classList.add('error'); return; }
    const button = form.querySelector('button'); button.disabled = true; button.textContent = 'Sending request…';
    try { const response = await fetch(form.action, { method: 'POST', body: new FormData(form) }); const result = await response.json(); status.textContent = result.message; status.classList.toggle('error', !result.success); if (result.success) form.reset(); } catch { status.textContent = 'We could not reach the reservation server. Please call +254 712 345 678.'; status.classList.add('error'); }
    button.disabled = false; button.innerHTML = 'Send Reservation Request <span>→</span>';
  });
});
