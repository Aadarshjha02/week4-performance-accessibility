const $ = (selector) => document.querySelector(selector);

// 1. Mobile menu
$('#menuBtn').addEventListener('click', () => {
  const isOpen = $('#menu').classList.toggle('open');
  $('#menuBtn').setAttribute('aria-expanded', isOpen);
});

// 2. Dark mode
$('#themeBtn').addEventListener('click', () => {
  const isDark = document.body.classList.toggle('dark');
  $('#themeBtn').textContent = isDark ? 'Light mode' : 'Dark mode';
});

// 3. Trip filter
$('.filters').addEventListener('click', (event) => {
  const level = event.target.dataset.level;
  if (!level) return;
  document.querySelectorAll('.filters button').forEach((button) => {
    button.setAttribute('aria-pressed', button === event.target);
  });
  document.querySelectorAll('.grid article').forEach((card) => {
    card.hidden = level !== 'all' && card.dataset.level !== level;
  });
});

// 4. Character counter
$('#message').addEventListener('input', () => {
  $('#count').textContent = `${$('#message').value.length} / 200`;
});

// 5. Form validation
$('#form').addEventListener('submit', (event) => {
  event.preventDefault();
  const name = $('#name').value.trim();
  const email = $('#email').value.trim();
  const message = $('#message').value.trim();
  let result = 'Details look good. This is a demo, so nothing was sent.';

  if (!name) result = 'Please enter your name.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) result = 'Please enter a valid email.';
  else if (!message) result = 'Please write a message.';

  $('#status').textContent = result;

  // Mark the first wrong field and move keyboard focus to it
  document.querySelectorAll('[aria-invalid]').forEach((field) => field.removeAttribute('aria-invalid'));
  const wrong = !name ? $('#name') : result.includes('email') ? $('#email') : !message ? $('#message') : null;
  if (wrong) {
    wrong.setAttribute('aria-invalid', 'true');
    wrong.focus();
  }
});

// Close the mobile menu with the Escape key
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && $('#menu').classList.contains('open')) {
    $('#menuBtn').click();
    $('#menuBtn').focus();
  }
});
