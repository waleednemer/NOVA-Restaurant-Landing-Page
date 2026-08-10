const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', open);
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

const tabs = document.querySelectorAll('.tab');
const dishes = document.querySelectorAll('.dish');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(item => item.classList.remove('active'));
    tab.classList.add('active');

    const category = tab.dataset.category;
    dishes.forEach(dish => {
      const show = category === 'all' || dish.dataset.category === category;
      dish.classList.toggle('hidden', !show);
    });
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const dateInput = document.getElementById('date');
dateInput.min = new Date().toISOString().split('T')[0];

document.getElementById('reservationForm').addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const date = document.getElementById('date').value;
  const guests = document.getElementById('guests').value;
  const message = document.getElementById('formMessage');

  if (!name || !phone || !date || !guests) {
    message.textContent = 'يرجى تعبئة بيانات الحجز المطلوبة.';
    return;
  }

  message.textContent = `شكرًا ${name}، تم استلام طلب حجز طاولة لـ ${guests} بتاريخ ${date}.`;
  e.target.reset();
  dateInput.min = new Date().toISOString().split('T')[0];
});
