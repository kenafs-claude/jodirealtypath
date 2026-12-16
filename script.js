// Mobile menu
const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');
toggle.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
});
links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  links.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));

// Buttons like "What's My Home Worth?" preselect the matching option in the form
document.querySelectorAll('[data-interest]').forEach(el => {
  el.addEventListener('click', () => {
    const radio = document.querySelector(`input[name="interest"][value="${el.dataset.interest}"]`);
    if (radio) radio.checked = true;
  });
});

// Contact form: opens the visitor's email app with a pre-filled message to Jodi
const JODI_EMAIL = 'JodiForKids@gmail.com';
const form = document.getElementById('contact-form');
const note = form.querySelector('.form-note');
const labels = { buying: 'Buying', selling: 'Selling', value: "What's my home worth?", questions: 'Questions' };

form.addEventListener('submit', e => {
  e.preventDefault();
  let ok = true;
  form.querySelectorAll('[required]').forEach(input => {
    const valid = input.checkValidity();
    input.classList.toggle('invalid', !valid);
    if (!valid) ok = false;
  });
  if (!ok) {
    note.textContent = 'Please add your name and a valid email address.';
    return;
  }
  const d = new FormData(form);
  const interest = labels[d.get('interest')] || d.get('interest');
  const subject = `Website inquiry: ${interest} (${d.get('name')})`;
  const body = [
    `Name: ${d.get('name')}`,
    `Email: ${d.get('email')}`,
    `Phone: ${d.get('phone') || '-'}`,
    `Interested in: ${interest}`,
    '',
    d.get('message') || ''
  ].join('\n');
  window.location.href = `mailto:${JODI_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  note.textContent = 'Thanks! Your email app should open with your message ready to send.';
});

// Fade sections in as they scroll into view
const io = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.section-head, .card, .about-grid > *, .why-list li, .listing, .testimonial-box, .contact-grid > *')
  .forEach(el => { el.classList.add('reveal'); io.observe(el); });

document.getElementById('year').textContent = new Date().getFullYear();
